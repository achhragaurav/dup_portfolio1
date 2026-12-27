import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { filters, filterPlatforms } from "../src/data/platforms";
import { services } from "../src/data/services";
import { navigation, siteConfig } from "../src/data/siteConfig";

async function checkWidth(page: Page) {
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return Math.max(root.scrollWidth, document.body.scrollWidth) - root.clientWidth;
  });
  expect(overflow, "Horizontal overflow in CSS pixels").toBeLessThanOrEqual(0);
}

async function checkContrast(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
  const problems = violations.flatMap(({ nodes }) =>
    nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
  );
  expect(problems, "WCAG AA text contrast").toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/services");
  await page.evaluate(async () => { await document.fonts.ready; });
});

test.afterEach(async ({ page }) => {
  const errors = (await page.pageErrors()).map(error => error.message);
  for (const message of await page.consoleMessages()) {
    if (message.type() === "error" || /hydration|did not match|hydrated but/i.test(message.text())) {
      errors.push(message.text());
    }
  }
  expect(errors, "Page or hydration errors").toEqual([]);
});

test("reduced motion, header tab order, and accessible mobile navigation", async ({ page }, info) => {
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.locator("#hero h1 span").first()).toHaveCSS("animation-name", "none");
  await expect(page.locator(".showcases")).toHaveAttribute("data-pinned", "false");
  await expect(page.locator("html")).not.toHaveClass(/\blenis\b/);
  await checkWidth(page);
  await page.screenshot({ path: info.outputPath("hero.png") });
  await checkContrast(page);

  const menu = page.getByRole("button", { name: "Open menu" });
  const mobile = page.viewportSize()!.width === 390;
  if (mobile) {
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeVisible();
    await checkWidth(page);
    await checkContrast(page);
  }
  const container = mobile ? page.getByRole("dialog") : page.locator("header");
  for (const [i, { id }] of navigation.entries()) {
    const link = container.locator(`a[href="/${id}"]:visible`);
    if (i === 0) await link.focus();
    else await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
  }
  if (mobile) {
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
  }
});

test("service index, tracked section, scoped inquiries and return to top", async ({ page }, info) => {
  const index = page.getByRole("navigation", { name: "Service index" });
  for (const { id } of services) {
    const link = index.locator(`a[href="#${id}"]`);
    await link.click();
    const article = page.locator(`#${id}`);
    await expect(article).toBeInViewport();
    await expect(link).toHaveAttribute("aria-current", "location");
    await checkWidth(page);
    if (id === "web-design") await page.screenshot({ path: info.outputPath("service.png") });
    const trigger = article.getByRole("button", { name: /ask about/i });
    await trigger.click();
    await expect(page.locator('dialog select[name="service"]')).toHaveValue(id);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  await page.locator('a[aria-label="Back to top"]:visible').first().click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("filters match the platform data and prefill the brief", async ({ page }, info) => {
  const matrix = page.locator("#platforms");
  for (const { name, count } of filters) {
    const filter = matrix.locator("button[aria-pressed]").filter({ hasText: name });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(filter).toContainText(String(count));
    await expect(matrix.getByRole("button", { name: /^Ask about /i })).toHaveCount(count);
    for (const item of filterPlatforms(name)) {
      await expect(matrix.getByRole("button", { name: "Ask about " + item.name, exact: true })).toBeVisible();
    }
    await checkWidth(page);
  }
  await matrix.scrollIntoViewIfNeeded();
  await page.screenshot({ path: info.outputPath("matrix.png") });
  const card = matrix.getByRole("button", { name: "Ask about Next.js" });
  await card.click();
  await expect(page.locator('dialog select[name="platform"]')).toHaveValue("next-js");
  await page.keyboard.press("Escape");
  await expect(card).toBeFocused();
});

test("keyboard inquiry, form errors and email review without sending", async ({ page }, info) => {
  const trigger = page.locator("#hero").getByRole("button", { name: /Start a project/i });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.locator('input[name="name"]')).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.locator('input[name="email"]')).toBeFocused();
  const submit = dialog.getByRole("button", { name: "Review brief" });
  await submit.click();
  await expect(dialog.getByRole("alert")).toHaveCount(3);
  await expect(dialog.locator('input[name="name"]')).toBeFocused();
  await checkWidth(page);
  await checkContrast(page);
  await page.screenshot({ path: info.outputPath("inquiry.png") });
  await dialog.locator('input[name="name"]').fill("Test Visitor");
  await dialog.locator('input[name="email"]').fill("visitor@example.org");
  await dialog.locator('textarea[name="details"]').fill("A portfolio for print & photography.");
  await submit.click();
  const href = await dialog.getByRole("link", { name: "Open email app" }).getAttribute("href");
  const draft = new URL(href!);
  expect(draft.protocol).toBe("mailto:");
  expect(draft.pathname).toBe(siteConfig.email);
  expect(draft.searchParams.get("body")).toContain("A portfolio for print & photography.");
  await dialog.getByRole("button", { name: "Edit brief" }).click();
  await expect(dialog.locator('input[name="name"]')).toHaveValue("Test Visitor");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("FAQ keyboard navigation and associated region", async ({ page }) => {
  const items = page.locator("#faq button[aria-expanded]");
  const first = items.first();
  await first.focus();
  for (const [key, item] of [["ArrowDown", items.nth(1)], ["ArrowUp", first],
    ["End", items.last()], ["Home", first]] as const) {
    await page.keyboard.press(key);
    await expect(item).toBeFocused();
  }
  if (await first.getAttribute("aria-expanded") === "true") await page.keyboard.press("Space");
  await page.keyboard.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator(`[id="${await first.getAttribute("aria-controls")}"]`);
  await expect(panel).toBeVisible();
  await checkWidth(page);
  await page.keyboard.press("Space");
  await expect(first).toHaveAttribute("aria-expanded", "false");
});

test("process, expanded FAQ and footer stay in bounds", async ({ page }, info) => {
  for (const selector of ["#process", "#faq", "footer"]) {
    const area = page.locator(selector);
    await area.evaluate(el => el.scrollIntoView({ block: "start" }));
    await checkWidth(page);
    await expect(area).toBeInViewport();
    if (selector === "#process") await expect(area.locator("li")).toHaveCount(4);
    await page.screenshot({ path: info.outputPath(selector.replace("#", "") + ".png") });
  }
  await page.locator("footer").getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("clipboard denial offers a usable fallback", async ({ page }) => {
  // Simulate an environment without permission without modifying the system clipboard.
  await page.context().clearPermissions();
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) await menu.click();
  const email = page.locator("header").getByRole("button", { name: /Copy email/ });
  await email.click();
  await expect(page.getByText(/copy manually/)).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toBe(siteConfig.email);
});

test.describe("motion enabled", () => {
  test.use({ reducedMotion: "no-preference" });
  test("project previews follow the service in both scroll directions", async ({ page }, info) => {
    const phone = page.viewportSize()!.width === 390;
    const index = page.getByRole("navigation", { name: "Service index" });
    let pinnedY: number | undefined;
    for (const i of [0, 1, 2, 3, 4, 2, 0]) {
      const { id, preview } = services[i];
      const block = page.locator(`#${id}`);
      await block.evaluate(el => el.scrollIntoView({ behavior: "instant", block: "start" }));
      await expect(index.locator("[aria-current]")).toHaveAttribute("href", "#" + id);
      const project = phone ? block.locator("figure") : page.locator('.showcases > figure[data-active="true"]');
      await expect(project.locator("figcaption")).toContainText(preview.name);
      await expect(project).toHaveCSS("opacity", "1");
      await expect(project.locator("img")).toHaveCSS("opacity", "1");
      const bounds = (await project.locator(".project-mask").boundingBox())!;
      if (phone) {
        expect(bounds.y + bounds.height).toBeLessThan((await block.locator("h2").boundingBox())!.y);
      } else {
        pinnedY ??= bounds.y;
        expect(bounds.y).toBeCloseTo(pinnedY, 0);
        expect(bounds.x + bounds.width).toBeLessThan((await block.boundingBox())!.x);
      }
      if (i === 1) await page.screenshot({ path: info.outputPath("preview.png") });
      await checkWidth(page);
    }
  });
  test("platform transitions finish with only the chosen cards", async ({ page }) => {
    const matrix = page.locator("#platforms");
    await matrix.evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    for (const name of ["Custom", "Marketing site", "All"] as const) {
      await matrix.locator("button[aria-pressed]").filter({ hasText: name }).click();
      await expect(matrix.getByRole("button", { name: /^Ask about /i })).toHaveCount(filterPlatforms(name).length);
      await checkWidth(page);
    }
  });
  test("navigation still lands below the header after the matrix shrinks", async ({ page }) => {
    await page.locator("#platforms").evaluate(el => el.scrollIntoView({ behavior: "instant" }));
    await page.locator("#platforms button[aria-pressed]").filter({ hasText: "Custom" }).click();
    await expect(page.locator("#platforms .platform-card")).toHaveCount(3);
    await page.locator('#hero a[href="#process"]').click();
    await expect(page).toHaveURL(/#process$/);
    await expect.poll(() => page.evaluate(() => Math.abs(
      document.querySelector("#process")!.getBoundingClientRect().top -
        document.querySelector("header")!.getBoundingClientRect().bottom,
    ))).toBeLessThan(2);
    await expect(page.locator("#process-title")).toBeInViewport();
  });
  test("smooth scroll lands on the selected service", async ({ page }) => {
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
    const link = page.getByRole("navigation", { name: "Service index" }).locator('a[href="#ui-ux"]');
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "location");
    await expect(page.locator("#ui-ux")).toBeInViewport();
    await expect.poll(() => page.evaluate(() => Math.abs(
      document.querySelector("#ui-ux")!.getBoundingClientRect().top -
        document.querySelector(".index-items")!.getBoundingClientRect().bottom,
    ))).toBeLessThan(2);
    await checkWidth(page);
  });
});

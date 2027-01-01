import { test, expect } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

test.afterEach(async ({ page }) => {
  expect((await page.pageErrors()).map((error) => error.message)).toEqual([]);
  expect(
    (await page.consoleMessages())
      .filter((m) => m.type() === "error")
      .map((m) => m.text()),
  ).toEqual([]);
});

test("homepage, archive, case studies and page navigation", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  const phone = page.viewportSize()!.width === 390;
  for (const path of [
    "/",
    "/works",
    "/works/orvel",
    "/about",
    "/contact",
    "/services",
  ]) {
    if (path !== "/") await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        document
          .getAnimations()
          .filter(
            (a) =>
              a.effect?.getTiming().iterations === 1 &&
              a.timeline === document.timeline,
          )
          .map((a) => a.finished.catch(() => null)),
      );
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
      path,
    ).toBe(0);
    await page.screenshot({
      path: info.outputPath(
        (path.slice(1) || "home").replace("/", "-") + ".png",
      ),
    });
  }
  await page.locator(".brand").click();
  await expect(page.locator(".ahw.is-in")).toBeVisible();
  const slides = page.locator(".wkc");
  await expect(slides).toHaveCount(7);
  await expect(page.locator(".ldr")).toBeHidden();
  await slides
    .first()
    .evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
  await expect(slides.first()).toHaveCSS(
    "position",
    phone ? "relative" : "sticky",
  );
  if (!phone) {
    await page.evaluate(() =>
      scrollBy({ top: innerHeight * 0.42, behavior: "instant" }),
    );
    const first = (await slides.first().boundingBox())!;
    const second = (await slides.nth(1).boundingBox())!;
    expect(first.y).toBeGreaterThan(0);
    expect(first.y + first.height).toBeGreaterThan(second.y);
    await page.screenshot({ path: info.outputPath("stack.png") });
  }
  await page.locator(".works .shead a").click();
  await expect(page).toHaveURL(/\/works$/);
  await page.getByRole("button", { name: "Index", exact: true }).click();
  await page.getByRole("button", { name: /Shopify/ }).click();
  await expect(page.locator(".work-index article")).toHaveCount(1);
  await page.locator(".work-index a").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Meridian");
  await page.locator(".next-case").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Aveline Dental",
  );
  await page.locator(".case-meta a").click();
  await expect(page.locator("#care-support")).toBeInViewport();
  await expect(page.locator(".index-link[aria-current]")).toHaveAttribute(
    "href",
    "#care-support",
  );
});

test("contact review keeps the brief when editing", async ({ page }) => {
  await page.goto("/contact");
  const brief = page.locator(".brief");
  const next = brief.getByRole("button", { name: "Continue" });
  await next.click();
  await expect(brief.getByRole("alert")).toBeVisible();
  await brief.getByRole("button", { name: /Web design/ }).click();
  await next.click();
  await brief.getByLabel("Project details").fill("A furniture catalogue");
  await next.click();
  await brief.getByLabel("Your name").fill("Example");
  await brief.getByLabel("Email address").fill("visitor@example.com");
  await next.click();
  const href = await brief
    .getByRole("link", { name: "Open email app" })
    .getAttribute("href");
  expect(new URL(href!).searchParams.get("body")).toContain(
    "A furniture catalogue",
  );
  await brief.getByRole("button", { name: "Edit brief" }).click();
  await expect(brief.getByLabel("Your name")).toHaveValue("Example");
  await brief.getByRole("button", { name: "Back", exact: true }).click();
  await expect(brief.getByLabel("Project details")).toHaveValue(
    "A furniture catalogue",
  );
});

test("Home covers the first paint and skips the loader on reload", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const cover = document.querySelector(".ldr[data-cover]");
      if (!cover) return;
      observer.disconnect();
      requestAnimationFrame(() => {
        if (getComputedStyle(cover).display === "flex") {
          performance.mark("home-cover-visible");
        }
      });
    });
    observer.observe(document, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-cover"],
    });
  });
  await page.goto("/");
  await expect(page.locator(".ahw.is-in")).toBeVisible();
  await expect(page.locator(".ldr")).toBeHidden();
  expect(
    await page.evaluate(
      () => performance.getEntriesByName("home-cover-visible").length,
    ),
  ).toBe(1);
  await page.reload();
  await expect(page.locator(".ahw.is-in")).toBeVisible();
  await expect(page.locator(".ldr")).toBeHidden();
  expect(
    await page.evaluate(
      () => performance.getEntriesByName("home-cover-visible").length,
    ),
  ).toBe(0);
});

test("Home portrait, navigation, service preview and FAQs", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".ahw.is-in")).toBeVisible();
  await expect(page.locator(".ldr")).toBeHidden();
  await expect
    .poll(() =>
      page.locator("canvas").evaluate((canvas) => {
        const ctx = (canvas as HTMLCanvasElement).getContext("2d")!;
        return ctx.getImageData(
          ctx.canvas.width / 2,
          ctx.canvas.height * 0.6,
          1,
          1,
        ).data[3];
      }),
    )
    .toBeGreaterThan(0);
  if (page.viewportSize()!.width <= 900) {
    await page.locator(".ah-menu").click();
    await expect(page.locator(".mnav")).toBeVisible();
    await page.locator(".mn-g button").click();
    await expect(page.locator(".mn-g")).toHaveClass(/on/);
    await page.keyboard.press("Escape");
    await expect(page.locator(".mnav")).toBeHidden();
  } else {
    await page.locator(".svc").evaluate((el) => el.scrollIntoView());
    await page.locator(".dd button").hover();
    await expect(page.locator(".dd-p")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".dd button")).toHaveAttribute("aria-expanded","true");
    await page.locator(".dd button").focus();
    await page.keyboard.press("Escape");
    await expect(page.locator(".dd-p")).toBeHidden();
    await page.locator(".dd button").press("ArrowDown");
    await expect(page.locator(".dd-p a").first()).toBeFocused();
    await page.keyboard.press("End");
    await expect(page.locator(".dd-p a").last()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator(".dd button")).toBeFocused();
    await page.locator(".ix-r").nth(2).hover();
    await expect(page.locator("[data-dock-n]")).toHaveText("03 / 05");
  }
  const qs = page.locator(".acc-b");
  await expect(qs).toHaveCount(6);
  await expect(qs.first()).toHaveAttribute("aria-expanded", "true");
  await qs.nth(1).click();
  await expect(qs.first()).toHaveAttribute("aria-expanded", "false");
  await expect(qs.nth(1)).toHaveAttribute("aria-expanded", "true");
  if (page.viewportSize()!.width > 900) {
    const face = page.locator(".cl-i");
    await face.hover();
    await expect(face).not.toHaveClass(/is-grin/);
    await page.locator(".cl-t a").hover();
    await expect(face).toHaveClass(/is-grin/);
    await page.locator(".ft-word").hover();
    await expect(face).not.toHaveClass(/is-grin/);
    await expect(page.locator(".fwc").first()).toHaveAttribute("style", /--w/);
    await page.locator("[data-top]").click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(3);
  }
});

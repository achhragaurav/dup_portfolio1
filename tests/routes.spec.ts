import { test, expect } from "@playwright/test";
import { projects } from "../src/data/projects";

test.use({ reducedMotion: "no-preference" });

test.afterEach(async ({ page }) => {
  expect((await page.pageErrors()).map(error => error.message)).toEqual([]);
  expect((await page.consoleMessages()).filter(m => m.type() === "error").map(m => m.text())).toEqual([]);
});

test("homepage, archive, case studies and page navigation", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  const phone = page.viewportSize()!.width === 390;
  for (const path of ["/", "/works", "/works/orvel", "/about", "/contact", "/services"]) {
    if (path !== "/") await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(document.getAnimations().filter(a => a.effect?.getTiming().iterations === 1 &&
        a.timeline === document.timeline).map(a => a.finished.catch(() => null)));
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBe(0);
    await page.screenshot({ path: info.outputPath((path.slice(1) || "home").replace("/", "-") + ".png") });
  }
  await page.locator(".brand").click();
  await expect(page.locator(".home-cover")).toBeVisible();
  const slides = page.locator(".work-slide");
  await expect(slides).toHaveCount(projects.length);
  await slides.first().evaluate(e => e.scrollIntoView({ behavior: "instant" }));
  await expect(slides.first()).toHaveCSS("position", phone ? "relative" : "sticky");
  if (!phone) {
    await page.evaluate(() => scrollBy({ top: innerHeight * .42, behavior: "instant" }));
    const first = (await slides.first().boundingBox())!;
    const second = (await slides.nth(1).boundingBox())!;
    expect(first.y).toBeGreaterThan(0);
    expect(first.y + first.height).toBeGreaterThan(second.y);
    await page.screenshot({ path: info.outputPath("stack.png") });
  }
  await page.locator(".stack-section .section-head a").click();
  await expect(page).toHaveURL(/\/works$/);
  await page.getByRole("button", { name: "Index", exact: true }).click();
  await page.getByRole("button", { name: /Shopify/ }).click();
  await expect(page.locator(".work-index article")).toHaveCount(1);
  await page.locator(".work-index a").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Meridian");
  await page.locator(".next-case").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Aveline Dental");
  await page.locator(".case-meta a").click();
  await expect(page.locator("#care-support")).toBeInViewport();
  await expect(page.locator(".index-link[aria-current]")).toHaveAttribute("href", "#care-support");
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
  const href = await brief.getByRole("link", { name: "Open email app" }).getAttribute("href");
  expect(new URL(href!).searchParams.get("body")).toContain("A furniture catalogue");
  await brief.getByRole("button", { name: "Edit brief" }).click();
  await expect(brief.getByLabel("Your name")).toHaveValue("Example");
  await brief.getByRole("button", { name: "Back", exact: true }).click();
  await expect(brief.getByLabel("Project details")).toHaveValue("A furniture catalogue");
});

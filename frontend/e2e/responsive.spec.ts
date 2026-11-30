import { test, expect } from "@playwright/test";

const viewports = [
  { label: "small-phone", width: 320, height: 568 },
  { label: "large-phone", width: 430, height: 932 },
  { label: "short-phone", width: 667, height: 375 },
  { label: "tablet-portrait", width: 768, height: 1024 },
  { label: "tablet-landscape", width: 1024, height: 768 },
  { label: "laptop", width: 1366, height: 768 },
  { label: "ultrawide", width: 2560, height: 1080 },
];

for (const viewport of viewports) {
  test(`Journey stays readable without horizontal overflow: ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/?view=journey&stars=0");
    await expect(page.getByRole("navigation", { name: "Experiences" })).toBeVisible();
    await expect(page.locator(".center > .clock")).toBeVisible();
    await expect(page.getByRole("region", { name: "On this day" })).toBeVisible();
    await expect(page.locator(".journey-event")).toBeVisible();
    // Capture the settled design, not an intermediate reveal frame.
    await expect(page.locator(".journey-event")).toHaveCSS("opacity", "1");
    const results = await page.evaluate(() => {
      const dial = document.querySelector<HTMLElement>(".center > .clock")!.getBoundingClientRect();
      const stage = document.querySelector<HTMLElement>(".stage")!.getBoundingClientRect();
      const width = document.documentElement.scrollWidth;
      const image = document.querySelector<HTMLElement>(".journey-event img")?.getBoundingClientRect();
      const text = document.querySelector<HTMLElement>(".journey-copy")?.getBoundingClientRect();
      return {
        overflow: width - window.innerWidth,
        clock: dial.width,
        clockTop: dial.top,
        stageLeft: stage.left,
        imageRight: image?.right,
        textLeft: text?.left,
      };
    });
    expect(results.overflow).toBeLessThanOrEqual(2);
    expect(results.stageLeft).toBeGreaterThanOrEqual(-1);
    expect(results.clock).toBeGreaterThan(110);
    expect(results.clockTop).toBeGreaterThanOrEqual(-1);
    if (results.imageRight !== undefined && results.textLeft !== undefined) {
      expect(results.textLeft).toBeGreaterThanOrEqual(results.imageRight - 2);
    }
    await page.screenshot({ path: `test-results/journey-${viewport.label}.png`, fullPage: true });
  });
}

test("Studio changes persist only when Remember preferences is enabled", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?stars=0");
  await page.getByRole("button", { name: "Open Studio" }).click();
  const dialog = page.getByRole("dialog", { name: "Studio" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "settings", exact: true }).click();
  await dialog.getByRole("checkbox", { name: "Remember preferences" }).check();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("justtime.preferences"))).not.toBeNull();
  await dialog.getByRole("checkbox", { name: "Remember preferences" }).uncheck();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("justtime.preferences"))).toBeNull();
  await dialog.getByRole("button", { name: "Close Studio" }).click();
  await expect(dialog).toHaveCount(0);
});

test("Wallpaper exit remains keyboard-accessible and reduced motion disables reveal", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?view=journey&stars=0");
  await expect(page.locator(".journey-event")).toBeVisible();
  expect(await page.locator(".journey-event").evaluate(node => getComputedStyle(node).animationName)).toBe("none");
  await page.getByRole("button", { name: "Open Studio" }).click();
  await page.getByRole("button", { name: "Wallpaper", exact: true }).click();
  await expect(page.getByRole("button", { name: "Exit wallpaper mode" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open Studio" })).toBeVisible();
});

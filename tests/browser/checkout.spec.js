import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const version of ["a", "b"]) {
  test(`Checkout ${version}: invalid choices, correction, save, reload and shared history`, async ({
    page,
  }) => {
    await page.goto(`/checkout-${version}.html`);
    const advance = page.getByRole("button", {
      name: version === "a" ? "Place demo order" : "Review order",
      exact: true,
    });
    await advance.click();
    await expect(page.locator("#checkout-error")).toContainText(
      "Choose a size",
    );
    await expect(page.locator("#order-list li")).toHaveCount(0);
    await page.getByLabel("Size", { exact: true }).selectOption("M");
    await page.getByLabel("Quantity (1–10)").fill("2");
    if (version === "b") {
      await advance.click();
      await expect(page.locator("#order-total")).toHaveText("$56.00");
      await page.getByRole("button", { name: "Edit choices" }).click();
    }
    await page.getByLabel("Size", { exact: true }).selectOption("L");
    await page.getByLabel("Quantity (1–10)").fill("3");
    if (version === "b") await advance.click();
    await expect(page.locator("#order-total")).toHaveText("$84.00");
    await page
      .getByRole("button", { name: "Place demo order", exact: true })
      .click();
    const reference = await page.locator("#order-list strong").innerText();
    await expect(page.locator("#order-status")).toContainText(reference);
    await page.reload();
    await expect(page.locator("#order-list")).toContainText(reference);
    await expect(page.locator("#order-list")).toContainText("$84.00");
    await expect(page.locator("#order-list")).toContainText("Size L");
    await page.goto(`/checkout-${version === "a" ? "b" : "a"}.html`);
    await expect(page.locator("#order-list")).toContainText(reference);
  });
  test(`Checkout ${version}: phone and accessibility`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`/checkout-${version}.html`);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
  test(`Checkout ${version}: blocked storage never claims success`, async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Storage.prototype.setItem = () => {
        throw new Error("blocked");
      };
    });
    await page.goto(`/checkout-${version}.html`);
    await page.getByLabel("Size", { exact: true }).selectOption("M");
    if (version === "b")
      await page
        .getByRole("button", { name: "Review order", exact: true })
        .click();
    await page
      .getByRole("button", { name: "Place demo order", exact: true })
      .click();
    await expect(page.locator("#checkout-error")).toContainText(
      "could not be saved",
    );
    await expect(page.locator("#order-status")).toBeEmpty();
  });
}

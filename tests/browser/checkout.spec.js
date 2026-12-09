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
      await expect(page.locator("#order-status")).toBeEmpty();
      await expect(page.locator("#order-list li")).toHaveCount(0);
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
    await expect(
      page.getByRole("heading", { name: "Your demo order is saved" }),
    ).toBeVisible();
    await expect(page.locator("#order-status")).toContainText("$84.00");
    await expect(page.locator("#order-status")).toBeFocused();
    await expect(page.locator("#review")).toBeHidden();
    await expect(page.locator("#choices")).toBeHidden();
    await page
      .getByRole("link", { name: "View saved order in history" })
      .click();
    await expect(page.locator("#history")).toBeFocused();
    await expect(page.locator("#order-list li")).toHaveCount(1);
    await page
      .getByRole("button", { name: "Start another demo order" })
      .click();
    await expect(page.locator("#order-status")).toBeEmpty();
    await expect(page.locator("#choices")).toBeVisible();
    await expect(page.locator("#size")).toBeFocused();
    await expect(page.locator("#order-list li")).toHaveCount(1);
    await page.reload();
    await expect(page.locator("#order-list")).toContainText(reference);
    await expect(page.locator("#order-list")).toContainText("$84.00");
    await expect(page.locator("#order-list")).toContainText("Size L");
    await page.goto(`/checkout-${version === "a" ? "b" : "a"}.html`);
    await expect(page.locator("#order-list")).toContainText(reference);
  });
  test(`Checkout ${version}: cancel deletion, delete, reload and shared history`, async ({
    page,
  }) => {
    await page.goto(`/checkout-${version}.html`);
    await page.getByLabel("Size", { exact: true }).selectOption("M");
    if (version === "b")
      await page
        .getByRole("button", { name: "Review order", exact: true })
        .click();
    await page
      .getByRole("button", { name: "Place demo order", exact: true })
      .click();
    const remove = page.getByRole("button", { name: /Delete saved order/ });
    page.once("dialog", (dialog) => dialog.dismiss());
    await remove.click();
    await expect(page.locator("#order-list li")).toHaveCount(1);
    page.once("dialog", (dialog) => dialog.accept());
    await remove.click();
    await expect(page.locator("#order-list li")).toHaveCount(0);
    await expect(page.locator("#history")).toBeFocused();
    await expect(page.locator("#order-status")).toContainText("deleted");
    await page.reload();
    await expect(page.locator("#empty-history")).toBeVisible();
    await page.goto(`/checkout-${version === "a" ? "b" : "a"}.html`);
    await expect(page.locator("#order-list li")).toHaveCount(0);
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
    await page.getByLabel("Size", { exact: true }).selectOption("M");
    if (version === "b")
      await page
        .getByRole("button", { name: "Review order", exact: true })
        .click();
    await page
      .getByRole("button", { name: "Place demo order", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "Your demo order is saved" }),
    ).toBeVisible();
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

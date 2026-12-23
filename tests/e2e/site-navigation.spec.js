const { test, expect } = require("@playwright/test");

test.describe("WORKHUBAMA documentation", () => {
  test("loads the home page and follows its documentation entry point", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/WORKHUBAMA/i);
    await expect(
      page.getByRole("heading", { name: "Build with direction. Grow with purpose." })
    ).toBeVisible();

    await page.getByRole("link", { name: /Explore the documentation/i }).click();
    await expect(page).toHaveURL(/\/content\/$/);
    await expect(
      page.getByRole("heading", { name: "WORKHUBAMA Overview" })
    ).toBeVisible();
  });

  test("navigates to Our Approach and displays its core guidance", async ({ page }) => {
    await page.goto("/content/");
    await page.getByRole("navigation", { name: "Navigation" })
      .getByRole("link", { name: "Our Approach" }).click();

    await expect(page).toHaveURL(/\/content\/our-approach\/$/);
    await expect(page.getByRole("heading", { name: "Our Approach" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Consider the whole life of the work/ })
    ).toBeVisible();
    await expect(
      page.getByRole("blockquote").getByText(/Build with direction/)
    ).toBeVisible();
  });

  test("loads the working model page with its workflow diagram content", async ({ page }) => {
    await page.goto("/content/documentation-layout-sample/");
    await expect(
      page.getByRole("heading", { name: "Project Progress Management: A Working Model" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /A simple hierarchy of work/ })
    ).toBeVisible();
    await expect(page.locator(".mermaid")).toBeVisible();
  });
});

const { test, expect } = require("@playwright/test");

// Keep accessible-name assertions aligned with the full language-card label.
test.describe("WORKHUBAMA bilingual documentation", () => {
  test("shows the language selector at the root and opens both editions", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/WORKHUBAMA \\| Select Your Language/i);
    await expect(page.locator(".brand")).toHaveText("WORKHUBAMA");
    await expect(page.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/");
    await expect(page.getByRole("link", { name: "Korean" })).toHaveAttribute("href", "/ko/");

    // The accessible name includes the supporting description shown in the language card.
    await page.getByRole("link", { name: /^English Continue in English$/ }).click();
    await expect(page).toHaveURL(/\\/en\\/$/);
    await expect(page.getByRole("heading", { name: "Build with direction. Grow with purpose." })).toBeVisible();

    await page.goto("/ko/");
    await expect(page).toHaveURL(/\\/ko\\/$/);
    await expect(page.getByRole("heading", { name: "방향을 세우고. 목적을 향해 성장합니다." })).toBeVisible();
  });

  test("opens the English documentation and navigates to Our Approach", async ({ page }) => {
    await page.goto("/en/");
    await expect(page).toHaveTitle(/WORKHUBAMA/i);
    await page.getByRole("link", { name: /Explore the documentation/i }).click();
    await expect(page).toHaveURL(/\\/en\\/content\\/$/);
    await expect(page.getByRole("heading", { name: "WORKHUBAMA Overview" })).toBeVisible();

    await page.getByRole("navigation", { name: "Navigation" })
      .getByRole("link", { name: "Our Approach" }).click();
    await expect(page).toHaveURL(/\\/en\\/content\\/our-approach\\/$/);
    await expect(page.getByRole("heading", { name: "Our Approach" })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Consider the whole life of the work/ })).toBeVisible();
    await expect(page.getByRole("blockquote").getByText(/Build with direction/)).toBeVisible();
  });

  test("loads the English working model page and its workflow diagram", async ({ page }) => {
    await page.goto("/en/content/documentation-layout-sample/");
    await expect(page.getByRole("heading", { name: "Project Progress Management: A Working Model" })).toBeVisible();
    await expect(page.getByRole("heading", { name: /A simple hierarchy of work/ })).toBeVisible();
    await expect(page.locator(".mermaid")).toBeVisible();
  });

  test("opens the Korean documentation overview", async ({ page }) => {
    await page.goto("/ko/content/");
    await expect(page.getByRole("heading", { name: "WORKHUBAMA 개요" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "네비게이션" })
      .getByRole("link", { name: "우리의 접근 방식", exact: true })).toBeVisible();
  });
});

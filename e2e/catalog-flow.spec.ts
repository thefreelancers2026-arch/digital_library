import { test, expect } from "@playwright/test";

test.describe("Catalog E2E flow", () => {
  test("catalog → filter → search → detail", async ({ page }) => {
    // 1. Load catalog
    await page.goto("/books");
    await expect(page.locator("h1")).toContainText("Library Catalog");

    // Wait for books to load (aria-live region becomes visible with result count)
    await expect(page.locator("[aria-live='polite']")).toBeVisible();

    // 2. Apply a genre filter — click the label (not the sr-only input)
    const firstGenreLabel = page
      .locator('[aria-label="Filter by genre"] label')
      .first();
    await firstGenreLabel.click();

    // Wait for results to update
    await expect(page.locator("[aria-live='polite']")).toBeVisible();

    // URL should contain genre param
    await expect(page).toHaveURL(/genre=/);

    // 3. Type a search query
    const searchInput = page.locator('input[aria-label="Search books"]');
    await searchInput.fill("the");

    // Wait for debounced search to hit URL (300ms debounce + network)
    await page.waitForURL(/q=the/, { timeout: 5000 });

    // Results should still be visible
    await expect(page.locator("[aria-live='polite']")).toBeVisible();

    // 4. Click the first book card to go to detail page
    const firstCard = page.locator("a[href^='/books/b_']").first();
    await expect(firstCard).toBeVisible();
    const href = await firstCard.getAttribute("href");
    await firstCard.click();

    // 5. Verify detail page content
    await expect(page).toHaveURL(href!);
    await expect(page.locator("h1")).toBeVisible();

    // Detail page should show ISBN, Synopsis, and Author Bio sections
    await expect(page.getByText("ISBN")).toBeVisible();
    await expect(page.getByText("Synopsis")).toBeVisible();
    await expect(page.getByText("About the Author")).toBeVisible();

    // 6. Navigate back to catalog
    await page.locator('a[href="/books"]').first().click();
    await expect(page.locator("h1")).toContainText("Library Catalog");
  });
});

import { test, expect } from '@playwright/test';

test('UI search returns products matching the search term', async ({ page }) => {
  await page.goto('/');

  const searchTerm = 'saw';
  const searchInput = page.locator('input[type="text"]').first();
  const productNames = page.locator('a[href^="/product/"] h5');

  await searchInput.fill(searchTerm);
  await page.getByRole('button', { name: 'Search' }).click();

  await expect.poll(async () => {
    const displayedNames = await productNames.allTextContents();

    return displayedNames.length > 0 &&
      displayedNames.every(name =>
        name.trim().toLowerCase().includes(searchTerm)
      );
  }).toBeTruthy();

  const displayedNames = await productNames.allTextContents();

  expect(displayedNames.length).toBeGreaterThan(0);

  for (const name of displayedNames) {
    expect(name.trim().toLowerCase()).toContain(searchTerm);
  }
});
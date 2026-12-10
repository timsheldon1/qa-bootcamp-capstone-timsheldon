import { test, expect } from '@playwright/test';

test('UI sorts product names in ascending and descending order', async ({ page }) => {
  await page.goto('/');

  const sortDropdown = page.locator('select[aria-label="sort"]');
  const productNames = page.locator('a[href^="/product/"] h5');

  const getDisplayedNames = async (): Promise<string[]> => {
    const names = await productNames.allTextContents();
    return names.map(name => name.trim());
  };

  const isSorted = (names: string[], direction: 'asc' | 'desc') => {
    return names.length > 0 && names.every((name, index) => {
      if (index === 0) return true;

      return direction === 'asc'
        ? names[index - 1].localeCompare(name) <= 0
        : names[index - 1].localeCompare(name) >= 0;
    });
  };

  // Test ascending name order.
  await sortDropdown.selectOption('name,asc');

  await expect.poll(async () => {
    return isSorted(await getDisplayedNames(), 'asc');
  }).toBeTruthy();

  const ascendingNames = await getDisplayedNames();
  expect(isSorted(ascendingNames, 'asc')).toBeTruthy();

  // Test descending name order.
  await sortDropdown.selectOption('name,desc');

  await expect.poll(async () => {
    return isSorted(await getDisplayedNames(), 'desc');
  }).toBeTruthy();

  const descendingNames = await getDisplayedNames();
  expect(isSorted(descendingNames, 'desc')).toBeTruthy();
});

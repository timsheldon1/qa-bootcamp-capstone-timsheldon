import { test, expect } from '@playwright/test';

test('UI sorts product prices in ascending and descending order', async ({ page }) => {
  await page.goto('/');

  const sortDropdown = page.locator('select[aria-label="sort"]');
  const priceLinks = page.locator('a[href^="/product/"]').filter({
    hasText: /\$\d/
  });

  const getDisplayedPrices = async (): Promise<number[]> => {
    const texts = await priceLinks.allTextContents();

    return texts.map((text) => {
      const match = text.match(/\$([\d,]+(?:\.\d+)?)/);

      if (!match) {
        throw new Error(`Could not extract a price from: ${text}`);
      }

      return Number(match[1].replace(/,/g, ''));
    });
  };

  const isSorted = (prices: number[], direction: 'asc' | 'desc') => {
    return prices.every((price, index) => {
      if (index === 0) return true;

      return direction === 'asc'
        ? prices[index - 1] <= price
        : prices[index - 1] >= price;
    });
  };

  // Test ascending price order.
  await sortDropdown.selectOption('price,asc');

  await expect.poll(async () => {
    const prices = await getDisplayedPrices();
    return prices.length > 2 && isSorted(prices, 'asc');
  }).toBeTruthy();

  const ascendingPrices = await getDisplayedPrices();
  expect(isSorted(ascendingPrices, 'asc')).toBeTruthy();

  // Test descending price order.
  await sortDropdown.selectOption('price,desc');

  await expect.poll(async () => {
    const prices = await getDisplayedPrices();
    return prices.length > 2 && isSorted(prices, 'desc');
  }).toBeTruthy();

  const descendingPrices = await getDisplayedPrices();
  expect(isSorted(descendingPrices, 'desc')).toBeTruthy();
});

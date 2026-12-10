import { test, expect } from '@playwright/test';

test('UI price filter displays products within the selected maximum price', async ({ page }) => {
  await page.goto('/');

  const maxSlider = page.locator('.ngx-slider-pointer-max');
  await expect(maxSlider).toBeVisible();

  const initialMax = Number(await maxSlider.getAttribute('aria-valuenow'));
  const targetMax = 15;

  const key = initialMax > targetMax ? 'ArrowLeft' : 'ArrowRight';
  const steps = Math.abs(initialMax - targetMax);

  await maxSlider.focus();

  for (let i = 0; i < steps; i++) {
    await maxSlider.press(key);
  }

  await expect(maxSlider).toHaveAttribute('aria-valuenow', String(targetMax));

  const productCards = page.locator('a').filter({
    has: page.locator('h5'),
  });

  const getDisplayedPrices = async (): Promise<number[]> => {
    const texts = await productCards.allTextContents();

    return texts.map((text) => {
      const match = text.match(/\$([\d,]+(?:\.\d+)?)/);

      if (!match) {
        throw new Error(`Could not extract a price from: ${text}`);
      }

      return Number(match[1].replace(/,/g, ''));
    });
  };

  await expect.poll(async () => {
    const prices = await getDisplayedPrices();

    return prices.length > 0 && prices.every((price) => price <= targetMax);
  }).toBeTruthy();

  const displayedPrices = await getDisplayedPrices();

  expect(displayedPrices.length).toBeGreaterThan(0);
  expect(displayedPrices.every((price) => price <= targetMax)).toBeTruthy();
});

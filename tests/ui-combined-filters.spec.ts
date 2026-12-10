
import { test, expect } from '@playwright/test';
import { CataloguePage } from '../pages/catalogue.page';

test('TS-01: combined search, category and price filters return matching products', async ({
  page,
  request,
}) => {
  const catalogue = new CataloguePage(page);
  const searchTerm = 'hammer';
  const categoryName = 'Hammer';
  const minimumPrice = 10;
  const maximumPrice = 20;

  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');
  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  await catalogue.open();
  await catalogue.search(searchTerm);
  await catalogue.selectHammerCategory();
  await catalogue.setPriceRange(minimumPrice, maximumPrice);
  await catalogue.waitForPricesInRange(minimumPrice, maximumPrice);

  const productNames = (await catalogue.getProductNames()).map((name) =>
    name.trim()
  );
  const productPrices = await catalogue.getProductPrices();
  const productIds = await catalogue.getProductIds();

  expect(productIds.length).toBeGreaterThan(0);
  expect(productNames.length).toBe(productIds.length);
  expect(productPrices.length).toBe(productIds.length);

  for (const name of productNames) {
    expect(name.toLowerCase()).toContain(searchTerm);
  }

  for (const price of productPrices) {
    expect(price).toBeGreaterThanOrEqual(minimumPrice);
    expect(price).toBeLessThanOrEqual(maximumPrice);
  }

  const productResponses = await Promise.all(
    productIds.map((productId) =>
      request.get(`${apiUrl}/products/${productId}`)
    )
  );

  for (const response of productResponses) {
    expect(response.status()).toBe(200);

    const product = await response.json();
    expect(product.category.name).toBe(categoryName);
  }
});

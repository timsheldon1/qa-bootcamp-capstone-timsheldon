
import { test, expect } from '@playwright/test';

test('TS-03: API price filtering includes both exact boundaries', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const minPrice = 12.01;
  const maxPrice = 14.15;

  const response = await request.get(`${apiUrl}/products`, {
    params: {
      between: `price,${minPrice},${maxPrice}`,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    total: number;
    data: Array<{
      id: string;
      name: string;
      price: number;
    }>;
  };

  expect(body.total).toBeGreaterThan(0);

  const prices = body.data.map(product => product.price);

  expect(prices).toContain(minPrice);
  expect(prices).toContain(maxPrice);

  for (const price of prices) {
    expect(price).toBeGreaterThanOrEqual(minPrice);
    expect(price).toBeLessThanOrEqual(maxPrice);
  }

  expect(body.data.some(product => product.name === 'Pliers')).toBeTruthy();
  expect(body.data.some(product => product.name === 'Combination Pliers')).toBeTruthy();
});


import { test, expect } from '@playwright/test';

test('API price filter returns products within the requested range', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const minPrice = 10;
  const maxPrice = 30;

  const response = await request.get(`${apiUrl}/products`, {
    params: {
      between: `price,${minPrice},${maxPrice}`,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    total?: number;
    data?: Array<{
      price?: number;
    }>;
  };

  expect(body.total).toBeGreaterThan(0);
  expect(Array.isArray(body.data)).toBeTruthy();

  for (const product of body.data ?? []) {
    expect(typeof product.price).toBe('number');
    expect(product.price).toBeGreaterThanOrEqual(minPrice);
    expect(product.price).toBeLessThanOrEqual(maxPrice);
  }
});

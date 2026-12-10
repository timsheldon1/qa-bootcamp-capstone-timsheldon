import { test, expect } from '@playwright/test';

test('API search without a query returns an empty result', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const response = await request.get(`${apiUrl}/products/search`);

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    total?: number;
    data?: Array<unknown>;
  };

  expect(body.total).toBe(0);
  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data).toHaveLength(0);
});

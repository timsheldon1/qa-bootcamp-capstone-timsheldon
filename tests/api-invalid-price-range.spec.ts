import { test, expect } from '@playwright/test';

test('API returns an empty result for a reversed price range', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const response = await request.get(`${apiUrl}/products`, {
    params: {
      between: 'price,30,10',
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    total?: number;
    data?: Array<unknown>;
  };

  expect(body.total).toBe(0);
  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data).toHaveLength(0);
});


import { test, expect } from '@playwright/test';

test('API search returns products matching the search term', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const searchTerm = 'hammer';

  const response = await request.get(`${apiUrl}/products/search`, {
    params: {
      q: searchTerm,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    total?: number;
    data?: Array<{
      name?: string;
    }>;
  };

  expect(body.total).toBeGreaterThan(0);
  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data?.length).toBeGreaterThan(0);

  for (const product of body.data ?? []) {
    expect(product.name?.toLowerCase()).toContain(searchTerm);
  }
});

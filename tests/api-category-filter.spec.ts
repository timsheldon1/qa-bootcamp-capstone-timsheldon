
import { test, expect } from '@playwright/test';

test('API category filter returns products from the requested category', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const categoryName = 'Hammer';

  const categoriesResponse = await request.get(`${apiUrl}/categories`);

  expect(categoriesResponse.status()).toBe(200);

  const categories = await categoriesResponse.json() as Array<{
    id: string;
    name: string;
  }>;

  const category = categories.find(
    (item) => item.name === categoryName
  );

  expect(category, `Category "${categoryName}" should exist`).toBeTruthy();

  const response = await request.get(`${apiUrl}/products`, {
    params: {
      by_category: category!.id,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    data?: Array<{
      category?: {
        id?: string;
        name?: string;
      };
    }>;
  };

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data!.length).toBeGreaterThan(0);

  for (const product of body.data!) {
    expect(product.category?.id).toBe(category!.id);
    expect(product.category?.name).toBe(categoryName);
  }
});


import { test, expect } from '@playwright/test';
test('API applies category and price filters together', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const categoryName = 'Hammer';
  const minPrice = 10;
  const maxPrice = 20;

  // Retrieve the category ID dynamically.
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

  // Apply both filters in the same request.
  const response = await request.get(`${apiUrl}/products`, {
    params: {
      by_category: category!.id,
      between: `price,${minPrice},${maxPrice}`,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    data?: Array<{
      price?: number;
      category?: {
        id?: string;
        name?: string;
      };
    }>;
  };

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data!.length).toBeGreaterThan(0);

  // Verify that every product satisfies both filters.
  for (const product of body.data!) {
    expect(product.category?.id).toBe(category!.id);
    expect(product.category?.name).toBe(categoryName);

    expect(typeof product.price).toBe('number');
    expect(product.price).toBeGreaterThanOrEqual(minPrice);
    expect(product.price).toBeLessThanOrEqual(maxPrice);
  }
});

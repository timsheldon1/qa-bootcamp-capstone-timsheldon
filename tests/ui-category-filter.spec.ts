
import { test, expect } from '@playwright/test';

test('UI category filter displays products from the selected category', async ({ page, request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const categoryName = 'Hand Saw';

  // Find the category ID dynamically.
  const categoriesResponse = await request.get(`${apiUrl}/categories`);

  expect(categoriesResponse.status()).toBe(200);

  const categories = await categoriesResponse.json() as Array<{
    id: string;
    name: string;
  }>;

  const category = categories.find(item => item.name === categoryName);

  expect(category, `Category "${categoryName}" should exist`).toBeTruthy();

  // Retrieve products belonging to the selected category.
  const productsResponse = await request.get(`${apiUrl}/products`, {
    params: {
      by_category: category!.id,
    },
  });

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json() as {
    data: Array<{ id: string }>;
  };

  const expectedProductIds = new Set(
    productsBody.data.map(product => product.id)
  );

  expect(expectedProductIds.size).toBeGreaterThan(0);

  // Apply the category filter in the UI.
  await page.goto('/');

  const categoryCheckbox = page.getByRole('checkbox', {
    name: categoryName,
  });

  await expect(categoryCheckbox).toBeVisible();
  await categoryCheckbox.check();

  const productLinks = page.locator('a[href^="/product/"]');

  // Wait until the UI displays products belonging to the selected category.
  await expect.poll(async () => {
    const displayedLinks = await productLinks.evaluateAll(links =>
      links.map(link => link.getAttribute('href'))
    );

    const displayedProductIds = displayedLinks
      .filter((href): href is string => href !== null)
      .map(href => href.split('/').pop()!);

    return displayedProductIds.length > 0 &&
      displayedProductIds.every(id => expectedProductIds.has(id));
  }).toBeTruthy();

  // Read the final displayed product IDs for an explicit assertion.
  const displayedLinks = await productLinks.evaluateAll(links =>
    links.map(link => link.getAttribute('href'))
  );

  const displayedProductIds = displayedLinks
    .filter((href): href is string => href !== null)
    .map(href => href.split('/').pop()!);

  expect(displayedProductIds.length).toBeGreaterThan(0);

  for (const productId of displayedProductIds) {
    expect(expectedProductIds.has(productId)).toBeTruthy();
  }
});

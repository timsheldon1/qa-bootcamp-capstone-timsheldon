import { test, expect } from '@playwright/test';

test('API pagination returns distinct products on consecutive pages', async ({ request }) => {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const getPage = async (pageNumber: number) => {
    const response = await request.get(`${apiUrl}/products`, {
      params: {
        page: String(pageNumber),
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json() as {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
      data: Array<{
        id: string;
        name: string;
      }>;
    };

    return body;
  };

  const firstPage = await getPage(1);

  expect(firstPage.current_page).toBe(1);
  expect(firstPage.data.length).toBeGreaterThan(0);
  expect(firstPage.data.length).toBeLessThanOrEqual(firstPage.per_page);

  expect(firstPage.last_page).toBeGreaterThanOrEqual(1);
  expect(firstPage.total).toBeGreaterThan(0);

  if (firstPage.last_page < 2) {
    test.skip(true, 'The live catalogue does not currently have a second page.');
  }

  const secondPage = await getPage(2);

  expect(secondPage.current_page).toBe(2);
  expect(secondPage.data.length).toBeGreaterThan(0);
  expect(secondPage.data.length).toBeLessThanOrEqual(secondPage.per_page);

  const firstPageIds = firstPage.data.map(product => product.id);
  const secondPageIds = secondPage.data.map(product => product.id);

  expect(new Set(firstPageIds).size).toBe(firstPageIds.length);
  expect(new Set(secondPageIds).size).toBe(secondPageIds.length);

  const duplicateIds = firstPageIds.filter(id => secondPageIds.includes(id));

  expect(duplicateIds).toHaveLength(0);
});

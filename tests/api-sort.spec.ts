
import { test, expect, APIRequestContext } from '@playwright/test';

async function getProductNames(
  request: APIRequestContext,
  direction: 'asc' | 'desc'
): Promise<string[]> {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const response = await request.get(`${apiUrl}/products`, {
    params: {
      sort: `name,${direction}`,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    data?: Array<{ name?: string }>;
  };

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data!.length).toBeGreaterThan(1);

  const names: string[] = [];

  for (const product of body.data!) {
    expect(typeof product.name).toBe('string');
    names.push(product.name!);
  }

  return names;
}

async function getProductPrices(
  request: APIRequestContext,
  direction: 'asc' | 'desc'
): Promise<number[]> {
  const apiUrl = process.env.TOOLSHOP_API_URL?.replace(/\/+$/, '');

  if (!apiUrl) {
    throw new Error('TOOLSHOP_API_URL is not configured.');
  }

  const response = await request.get(`${apiUrl}/products`, {
    params: {
      sort: `price,${direction}`,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json() as {
    data?: Array<{ price?: number }>;
  };

  expect(Array.isArray(body.data)).toBeTruthy();
  expect(body.data!.length).toBeGreaterThan(1);

  const prices: number[] = [];

  for (const product of body.data!) {
    expect(typeof product.price).toBe('number');
    prices.push(product.price!);
  }

  return prices;
}

test('API sorts product names in ascending order', async ({ request }) => {
  const names = await getProductNames(request, 'asc');

  for (let index = 1; index < names.length; index++) {
    expect(
      names[index - 1].localeCompare(names[index])
    ).toBeLessThanOrEqual(0);
  }
});

test('API sorts product names in descending order', async ({ request }) => {
  const names = await getProductNames(request, 'desc');

  for (let index = 1; index < names.length; index++) {
    expect(
      names[index - 1].localeCompare(names[index])
    ).toBeGreaterThanOrEqual(0);
  }
});

test('API sorts product prices in ascending order', async ({ request }) => {
  const prices = await getProductPrices(request, 'asc');

  for (let index = 1; index < prices.length; index++) {
    expect(prices[index - 1]).toBeLessThanOrEqual(prices[index]);
  }
});

test('API sorts product prices in descending order', async ({ request }) => {
  const prices = await getProductPrices(request, 'desc');

  for (let index = 1; index < prices.length; index++) {
    expect(prices[index - 1]).toBeGreaterThanOrEqual(prices[index]);
  }
});

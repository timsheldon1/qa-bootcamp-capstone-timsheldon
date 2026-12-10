
import { expect, Locator, Page } from '@playwright/test';

export class CataloguePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly hammerCategory: Locator;
  readonly minPriceSlider: Locator;
  readonly maxPriceSlider: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByRole('textbox').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.hammerCategory = page.getByRole('checkbox', { name: 'Hammer' });
    this.minPriceSlider = page.getByRole('slider', {
      name: 'ngx-slider',
      exact: true,
    });
    this.maxPriceSlider = page.getByRole('slider', {
      name: 'ngx-slider-max',
    });
    this.productCards = page.locator('a[href^="/product/"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async selectHammerCategory(): Promise<void> {
    await this.hammerCategory.check();
  }

  async setPriceRange(minimum: number, maximum: number): Promise<void> {
    await expect(this.minPriceSlider).toBeVisible();
    await expect(this.maxPriceSlider).toBeVisible();

    const currentMaximum = Number(
      await this.maxPriceSlider.getAttribute('aria-valuenow')
    );

    await this.maxPriceSlider.focus();

    const maxKey = maximum >= currentMaximum ? 'ArrowRight' : 'ArrowLeft';

    for (let i = 0; i < Math.abs(maximum - currentMaximum); i++) {
      await this.maxPriceSlider.press(maxKey);
    }

    const currentMinimum = Number(
      await this.minPriceSlider.getAttribute('aria-valuenow')
    );

    await this.minPriceSlider.focus();

    const minKey = minimum >= currentMinimum ? 'ArrowRight' : 'ArrowLeft';

    for (let i = 0; i < Math.abs(minimum - currentMinimum); i++) {
      await this.minPriceSlider.press(minKey);
    }

    await expect(this.minPriceSlider).toHaveAttribute(
      'aria-valuenow',
      String(minimum)
    );

    await expect(this.maxPriceSlider).toHaveAttribute(
      'aria-valuenow',
      String(maximum)
    );
  }

  async waitForPricesInRange(
    minimum: number,
    maximum: number
  ): Promise<void> {
    await expect
      .poll(
        async () => {
          const prices = await this.getProductPrices();

          return (
            prices.length > 0 &&
            prices.every((price) => price >= minimum && price <= maximum)
          );
        },
        { timeout: 15000 }
      )
      .toBeTruthy();
  }

  async getProductNames(): Promise<string[]> {
    return this.productCards.locator('h5').allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const cards = await this.productCards.allTextContents();

    return cards.map((card) => {
      const match = card.match(/\$([\d,]+(?:\.\d+)?)/);

      if (!match) {
        throw new Error(`Could not extract a price from: ${card}`);
      }

      return Number(match[1].replace(/,/g, ''));
    });
  }

  async getProductIds(): Promise<string[]> {
    return this.productCards.evaluateAll((cards) =>
      cards
        .map((card) => card.getAttribute('data-test'))
        .filter((value): value is string => value !== null)
        .map((value) => value.replace('product-', ''))
    );
  }
}

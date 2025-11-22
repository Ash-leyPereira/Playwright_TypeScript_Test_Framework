import { Page } from '@playwright/test';

export default class SearchResultsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Return the Page that contains the opened product (could be the same page or a new tab)
  async openFirstResult(): Promise<Page> {
    const first = this.page.locator('div.s-main-slot div[data-component-type="s-search-result"]').first();
    const link = first.locator('.a-link-normal.s-no-outline').first();

    const target = await link.getAttribute('target');

    if (target === '_blank') {
      // link opens in a new tab / popup
      const [popup] = await Promise.all([
        this.page.context().waitForEvent('page'),
        link.click()
      ]);
      await popup.waitForLoadState('domcontentloaded');
      return popup;
    } else {
      // same-tab navigation
      await Promise.all([
        this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
        link.click()
      ]);
      return this.page;
    }
  }

  async firstResultTitle() {
    const title = this.page.locator('div.s-main-slot div[data-component-type="s-search-result"]').first().locator('a h2 span');
    return (await title.textContent())?.trim() ?? '';
  }

  async firstResultPrice() {
    const priceLocator = this.page.locator('div.s-main-slot div[data-component-type="s-search-result"]').first().locator('.a-price .a-offscreen');
    return (await priceLocator.first().textContent())?.trim() ?? null;
  }
}
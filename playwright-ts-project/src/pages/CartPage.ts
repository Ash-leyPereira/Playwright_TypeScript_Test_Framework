import { Page } from '@playwright/test';

export default class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async firstCartItemTitle() {
    const loc = this.page.locator('.sc-list-item-content .a-list-item .a-link-normal .sc-product-link').first();
    if (await loc.count() === 0) {
      // fallback
      const alt = this.page.locator('.sc-list-item .sc-product-title').first();
      return (await alt.textContent())?.trim() ?? '';
    }
    return (await loc.textContent())?.trim() ?? '';
  }

  async cartSubtotal() {
    // Amazon shows subtotal with currency symbol
    const subtotalLocs = [
      '#sc-subtotal-amount-buybox .a-size-medium',
      '#sc-subtotal-amount-activecart .a-size-medium',
      '.sc-subtotal .a-size-medium'
    ];
    for (const sel of subtotalLocs) {
      const loc = this.page.locator(sel);
      if (await loc.count() > 0) {
        const txt = (await loc.first().textContent())?.trim();
        if (txt) return txt;
      }
    }
    // fallback: grab the price text somewhere in cart
    const anyPrice = this.page.locator('.sc-product-price .a-offscreen').first();
    return (await anyPrice.textContent())?.trim() ?? null;
  }
}
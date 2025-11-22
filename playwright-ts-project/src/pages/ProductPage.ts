import { Page } from '@playwright/test';

export default class ProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async title() {
    const t = this.page.locator('#productTitle').first();
    return (await t.textContent())?.trim() ?? '';
  }

  async price() {
    // Try several selectors used by Amazon for price
    const selectors = ['#priceblock_ourprice', '#priceblock_dealprice', '.a-price .a-offscreen'];
    for (const sel of selectors) {
      const loc = this.page.locator(sel);
      if (await loc.count() > 0) {
        const txt = (await loc.first().textContent())?.trim();
        if (txt) return txt;
      }
    }
    return null;
  }

  async addToCart() {
    // Click add to cart and wait for confirmation
    if (await this.page.locator('#add-to-cart-button').count() > 0) {
      // capture current cart count (fallback to "0" if not present)
      const prevCount = (await this.page.locator('#nav-cart-count').first().textContent().catch(() => '0'))?.trim() ?? '0';

      // Click and wait for any cart-related network response (best-effort)
      await Promise.all([
        this.page.click('#add-to-cart-button'),
        this.page.waitForResponse(resp => resp.url().includes('/gp/cart') || resp.url().includes('/cart') || resp.status() === 200).catch(() => undefined),
      ]);

      // Wait for either:
      //  - Amazon's "added to cart" side-sheet/modal,
      //  - navigation (some flows navigate to a confirmation/cart page),
      //  - or the cart count to change.
      try {
        await Promise.race([
          this.page.waitForSelector(
            '#huc-v2-order-row-confirm-text, #attach-added-to-cart-message, #attach-accessory-cart-subtotal, #attachDisplayAddBase, #attach-close_sideSheet-link',
            { timeout: 15000 }
          ),
          this.page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 15000 }),
          this.page.waitForFunction(
            ({ selector, previous }) => {
              const el = document.querySelector(selector);
              return !!el && (el.textContent || '').trim() !== previous;
            },
            { selector: '#nav-cart-count', previous: prevCount },
            { timeout: 15000 }
          ),
        ]);
      } catch {
        // fallback short wait if none of the above happened in time
        await this.page.waitForTimeout(3000);
      }
    } else {
      throw new Error('Add to cart button not found');
    }
  }

  async goToCart() {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.page.click('a#nav-cart'),
    ]);
  }
}
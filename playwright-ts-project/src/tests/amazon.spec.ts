import { expect } from '@playwright/test';
import { test } from '../fixtures/testFixtures';
import AmazonHomePage from '../pages/AmazonHomePage';
import SearchResultsPage from '../pages/SearchResultsPage';
import ProductPage from '../pages/ProductPage';
import CartPage from '../pages/CartPage';
import { parsePrice } from '../utils/helpers'

test.describe('Amazon.in product search and cart', () => {
  test('search -> open first product -> verify price -> add to cart -> verify cart', async ({ page }) => {
    const home = new AmazonHomePage(page);
    await home.goto();

    const query = 'Logitech wireless mouse';
    await home.searchFor(query);

    const results = new SearchResultsPage(page);
    const firstTitle = await results.firstResultTitle();
    expect(firstTitle.toLowerCase()).toContain('logitech');

    // capture search-listing price (if available)
    const listPriceText = await results.firstResultPrice();

    // open first result — this may return a new Page if opened in a new tab
    const productPage = await results.openFirstResult();

    // use the returned page when creating the ProductPage
    const product = new ProductPage(productPage);
    const productTitle = await product.title();
    expect(productTitle).toContain('Logitech');

    const productPriceText = await product.price();
    const productPrice = parsePrice(productPriceText ?? listPriceText);
    expect(productPrice).not.toBeNull();

    // add to cart and verify cart subtotal
    await product.addToCart();
    await product.goToCart();

    const cart = new CartPage(productPage);
    const cartItemTitle = await cart.firstCartItemTitle();
    expect(cartItemTitle || productTitle).toContain('Logitech123');

    const cartSubtotalText = await cart.cartSubtotal();
    const cartSubtotal = parsePrice(cartSubtotalText);
    expect(cartSubtotal).not.toBeNull();

    // allow small differences due to fees: check subtotal >= product price
    if (productPrice !== null && cartSubtotal !== null) {
      expect(cartSubtotal).toBeGreaterThanOrEqual(productPrice - 0.01);
    }
  });
});
import { Page } from '@playwright/test';

export default class AmazonHomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    // baseURL is set in playwright.config.ts
    await this.page.goto('/');
    await this.page.waitForLoadState('load');
  }

  async searchFor(query: string) {
    await this.page.fill('input#twotabsearchtextbox', query);
    // Wait for navigation until DOMContentLoaded (networkidle can hang on some sites)
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      this.page.click('input#nav-search-submit-button'),
    ]);
    // optionally wait for a search-result-specific element:
    await this.page.waitForSelector('div.s-main-slot', { timeout: 10000 });
  }
}
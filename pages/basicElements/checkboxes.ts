import { Page, Locator, expect } from '@playwright/test';

export class CheckboxPage {
  readonly page: Page;

  readonly newsletterCheckbox: Locator;
  readonly termsCheckbox: Locator;
  readonly newsletterCurrentState: Locator;
  readonly termsCurrentState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newsletterCheckbox = page
      .getByRole('checkbox', { name: 'Subscribe to newsletter' })
      .first();
    this.termsCheckbox = page
      .getByRole('checkbox', { name: 'Accept terms and conditions' })
      .first();
    this.newsletterCurrentState = page.locator('.test-card p').nth(0);
    this.termsCurrentState = page.locator('.test-card p').nth(1);
  }

  async checkCheckbox(field: Locator) {
    await field.check();
  }

  async uncheckCheckbox(field: Locator) {
    await field.uncheck();
  }

  async isCheckboxChecked(isTrue: boolean, field: Locator) {
    if (isTrue) {
      await expect(field).toBeChecked();
    } else {
      await expect(field).not.toBeChecked();
    }
  }

  async assertCurrentState(isNewsletter: boolean, isTrue: boolean) {
    if (isNewsletter) {
      await expect(this.newsletterCurrentState).toHaveText(
        `Newsletter: ${isTrue ? 'checked' : 'unchecked'}`,
      );
    } else {
      await expect(this.termsCurrentState).toHaveText(`Terms: ${isTrue ? 'checked' : 'unchecked'}`);
    }
  }
}

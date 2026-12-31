import { Page, Locator, expect } from '@playwright/test';

export class RadioButtonPage {
  readonly page: Page;

  readonly chromeRadioButton: Locator;
  readonly firefoxRadioButton: Locator;
  readonly safariRadioButton: Locator;
  readonly internetExplorerRadioButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.chromeRadioButton = page.getByRole('radio', { name: 'Chrome' }).first();
    this.firefoxRadioButton = page.getByRole('radio', { name: 'Firefox' }).first();
    this.safariRadioButton = page.getByRole('radio', { name: 'Safari' }).first();
    this.internetExplorerRadioButton = page
      .getByRole('radio', { name: 'Internet Explorer' })
      .first();
  }

  async selectRadioButton(field: Locator) {
    await field.click();
  }

  async isRadioButtonSelected(field: Locator, isSelected: boolean = true) {
    if (isSelected) {
      await expect(field).toBeChecked();
    } else {
      await expect(field).not.toBeChecked();
    }
  }
}

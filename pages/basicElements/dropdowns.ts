import { Page, Locator, expect } from '@playwright/test';

export class DropdownPage {
  readonly page: Page;

  readonly countryDropdown: Locator;
  readonly languagesDropdown: Locator;
  readonly shirtSizeDropdown: Locator;
  readonly shirtSizeDropdownOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countryDropdown = page.getByRole('combobox', { name: 'Select a country' });
    this.languagesDropdown = page.getByLabel('Languages you speak');
    this.shirtSizeDropdown = page.getByRole('button', { name: 'Shirt size' });
    this.shirtSizeDropdownOption = page.getByRole('option', { name: 'Large' });
  }

  async selectCountryDropdown(optionValue: string) {
    await this.countryDropdown.selectOption({ label: optionValue });
  }

  async selectLanguagesDropdown(optionValue: string[]) {
    await this.languagesDropdown.selectOption(optionValue);
  }

  async selectShirtSizeDropdown(optionValue: string) {
    await expect(
      this.shirtSizeDropdown.selectOption(optionValue, { timeout: 1000 }),
    ).rejects.toThrow(/not a <select> element/);
    await this.shirtSizeDropdown.click();
    await this.shirtSizeDropdownOption.click();
  }
}

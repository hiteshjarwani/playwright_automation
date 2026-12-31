import { Page, Locator, expect } from '@playwright/test';

export class InputPage {
  readonly page: Page;

  readonly usernameField: Locator;
  readonly usernameAssertMessage: Locator;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly numberField: Locator;
  readonly dateField: Locator;
  readonly rangeBar: Locator;
  readonly summaryAssertMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameField = page.getByPlaceholder('Enter username').first();
    this.usernameAssertMessage = page.getByTestId('username-result').first();
    this.emailField = page.getByPlaceholder('email@example.com').first();
    this.passwordField = page.getByPlaceholder('Enter password').first();
    this.numberField = page.getByTestId('number-input').first();
    this.dateField = page.getByTestId('date-input').first();
    this.rangeBar = page.getByTestId('range-input').first();
    this.summaryAssertMessage = page.getByTestId('other-inputs-result').locator('ul li');
  }

  async enterField(field: Locator, value: string) {
    await field.fill(value);
  }

  async assertUsernameMessage(expectedMessage: string) {
    await expect(this.usernameAssertMessage).toHaveText(`You entered: ${expectedMessage}`);
  }

  async assertOtherInputsMessage(
    expectedEmail: string = 'N/A',
    expectedNumber: string = 'N/A',
    expectedDate: string = 'N/A',
    expectedRange: string = '50',
  ) {
    await expect(this.summaryAssertMessage.nth(0)).toHaveText(`Email: ${expectedEmail}`);
    await expect(this.summaryAssertMessage.nth(1)).toHaveText(`Password: ••••••••`);
    await expect(this.summaryAssertMessage.nth(2)).toHaveText(`Number: ${expectedNumber}`);
    await expect(this.summaryAssertMessage.nth(3)).toHaveText(`Date: ${expectedDate}`);
    await expect(this.summaryAssertMessage.nth(4)).toHaveText(`Range: ${expectedRange}`);
  }
}

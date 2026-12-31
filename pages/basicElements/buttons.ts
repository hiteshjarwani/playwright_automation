import { Page, Locator, expect } from '@playwright/test';
import { BUTTONS, BUTTON_ACTIONS, BUTTON_MESSAGES } from '../../constants/buttons-constants';

export class ButtonPage {
  readonly page: Page;

  readonly clickMeButton: Locator;
  readonly primaryActionButton: Locator;
  readonly disabledButton: Locator;
  readonly doubleClickButton: Locator;
  readonly rightClickButton: Locator;
  readonly assertionMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.clickMeButton = page.getByRole('button', { name: BUTTONS.CLICK_ME }).first();
    this.primaryActionButton = page.getByRole('button', { name: BUTTONS.PRIMARY }).first();
    this.disabledButton = page.getByRole('button', { name: BUTTONS.DISABLED }).first();
    this.doubleClickButton = page.getByRole('button', { name: BUTTONS.DOUBLE_CLICK }).first();
    this.rightClickButton = page.getByRole('button', { name: BUTTONS.RIGHT_CLICK }).first();
    this.assertionMessage = page.getByRole('status').first();
  }

  async clickButton(button: Locator, action: (typeof BUTTON_ACTIONS)[keyof typeof BUTTON_ACTIONS]) {
    switch (action) {
      case BUTTON_ACTIONS.CLICK:
        await button.click();
        await expect(this.assertionMessage).toHaveText(BUTTON_MESSAGES.CLICK_ME);
        await expect(this.clickMeButton).toHaveClass('secondary');
        break;
      case BUTTON_ACTIONS.PRIMARY_CLICK:
        await expect(this.primaryActionButton).toHaveCSS('background-color', 'rgb(47, 95, 208)');
        await button.click();
        await expect(this.assertionMessage).toHaveText(BUTTON_MESSAGES.PRIMARY);
        await expect(this.primaryActionButton).not.toHaveClass('secondary');

        break;
      case BUTTON_ACTIONS.DISABLED_CLICK:
        await expect(button).toBeDisabled();
        break;
      case BUTTON_ACTIONS.DOUBLE_CLICK:
        await button.dblclick();
        await expect(this.assertionMessage).toHaveText(BUTTON_MESSAGES.DOUBLE_CLICK);
        break;
      case BUTTON_ACTIONS.RIGHT_CLICK:
        await button.click({ button: 'right' });
        await expect(this.assertionMessage).toHaveText(BUTTON_MESSAGES.RIGHT_CLICK);
        break;
    }
  }
}

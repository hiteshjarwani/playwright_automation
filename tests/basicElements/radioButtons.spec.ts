import { test, expect } from '@playwright/test';
import { TEST_MODULES } from '../../constants/test-modules';
import { SideBarNavigator } from '../../pages/sideBarNavigator';
import { RadioButtonPage } from '../../pages/basicElements/radioButtons';
import { CommonPageElements } from '../../pages/commonPageElements';
import { ROUTES } from '../../constants/routes-constants';
import { TEST_TYPES } from '../../constants/test-types';

test.describe(
  'Radio Buttons',
  { tag: [`@${TEST_MODULES.BASIC_ELEMENTS}`, `@${TEST_TYPES.REGRESSION}`] },
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      const sideBarNavigator: SideBarNavigator = new SideBarNavigator(page);
      await sideBarNavigator.navigateToRadioButtons();
      await expect(page).toHaveURL(ROUTES.RADIOBUTTONS);
    });

    test('radio buttons', { tag: `@${TEST_TYPES.SMOKE}` }, async ({ page }) => {
      const radioButtonPage = new RadioButtonPage(page);

      // Check no radio buttons are selected
      await radioButtonPage.isRadioButtonSelected(radioButtonPage.chromeRadioButton, false);
      await radioButtonPage.isRadioButtonSelected(radioButtonPage.firefoxRadioButton, false);
      await radioButtonPage.isRadioButtonSelected(radioButtonPage.safariRadioButton, false);

      // Select Firefox, then safari and assert firefox is unselected
      await radioButtonPage.selectRadioButton(radioButtonPage.firefoxRadioButton);
      await radioButtonPage.isRadioButtonSelected(radioButtonPage.firefoxRadioButton);
      await radioButtonPage.selectRadioButton(radioButtonPage.safariRadioButton);
      await radioButtonPage.isRadioButtonSelected(radioButtonPage.safariRadioButton);
      await radioButtonPage.isRadioButtonSelected(radioButtonPage.firefoxRadioButton, false);

      await expect(radioButtonPage.internetExplorerRadioButton).toBeDisabled();

      for (const radioButton of [
        radioButtonPage.chromeRadioButton,
        radioButtonPage.firefoxRadioButton,
        radioButtonPage.safariRadioButton,
      ]) {
        expect(await radioButton.isEnabled()).toBeTruthy();
      }
    });

    test('mark as solved button', async ({ page }) => {
      const commonPageElements = new CommonPageElements(page);
      await commonPageElements.clickMarkAsSolved();
    });
  },
);

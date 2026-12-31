import { test, expect } from '@playwright/test';
import { TEST_MODULES } from '../../constants/test-modules';
import { SideBarNavigator } from '../../pages/sideBarNavigator';
import { CheckboxPage } from '../../pages/basicElements/checkboxes';
import { CommonPageElements } from '../../pages/commonPageElements';
import { ROUTES } from '../../constants/routes-constants';
import { TEST_TYPES } from '../../constants/test-types';

test.describe(
  'Checkboxes',
  { tag: [`@${TEST_MODULES.BASIC_ELEMENTS}`, `@${TEST_TYPES.REGRESSION}`] },
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      const sideBarNavigator: SideBarNavigator = new SideBarNavigator(page);
      await sideBarNavigator.navigateToCheckboxes();
      await expect(page).toHaveURL(ROUTES.CHECKBOXES);
    });

    test('checkboxes', { tag: `@${TEST_TYPES.SMOKE}` }, async ({ page }) => {
      const checkboxPage = new CheckboxPage(page);
      // Check all the checkboxes and assert their state
      await checkboxPage.checkCheckbox(checkboxPage.newsletterCheckbox);
      await checkboxPage.isCheckboxChecked(true, checkboxPage.newsletterCheckbox);
      await checkboxPage.checkCheckbox(checkboxPage.termsCheckbox);
      await checkboxPage.isCheckboxChecked(true, checkboxPage.termsCheckbox);
      // Verify the summary message states that the checkboxes are checked
      await checkboxPage.assertCurrentState(true, true);
      await checkboxPage.assertCurrentState(false, true);

      // Uncheck terms checkbox and assert its state
      await checkboxPage.uncheckCheckbox(checkboxPage.termsCheckbox);
      await checkboxPage.isCheckboxChecked(false, checkboxPage.termsCheckbox);
      // Verify the summary message states that the checkboxes are checked
      await checkboxPage.assertCurrentState(true, true);
      await checkboxPage.assertCurrentState(false, false);
    });

    test('mark as solved button', async ({ page }) => {
      const commonPageElements = new CommonPageElements(page);
      await commonPageElements.clickMarkAsSolved();
    });
  },
);

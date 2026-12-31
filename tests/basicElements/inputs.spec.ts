import { test, expect } from '@playwright/test';
import { TEST_MODULES } from '../../constants/test-modules';
import { SideBarNavigator } from '../../pages/sideBarNavigator';
import { InputPage } from '../../pages/basicElements/inputs';
import { CommonPageElements } from '../../pages/commonPageElements';
import { TEST_TYPES } from '../../constants/test-types';

test.describe(
  'Inputs',
  { tag: [`@${TEST_MODULES.BASIC_ELEMENTS}`, `@${TEST_TYPES.REGRESSION}`] },
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      const sideBarNavigator: SideBarNavigator = new SideBarNavigator(page);
      await sideBarNavigator.navigateToInputs();
      await expect(page).toHaveURL(`/basic/inputs`);
    });

    test('text input', { tag: `@${TEST_TYPES.SMOKE}` }, async ({ page }) => {
      const inputPage = new InputPage(page);
      await inputPage.enterField(inputPage.usernameField, 'testUser');
      await inputPage.assertUsernameMessage('testUser');
    });

    test('other inputs', async ({ page }) => {
      const inputPage = new InputPage(page);
      await inputPage.enterField(inputPage.emailField, 'testUser@example.com');
      await inputPage.enterField(inputPage.passwordField, 'testPassword');
      await inputPage.enterField(inputPage.numberField, '42');
      await inputPage.enterField(inputPage.dateField, '2023-01-01');
      await inputPage.enterField(inputPage.rangeBar, '75');
      await inputPage.assertOtherInputsMessage('testUser@example.com', '42', '2023-01-01', '75');
    });

    test('mark as solved button', async ({ page }) => {
      const commonPageElements = new CommonPageElements(page);
      await commonPageElements.clickMarkAsSolved();
    });
  },
);

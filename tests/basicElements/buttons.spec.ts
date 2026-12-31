import { test, expect } from '@playwright/test';
import { TEST_MODULES } from '../../constants/test-modules';
import { SideBarNavigator } from '../../pages/sideBarNavigator';
import { ButtonPage } from '../../pages/basicElements/buttons';
import { CommonPageElements } from '../../pages/commonPageElements';
import { ROUTES } from '../../constants/routes-constants';
import { TEST_TYPES } from '../../constants/test-types';

test.describe(
  'Buttons',
  { tag: [`@${TEST_MODULES.BASIC_ELEMENTS}`, `@${TEST_TYPES.REGRESSION}`] },
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      const sideBarNavigator: SideBarNavigator = new SideBarNavigator(page);
      await sideBarNavigator.navigateToButtons();
      await expect(page).toHaveURL(ROUTES.BUTTONS);
    });

    test('basic buttons', { tag: `@${TEST_TYPES.SMOKE}` }, async ({ page }) => {
      const buttonPage = new ButtonPage(page);
      await buttonPage.clickButton(buttonPage.clickMeButton, 'click');
      await buttonPage.clickButton(buttonPage.primaryActionButton, 'primaryClick');
      await buttonPage.clickButton(buttonPage.disabledButton, 'disabled');
    });

    test('double and right click buttons', async ({ page }) => {
      const buttonPage = new ButtonPage(page);
      await buttonPage.clickButton(buttonPage.doubleClickButton, 'doubleClick');
      await buttonPage.clickButton(buttonPage.rightClickButton, 'rightClick');
    });

    test('mark as solved button', async ({ page }) => {
      const commonPageElements = new CommonPageElements(page);
      await commonPageElements.clickMarkAsSolved();
    });
  },
);

import { test, expect } from '@playwright/test';
import { TEST_MODULES } from '../../constants/test-modules';
import { SideBarNavigator } from '../../pages/sideBarNavigator';
import { DropdownPage } from '../../pages/basicElements/dropdowns';
import { CommonPageElements } from '../../pages/commonPageElements';
import { ROUTES } from '../../constants/routes-constants';
import { TEST_TYPES } from '../../constants/test-types';

test.describe(
  'Dropdowns',
  { tag: [`@${TEST_MODULES.BASIC_ELEMENTS}`, `@${TEST_TYPES.REGRESSION}`] },
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      const sideBarNavigator: SideBarNavigator = new SideBarNavigator(page);
      await sideBarNavigator.navigateToDropdowns();
      await expect(page).toHaveURL(ROUTES.DROPDOWN);
    });

    test('dropdowns', { tag: `@${TEST_TYPES.SMOKE}` }, async ({ page }) => {
      const dropdownPage = new DropdownPage(page);

      // Select single option
      await dropdownPage.selectCountryDropdown('Germany');
      await expect(dropdownPage.countryDropdown).toHaveValue('Germany');

      // Select multiple options
      await dropdownPage.selectLanguagesDropdown(['English', 'German']);
      await expect(dropdownPage.languagesDropdown).toHaveValues(['English', 'German']);

      // Select single option
      await dropdownPage.selectShirtSizeDropdown('Large');
      await expect(dropdownPage.shirtSizeDropdown).toContainText('Large');
    });

    test('mark as solved button', async ({ page }) => {
      const commonPageElements = new CommonPageElements(page);
      await commonPageElements.clickMarkAsSolved();
    });
  },
);

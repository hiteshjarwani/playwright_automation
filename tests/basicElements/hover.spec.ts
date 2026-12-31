import { test, expect } from '@playwright/test';
import { TEST_MODULES } from '../../constants/test-modules';
import { SideBarNavigator } from '../../pages/sideBarNavigator';
import { HoverPage } from '../../pages/basicElements/hover';
import { CommonPageElements } from '../../pages/commonPageElements';
import { ROUTES } from '../../constants/routes-constants';
import { TEST_TYPES } from '../../constants/test-types';

test.describe(
  'Hover',
  { tag: [`@${TEST_MODULES.BASIC_ELEMENTS}`, `@${TEST_TYPES.REGRESSION}`] },
  () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      const sideBarNavigator: SideBarNavigator = new SideBarNavigator(page);
      await sideBarNavigator.navigateToHover();
      await expect(page).toHaveURL(ROUTES.HOVER);
    });

    test('Hover', { tag: `@${TEST_TYPES.SMOKE}` }, async ({ page }) => {
      const hoverPage = new HoverPage(page);

      // Hover over the box
      await hoverPage.hoverOverBox();
      await expect(hoverPage.hoverBoxState).toHaveText('Hover state: active');

      // Hover over the menu and select an option
      await hoverPage.hoverOverMenuAndSelectOption('Option 2');
      await expect(hoverPage.selectedHoverMenuOption).toHaveText('Menu choice: Option 2');

      // Hover over and verify the tooltip
      await hoverPage.hoverOverTooltip();
      await expect(hoverPage.tooltip).toHaveText('Free shipping on orders over 200 PLN');
      await expect(hoverPage.hoverTooltip).toHaveAccessibleDescription(
        'Free shipping on orders over 200 PLN',
      );
    });

    test('mark as solved button', async ({ page }) => {
      const commonPageElements = new CommonPageElements(page);
      await commonPageElements.clickMarkAsSolved();
    });
  },
);

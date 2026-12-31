import { Page, Locator } from '@playwright/test';

export class HoverPage {
  readonly page: Page;

  readonly hoverBox: Locator;
  readonly hoverMenu: Locator;
  readonly hoverTooltip: Locator;
  readonly selectedHoverMenuOption: Locator;
  readonly hoverBoxState: Locator;
  readonly tooltip: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hoverBox = page.getByText('Hover over me');
    this.hoverMenu = page.getByText('Move mouse here');
    this.hoverTooltip = page.getByText('Shipping info');
    this.selectedHoverMenuOption = page.getByTestId('hover-menu-result');
    this.hoverBoxState = page.locator('.result').filter({ hasText: 'Hover state:' });
    this.tooltip = page.getByRole('tooltip');
  }

  async hoverOverBox() {
    await this.hoverBox.hover();
  }

  async hoverOverMenuAndSelectOption(option: string) {
    await this.hoverMenu.hover();
    await this.page.getByRole('button', { name: `${option}` }).click();
  }

  async hoverOverTooltip() {
    await this.hoverTooltip.hover();
  }
}

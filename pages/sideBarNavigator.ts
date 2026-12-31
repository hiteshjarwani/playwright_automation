import { Page, Locator } from '@playwright/test';

export class SideBarNavigator {
  readonly page: Page;

  // SideBar options
  readonly home: Locator;
  readonly Guides: Locator;
  // Basic Elements
  readonly buttons: Locator;
  readonly inputs: Locator;
  readonly checkboxes: Locator;
  readonly radioButtons: Locator;
  readonly dropdown: Locator;
  readonly hover: Locator;
  // Locators Elements
  readonly accessibilityTree: Locator;
  readonly locatorChallenges: Locator;
  readonly locatorLogic: Locator;

  constructor(page: Page) {
    this.page = page;
    this.home = page.getByText('Home', { exact: true }).first();
    this.Guides = page.getByText('Guides', { exact: true }).first();
    // Basic Elements
    this.buttons = page.getByText('Buttons', { exact: true }).first();
    this.inputs = page.getByText('Inputs', { exact: true }).first();
    this.checkboxes = page.getByText('Checkboxes', { exact: true }).first();
    this.radioButtons = page.getByText('Radio Buttons', { exact: true }).first();
    this.dropdown = page.getByText('Dropdown', { exact: true }).first();
    this.hover = page.getByText('Hover', { exact: true }).first();
    // Locators Elements
    this.accessibilityTree = page.getByText('Accessibility Tree', { exact: true }).first();
    this.locatorChallenges = page.getByText('Locator Challenges', { exact: true }).first();
    this.locatorLogic = page.getByText('Locator Logic', { exact: true }).first();
  }

  // Navigation methods
  async navigateToHome() {
    await this.home.click();
  }
  async navigateToGuides() {
    await this.Guides.click();
  }
  // Navigation to Basic Elements
  async navigateToButtons() {
    await this.buttons.click();
  }
  async navigateToInputs() {
    await this.inputs.click();
  }
  async navigateToCheckboxes() {
    await this.checkboxes.click();
  }
  async navigateToRadioButtons() {
    await this.radioButtons.click();
  }
  async navigateToDropdowns() {
    await this.dropdown.click();
  }
  async navigateToHover() {
    await this.hover.click();
  }
  async navigateToAccessibilityTree() {
    await this.accessibilityTree.click();
  }
  async navigateToLocatorChallenges() {
    await this.locatorChallenges.click();
  }
  async navigateToLocatorLogic() {
    await this.locatorLogic.click();
  }
}

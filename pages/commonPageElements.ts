import { Page, Locator } from '@playwright/test';
import { commonConstants } from '../constants/common-constants';

export class CommonPageElements {
  readonly page: Page;

  readonly markAsSolved: Locator;
  readonly solved: Locator;

  constructor(page: Page) {
    this.page = page;
    this.markAsSolved = page
      .getByRole('button', { name: commonConstants.MARK_AS_SOLVED_BUTTON })
      .first();
    this.solved = page.getByRole('button', { name: commonConstants.SOLVED }).first();
  }

  async clickMarkAsSolved() {
    await this.markAsSolved.click();
  }

  async clickSolvedButton() {
    await this.solved.click();
  }
}

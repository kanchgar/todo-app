import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly addButton: Locator;
  readonly formError: Locator;
  readonly taskList: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.titleInput = page.getByTestId('task-title-input');
    this.descriptionInput = page.getByTestId('task-description-input');
    this.addButton = page.getByTestId('add-task-button');
    this.formError = page.getByTestId('form-error');
    this.taskList = page.getByTestId('task-list');
    this.emptyState = page.getByTestId('empty-state');
  }

  async goto() {
    await this.page.goto('/');
  }

  async addTask(title: string, description?: string) {
    await this.titleInput.fill(title);
    if (description) {
      await this.descriptionInput.fill(description);
    }
    await this.addButton.click();
  }

  taskItemByTitle(title: string): Locator {
    return this.taskList.locator('li').filter({ hasText: title });
  }

  async toggleTaskByTitle(title: string) {
    const item = this.taskItemByTitle(title);
    await item.locator('input[type="checkbox"]').click();
  }

  async deleteTaskByTitle(title: string) {
    const item = this.taskItemByTitle(title);
    await item.getByRole('button', { name: 'Delete' }).click();
  }

  async expectTaskCompleted(title: string, completed: boolean) {
    const checkbox = this.taskItemByTitle(title).locator('input[type="checkbox"]');
    if (completed) {
      await expect(checkbox).toBeChecked();
    } else {
      await expect(checkbox).not.toBeChecked();
    }
  }

  async expectTaskCount(count: number) {
    if (count === 0) {
      await expect(this.emptyState).toBeVisible();
    } else {
      await expect(this.taskList.locator('li')).toHaveCount(count);
    }
  }
}

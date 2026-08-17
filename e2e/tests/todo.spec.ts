import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

// Tests hit a real Postgres-backed app, so each test uses a unique title
// to avoid colliding with data left over from other runs, and cleans up
// after itself.
function uniqueTitle(label: string) {
  return `${label}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

test.describe('Todo app', () => {
  test('adding a task shows it in the list', async ({ page }) => {
    const todo = new TodoPage(page);
    const title = uniqueTitle('AddTask');

    await test.step('Open the app', async () => {
      await todo.goto();
    });

    await test.step('Add a task', async () => {
      await todo.addTask(title, 'A task created by a Playwright test');
    });

    await test.step('Verify it appears in the list', async () => {
      await expect(todo.taskItemByTitle(title)).toBeVisible();
    });

    await todo.deleteTaskByTitle(title); // cleanup
  });

  test('submitting without a title shows a validation error', async ({ page }) => {
    const todo = new TodoPage(page);
    await todo.goto();

    await todo.addButton.click();

    await expect(todo.formError).toBeVisible();
    await expect(todo.formError).toHaveText('Title is required');
  });

  test('checking a task marks it complete', async ({ page }) => {
    const todo = new TodoPage(page);
    const title = uniqueTitle('CompleteTask');

    await todo.goto();
    await todo.addTask(title);
    await todo.toggleTaskByTitle(title);

    await todo.expectTaskCompleted(title, true);

    await todo.deleteTaskByTitle(title); // cleanup
  });

  test('deleting a task removes it from the list', async ({ page }) => {
    const todo = new TodoPage(page);
    const title = uniqueTitle('DeleteTask');

    await todo.goto();
    await todo.addTask(title);
    await expect(todo.taskItemByTitle(title)).toBeVisible();

    await todo.deleteTaskByTitle(title);

    await expect(todo.taskItemByTitle(title)).toHaveCount(0);
  });

  test('task description is displayed alongside the title', async ({ page }) => {
    const todo = new TodoPage(page);
    const title = uniqueTitle('DescriptionTask');
    const description = 'Some helpful detail about this task';

    await todo.goto();
    await todo.addTask(title, description);

    const item = todo.taskItemByTitle(title);
    await expect(item).toContainText(description);

    await todo.deleteTaskByTitle(title); // cleanup
  });
});

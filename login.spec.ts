import { test, expect } from '@playwright/test';

test('User can login successfully with valid credentials', async ({ page }) => {
  // 1. Navigate to the login page
  await page.goto('https://example.com/login');

  // 2. Fill in the username and password
  // It is best practice to use getByLabel or getByPlaceholder
  await page.getByPlaceholder('Username').fill('test_user');
  await page.getByPlaceholder('Password').fill('password123');

  // 3. Click the Login button
  await page.getByRole('button', { name: /log in/i }).click();

  // 4. Assert the result
  // Verify the URL changed or a specific element is visible
  await expect(page).toHaveURL('https://example.com/dashboard');
  await expect(page.getByText('Welcome, test_user!')).toBeVisible();
});
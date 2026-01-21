import { test, expect } from '@playwright/test';

test('Navigate to OrangeHRM login page', async ({ page }) => {
	await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
	await page.getByPlaceholder('Username').fill('Admin');
	await page.getByPlaceholder('Password').fill('admin123');
	await page.getByRole('button', { name: 'Login' }).click();
	// ...next steps will be added
});

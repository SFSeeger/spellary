import { test, expect } from '@playwright/test';

test('homepage has the title Spellary', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle(/Spellary/);
});

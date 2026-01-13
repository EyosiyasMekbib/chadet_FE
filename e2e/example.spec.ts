import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/CHADET/);
});

test('get started link', async ({ page }) => {
    await page.goto('/');

    // Click the Donate link.
    // Note: Finding by accessible name "Donate Now" inside a link or button
    await expect(page.getByRole('button', { name: 'Donate Now' }).first()).toBeVisible();
});

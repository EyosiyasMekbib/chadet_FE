import { test, expect } from '@playwright/test';

test.describe('Comprehensive Frontend Verification', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('Homepage Content & Design', async ({ page }) => {
        // 1. Hero Section
        const heroHeading = page.getByRole('heading', { name: /Empowering/i, level: 1 });
        await expect(heroHeading).toBeVisible();
        await expect(heroHeading).toContainText('Empowering the Future');

        // Design Audit Compliance: Check for rounded corners on hero container
        // We look for the rounded-[3rem] class or computed style
        const heroContainer = page.locator('section').filter({ hasText: 'EST. 1995 • ETHIOPIA' }).first().locator('div').first();
        await expect(heroContainer).toHaveClass(/rounded-\[3rem\]/);

        // 2. Navigation
        await expect(page.getByRole('link', { name: 'Who We Are' })).toBeVisible();

        // 3. CTA Buttons
        // Expect at least one visible Donate Now button
        const donateButtons = page.getByRole('button', { name: /Donate Now/i });
        await expect(donateButtons.first()).toBeVisible();

        // 4. Sections Presence
        await expect(page.getByText('Our Reach')).toBeVisible(); // Stats section
        await expect(page.getByText('Our Mission')).toBeVisible(); // Mission section

        // 5. No Placeholders
        // Design Audit Debt: Ensure no explicit "Placeholder" text is visible to user
        const placeholderText = page.getByText('Placeholder', { exact: true });
        await expect(placeholderText).not.toBeVisible();

        // Check specific debt item: Empty button
        // The audit mentioned an empty button. We ensure all buttons have text.
        const allButtons = await page.getByRole('button').all();
        for (const button of allButtons) {
            const text = await button.innerText();
            expect(text.trim().length).toBeGreaterThan(0);
        }
    });

    test('Navigation to Programs', async ({ page }) => {
        // Assuming there is a link to programs in the header or via direct navigation.
        // If not in header yet (based on read files), we test direct access which validates the page exists.
        await page.goto('/programs');
        await expect(page).toHaveURL(/.*programs/);

        // Verify at least one program card is visible (Mocking backend might be needed if not running, 
        // but the Success Summary says it works with Strapi. We assumes Strapi is UP or Next.js handles it gracefully)
        // If empty state, we at least expect the page shell.
        const pageHeader = page.getByRole('heading', { level: 1 });
        await expect(pageHeader).toBeVisible();
    });

    test('Check for Broken Links on Homepage', async ({ page }) => {
        const links = await page.getByRole('link').all();

        for (const link of links) {
            const href = await link.getAttribute('href');
            if (href && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('#')) {
                // Just verify internal links are well-formed for now to avoid external spidering issues
                // or actually navigation check if internal
                if (href.startsWith('/')) {
                    const response = await page.request.get(href);
                    expect(response.status(), `Link ${href} should return 200`).toBe(200);
                }
            }
        }
    });
});

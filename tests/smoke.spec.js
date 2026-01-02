// tests/smoke.spec.js
const { test, expect } = require('@playwright/test');
const TestHelpers = require('../helpers/testHelpers');

test.describe('Smoke Tests', () => {
    let helpers;

    test.beforeEach(async ({ page }) => {
        helpers = new TestHelpers(page);
        await helpers.navigateToHomepage();
    });

    test('ST-01: Verify header links are visible', async () => {
        const header = helpers.getHeaderContainer();

        await expect(header.locator('a', { hasText: 'About' })).toBeVisible();
        await expect(header.locator('a', { hasText: 'Methodology' })).toBeVisible();
        await expect(header.locator('a', { hasText: 'API' })).toBeVisible();
    });

    test('ST-02: About page is accessible', async () => {
        await helpers.clickHeaderLink('About');
        await expect(helpers.getAboutModalTitle()).toBeVisible();
    });

    test('ST-03: Methodology page is accessible', async () => {
        await helpers.clickHeaderLink('Methodology');
        await expect(helpers.getMethodologyModalTitle()).toBeVisible();
    });

    test('ST-04: API page is accessible', async () => {
        await helpers.clickHeaderLink('API');
        await expect(helpers.getApiModalTitle()).toBeVisible();
    });

    test('ST-05: Verify footer is present on homepage', async () => {
        await expect(helpers.getFooter()).toBeVisible();
    });
});
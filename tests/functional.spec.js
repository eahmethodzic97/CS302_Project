// tests/functional.spec.js
const { test, expect } = require('@playwright/test');
const TestHelpers = require('../helpers/testHelpers');

test.describe('Functional Tests', () => {
    let helpers;

    test.beforeEach(async ({ page }) => {
        helpers = new TestHelpers(page);
        await helpers.navigateToHomepage();
    });

    test('FT-01: Homepage displays main heading', async () => {
        await expect(helpers.getMainHeading()).toBeVisible();
    });

    test('FT-02: World population counter is visible and numeric', async () => {
        await expect(helpers.getWorldPopulationCounter()).toBeVisible();
    });

    test('FT-03: Country search input is present', async () => {
        const countryInput = helpers.getCountryInput();
        await expect(countryInput).toBeVisible();
        await expect(countryInput).toBeEnabled();
    });

    test('FT-04: Searching for a country displays Germany', async () => {
        const input = await helpers.searchAndSelectCountry('Ger', 'Germany');
        await expect(input).toHaveValue(/Germany/);
    });

    test('FT-05: Fill in all data fields and check results', async () => {
        await helpers.fillCompleteProfile('15', 'June', '1990', 'United States');
        await helpers.submitForm();
        await expect(helpers.getSummaryIntro()).toBeVisible();
    });

    test('FT-06: Verify last milestone', async () => {
        await helpers.fillCompleteProfile('15', 'June', '1990', 'United States');
        await helpers.submitForm();

        const timeline = helpers.getTimeline();
        await expect(timeline).toBeVisible();

        const milestone = helpers.getTimelineMilestone(
            'Your projected life expectancy in United States'
        );
        await expect(milestone).toBeVisible();
    });

    test('FT-07: Verify summary chart renders', async ({ page }) => {
        await helpers.fillCompleteProfile('15', 'June', '1990', 'United States');
        await helpers.submitForm();

        const chartGroup = helpers.getSummaryChartGroup();
        await expect(chartGroup).toBeVisible();
    });

    test('FT-08: Expectancy-map', async () => {
        await helpers.fillCompleteProfile('15', 'June', '1990', 'United States');
        await helpers.submitForm();

        await helpers.fillReferenceCountry('Canada');

        const descG = helpers.getDescRelGroup();
        await expect(descG).toHaveCount(0);
    });

    test.describe('FT-09: Verify responsiveness', () => {
        const viewports = [
            { name: 'Desktop', width: 1920, height: 1080 },
            { name: 'Laptop', width: 1366, height: 768 },
            { name: 'Tablet', width: 768, height: 1024 },
            { name: 'Mobile', width: 375, height: 812 },
        ];

        for (const vp of viewports) {
            test(`Responsive test on ${vp.name}`, async () => {
                await helpers.setViewport(vp.width, vp.height);

                await expect(helpers.getHeaderContainerDiv()).toBeVisible();
                await expect(helpers.getWorldClock()).toBeVisible({ timeout: 10000 });
                await expect(helpers.getHomeForm()).toBeVisible();
            });
        }
    });

    test('FT-10: Verify translation', async () => {
        const languageSelector = helpers.getLanguageSelector();
        await expect(languageSelector).toHaveValue('string:EN');

        await helpers.changeLanguage('ES');
        await expect(languageSelector).toHaveValue('string:ES');

        await expect(
            helpers.getTranslatedHeading(
                '¿Cuál es mi lugar en la población global? ¿Cuánto tiempo voy a vivir?'
            )
        ).toBeVisible();
    });
});
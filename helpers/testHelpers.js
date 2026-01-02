const selectors = require('../selectors/selectors');

class TestHelpers {
    constructor(page) {
        this.page = page;
    }

    // Navigation
    async navigateToHomepage() {
        await this.page.goto('https://population.io');
    }

    // Form filling functions
    async fillDateOfBirth(day, month, year) {
        const dayInput = this.page.locator(selectors.homepage.dayInput);
        const monthInput = this.page.locator(selectors.homepage.monthInput);
        const yearInput = this.page.locator(selectors.homepage.yearInput);

        await dayInput.fill(day);
        await this.page.keyboard.press('Enter');

        await monthInput.fill(month);
        await this.page.keyboard.press('Enter');

        await yearInput.fill(year);
        await this.page.keyboard.press('Enter');
    }

    async fillCountry(country) {
        const countryInput = this.page.locator(selectors.homepage.countryInput);
        await countryInput.fill(country);
        await this.page.keyboard.press('Enter');
    }

    async fillCompleteProfile(day, month, year, country) {
        await this.fillDateOfBirth(day, month, year);
        await this.fillCountry(country);
    }

    async submitForm() {
        const goButton = this.page.locator(selectors.homepage.goButton);
        await goButton.click();
    }

    // Typeahead/Dropdown functions
    async searchAndSelectCountry(searchTerm, countryTitle) {
        const input = this.page.locator(selectors.homepage.countryInput);
        await input.type(searchTerm, { delay: 100 });

        const dropdown = this.page.locator(selectors.typeahead.dropdown);
        await dropdown.waitFor({ state: 'visible' });

        const countryOption = dropdown.locator(`a[title="${countryTitle}"]`);
        await countryOption.click();

        return input;
    }

    // Language functions
    async changeLanguage(languageCode) {
        const languageSelector = this.page.locator(selectors.homepage.languageSelector);
        await languageSelector.selectOption(`string:${languageCode}`);
        await languageSelector.dispatchEvent('change');
        await languageSelector.dispatchEvent('input');
    }

    // Navigation link functions
    async clickHeaderLink(linkName) {
        const header = this.page.locator(selectors.header.container);
        const link = header.locator(`a:has-text("${linkName}")`);
        await link.waitFor({ state: 'visible' });
        await link.click();
    }

    // Viewport functions
    async setViewport(width, height) {
        await this.page.setViewportSize({ width, height });
    }

    // Results page functions
    async fillReferenceCountry(country) {
        const countryInput = this.page.locator(selectors.results.referenceCountryInput);
        await countryInput.fill(country);
        await this.page.keyboard.press('Enter');
    }

    // Get locators (for assertions)
    getHeaderContainer() {
        return this.page.locator(selectors.header.container);
    }

    getHeaderContainerDiv() {
        return this.page.locator(selectors.header.containerDiv);
    }

    getMainHeading() {
        return this.page.getByRole('heading', {
            name: "What's my place in the world population? How long will I live?"
        });
    }

    getWorldPopulationCounter() {
        return this.page.locator(selectors.homepage.worldPopulationCounter);
    }

    getCountryInput() {
        return this.page.locator(selectors.homepage.countryInput);
    }

    getSummaryIntro() {
        return this.page.locator(selectors.results.summaryIntro);
    }

    getTimeline() {
        return this.page.locator(selectors.results.timeline);
    }

    getTimelineMilestone(text) {
        const timeline = this.getTimeline();
        return timeline.locator('li', { hasText: text });
    }

    getSummaryChartGroup() {
        return this.page.locator(selectors.results.summaryChartGroup);
    }

    getDescRelGroup() {
        return this.page.locator(selectors.results.descRelGroup);
    }

    getWorldClock() {
        return this.page.locator(selectors.worldClock.component);
    }

    getHomeForm() {
        return this.page.locator(selectors.homepage.homeForm);
    }

    getFooter() {
        return this.page.locator(selectors.footer.container);
    }

    getAboutModalTitle() {
        return this.page.locator(selectors.modals.aboutTitle);
    }

    getMethodologyModalTitle() {
        return this.page.locator(selectors.modals.methodologyTitle);
    }

    getApiModalTitle() {
        return this.page.locator(selectors.modals.apiTitle);
    }

    getLanguageSelector() {
        return this.page.locator(selectors.homepage.languageSelector);
    }

    getTranslatedHeading(text) {
        return this.page.locator('h1.ng-binding', { hasText: text });
    }
}

module.exports = TestHelpers;
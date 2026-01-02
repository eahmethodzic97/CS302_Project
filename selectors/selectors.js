module.exports = {
    homepage: {
        mainHeading: 'heading[name="What\'s my place in the world population? How long will I live?"]',
        worldPopulationCounter: 'svg g.counter',
        countryInput: 'input[ng-model="profile.country"]',
        dayInput: 'input[name="day"], input#day',
        monthInput: 'input[name="month"], input#month',
        yearInput: 'input[name="year"], input#year',
        goButton: 'a[ng-click="goGoGadget()"]',
        homeForm: 'div[ng-controller="HomeCtrl"] form[name="goForm"]',
        languageSelector: 'select[ng-model="defaultLanguage"]'
    },

    header: {
        container: 'header',
        containerDiv: 'header > div.container',
        aboutLink: 'a:has-text("About")',
        methodologyLink: 'a:has-text("Methodology")',
        apiLink: 'a:has-text("API")'
    },

    footer: {
        container: 'footer'
    },

    results: {
        summaryIntro: 'h3[translate="SUMMARY_INTRO"]',
        timeline: 'div.timeline',
        summaryChartGroup: 'g.summary-chart',
        referenceCountryInput: 'input[ng-model="referenceCountry"]',
        descRelGroup: 'g.desc.desc-rel'
    },

    modals: {
        aboutTitle: 'h3.modal-title:has-text("About")',
        methodologyTitle: 'h3.modal-title:has-text("Methodology")',
        apiTitle: 'h1:has-text("Do you want")'
    },

    typeahead: {
        dropdown: 'ul[uib-typeahead-popup][aria-hidden="false"]',
        germanyOption: 'a[title="Germany"]'
    },

    worldClock: {
        component: 'world-clock'
    }
};
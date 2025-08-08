const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "cypress-mochawesome-reporter",
  e2e: {
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return require("./cypress/plugins/index.js")(on, config);
    },
    baseUrl: "https://www.saucedemo.com/",
    defaultCommandTimeout: 10000,
    viewportWidth: 1920,
    viewportHeight: 1080,
    fixturesFolder: "cypress/fixtures",
    specPattern: ["cypress/features/*.feature"],
    supportFile: "cypress/support/e2e.js",
    pageLoadTimeout: 30000,
    excludeSpecPattern: "*.js",
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/reports/html/screenshots",
    retries: {
      runMode: 1,
      openMode: 0,
    },
    env: {},
  },
});

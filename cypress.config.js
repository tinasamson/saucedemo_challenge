const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      return require("./cypress/plugins/index.js")(on, config);
    },
    baseUrl: "https://www.saucedemo.com/",
    defaultCommandTimeout: 10000,
    viewportWidth: 1920,
    viewportHeight: 1080,
    fixturesFolder: "fixtures",
    specPattern: ["cypress/features/*.feature"],
    supportFile: "cypress/support/e2e.js",
    pageLoadTimeout: 30000,
    excludeSpecPattern: "*.js",
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/screenshots",
    retries: {
      runMode: 1,
      openMode: 0,
    },
    reporter: "cypress-multi-reporters",
    reporterOptions: {
      configFile: "reporter-config.json",
    },
    env: {
      accounts: {
        standard_user: {
          user: "standard_user",
          password: "secret_sauce",
        },
      },
      routes: {
        product_page: "/inventory.html",
      },
      error_message: {
        wrong_credentials:
          "Epic sadface: Username and password do not match any user in this service",
      },
    },
  },
});

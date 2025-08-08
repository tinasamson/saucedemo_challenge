const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      return require("./cypress/plugins/index.js")(on, config);
    },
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
      runMode: 0,
      openMode: 0,
    },
    reporter: "cypress-multi-reporters",
    reporterOptions: {
      configFile: "reporter-config.json",
    },
    env: {
      baseUrl: "https://www.saucedemo.com/",
      accounts: {
        standard_user: {
          user: "standard_user",
          password: "secret_sauce",
        },
        problem_user: {
          user: "problem_user",
          password: "secret_sauce",
        },
      },
      api: "https://www.mercadolibre.com.ar/menu/departments",
      error_message: {
        wrong_credentials:
          "Epic sadface: Username and password do not match any user in this service",
      },
      routes: {
        product_page: "/inventory.html",
        shopping_cart: "/cart.html",
      },
    },
  },
});

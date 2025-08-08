import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("the user visits saucedemo webpage", () => {
  const baseUrl = Cypress.env("baseUrl");
  cy.visit(`${baseUrl}`);
});

When("the user logs in with {string} and {string}", (user, password) => {
  const account = Cypress.env("accounts");
  const user_name = account[`${user}`].user;
  let account_password = password;
  if (password === "valid_password") {
    account_password = account[`${user}`].password;
  }
  cy.get('[data-test="username"]').type(user_name);
  cy.get('[data-test="password"]').type(account_password);
  cy.get('[data-test="login-button"]').click();
});

Then("the user can not login", () => {
  cy.get('[data-test="login-container"]').should("be.visible").and("exist");
});

And("an error {string} appears", (message) => {
  const error_msj = Cypress.env("error_message");
  cy.get('[data-test="error"]').should("exist").and("be.visible");
  cy.get('.error [data-test="error"]')
    .invoke("text")
    .should("be.eq", error_msj[`${message}`]);
});

Then("the user can see the {string}", (product_page) => {
  const route = Cypress.env("routes");
  cy.location("pathname").should("eq", route[`${product_page}`]);
});

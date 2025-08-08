import { When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("API call request is made", () => {
  const api = Cypress.env("api");
  cy.request({
    url: api,
    method: "GET",
  }).as("getApiCall");
});

Then("the response body should contain {string}", (key) => {
  cy.get("@getApiCall").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property(`${key}`);
  });
});

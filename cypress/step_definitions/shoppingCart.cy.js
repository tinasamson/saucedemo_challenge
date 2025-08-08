import { When, Then, And } from "cypress-cucumber-preprocessor/steps";

When("the user adds {int} product to shopping cart", (numProd) => {
  cy.get('[data-test="inventory-item"]').as("allProducts");
  cy.get("@allProducts").its("length").should("be.gte", 1);
  // TODO: modify test to apply for X products
  if (numProd === 1) {
    cy.get("@allProducts").then((allProducts) => {
      const numProducts = allProducts.length;
      cy.randomNum(numProducts).then((randomNum) => {
        // Save product information (name, description and price)
        // To make the test give error we can select only third, fourth and sixth product
        // Instead of randomNum in eq() use the third product (index 2)
        cy.wrap(allProducts)
          .find('[data-test="inventory-item-name"]')
          .eq(2)
          .invoke("text")
          .as("productName", { type: "static" });
        cy.wrap(allProducts)
          .find('[data-test="inventory-item-desc"]')
          .eq(2)
          .invoke("text")
          .as("productDescription", { type: "static" });
        cy.wrap(allProducts)
          .find('[data-test="inventory-item-price"]')
          .eq(2)
          .invoke("text")
          .as("productPrice", { type: "static" });

        // Add product to cart
        cy.wrap(allProducts).find("button.btn_inventory").eq(2).click();
      });
    });
  }
});

And("the user goes to the {string}", (shopping_cart) => {
  const route = Cypress.env("routes");
  cy.get('[data-test="shopping-cart-link"]').should("exist").and("be.visible");
  cy.get('[data-test="shopping-cart-link"]').click();
  cy.location("pathname").should("eq", route[`${shopping_cart}`]);
});

Then("{int} products is added to the shopping cart", (numProd) => {
  const index = numProd - 1;
  cy.get('[data-test="inventory-item"]').as("cartProductItems");
  // Save cart product information (name, description and price)
  cy.get("@cartProductItems").then((cartItems) => {
    cy.wrap(cartItems)
      .find('[data-test="inventory-item-name"]')
      .eq(index)
      .invoke("text")
      .as("cartProductName", { type: "static" });
    cy.wrap(cartItems)
      .find('[data-test="inventory-item-desc"]')
      .eq(index)
      .invoke("text")
      .as("cartProductDescription", { type: "static" });
    cy.wrap(cartItems)
      .find('[data-test="inventory-item-price"]')
      .eq(index)
      .invoke("text")
      .as("cartProductPrice", { type: "static" });
  });

  // Validate Product information equal to cart product information
  cy.get("@cartProductName").then((cartProductName) => {
    cy.get("@productName").then((productName) => {
      expect(cartProductName).to.eq(productName);
    });
  });

  cy.get("@cartProductDescription").then((cartProductDescription) => {
    cy.get("@productDescription").then((productDescription) => {
      expect(cartProductDescription).to.eq(productDescription);
    });
  });

  cy.get("@cartProductPrice").then((cartProductPrice) => {
    cy.get("@productPrice").then((productPrice) => {
      expect(cartProductPrice).to.eq(productPrice);
    });
  });
});

And("the user clicks on the {string} button", (buttonName) => {
  cy.get('[data-test="continue-shopping"]').should("exist").and("be.visible");
  cy.get('[data-test="continue-shopping"]')
    .invoke("text")
    .should("be.equal", buttonName);
  cy.get('[data-test="continue-shopping"]').click();
});

Then("the user is redirected to the {string}", (product_page) => {
  const route = Cypress.env("routes");
  cy.location("pathname").should("eq", route[`${product_page}`]);
});

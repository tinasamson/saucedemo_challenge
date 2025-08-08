Feature: Shopping Cart
  The user wants to be able to shop products in the saucedemo website
  Scenario Outline: User Adds <number> product to the shopping cart
    Given the user visits saucedemo webpage
    And the user logs in with "<user>" and "<password>"
    When the user adds <number> product to shopping cart
    And the user goes to the "<shopping cart>"
    Then <number> products is added to the shopping cart
    Examples:
    |     user    | password         | number |shopping cart|
    |problem_user |  valid_password  |    1   |shopping_cart|
    #|standard_user| valid_password   |    1   |shopping_cart|

  Scenario Outline: User can continue shopping from the shopping cart with empty cart
    Given the user visits saucedemo webpage
    And the user logs in with "<user>" and "<password>"
    When the user goes to the "<shopping cart>"
    And the user clicks on the "Continue Shopping" button
    Then the user is redirected to the "<product page>"
    Examples:
    |     user    | password         | number |shopping cart|product page|
    |standard_user| valid_password   |    1   |shopping_cart|product_page|
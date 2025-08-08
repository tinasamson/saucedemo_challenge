Feature: Login page
  The user wants to be able to login to the saucedemo website
  Scenario Outline: User logs in with <invalid credentials>
    Given the user visits saucedemo webpage
    When the user logs in with "<user>" and "<password>"
    Then the user can not login
    And an error "<message>" appears
    Examples:
    |     user    | password   |    message      | invalid credentials|
    |standard_user| 1234567    |wrong_credentials| wrong password     |

  Scenario Outline: User logs in with valid credentials
    Given the user visits saucedemo webpage
    When the user logs in with "<user>" and "<password>"
    Then the user can see the "<product list page>"
    Examples:
    |     user    | password         | product list page |
    |standard_user| valid_password   |   product_page    |
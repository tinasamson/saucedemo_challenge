Feature: API mercadolibre
  The mercadolibre API should contain departments data in its response
  Scenario: Get method for departments API call
    Given API call request is made
    Then the response body should contain "departments"

@productDetail
Feature: Product Detail Page

  Background:
    Given the user visit the home page of local "fr"

  @smoke
  Scenario: User can view product details
    When the user navigates to men category
    And the user clicks on the first product
    Then the product detail page should be displayed
    And product title should be visible
    And product price should be visible
    And product images should be visible
    And product description should be visible

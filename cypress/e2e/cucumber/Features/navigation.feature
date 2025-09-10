@navigation
Feature: Categories Navigation

  Background:
    Given the user visit the home page of local "fr"

  @smoke
  Scenario: User can navigate to different categories
    When the user navigates to men category
    Then the men products page should be displayed
    And the breadcrumb should be visible

  @smoke  
  Scenario: User can navigate to women category
    When the user navigates to women category
    Then the women products page should be displayed
    And the breadcrumb should be visible

  @regression
  Scenario: User can navigate to kids category
    When the user navigates to kids category
    Then the kids products page should be displayed

  @regression
  Scenario: User can navigate to sale category
    When the user navigates to sale category
    Then the sale products page should be displayed
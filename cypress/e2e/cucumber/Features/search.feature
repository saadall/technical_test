@search
Feature: Search products

  @smoke
  Scenario Outline: User can search a keyword
    Given the user visit the home page of local '<local>'
    When the user search for keayword '<keyword>'
    Then the search results are displayed
    And the search message is displayed for keyword '<keyword>'

    Examples:
      | local | keyword |
      | fr    | t-shirt |

    @regression
  Scenario: User can search with no results
    Given the user visit the home page of local 'fr'
    When the user search for keyword "xyzabc123nonexistent"
    Then no search results recommendations are displayed

  @regression
  Scenario: User can reset search
    Given the user visit the home page of local 'fr'
    When the user search for keyword "polo"
    And the user reset the search
    Then the search input should be empty

  @regression
  Scenario: User can close search
    Given the user visit the home page of local 'fr'
    When the user search for keyword "shirt"
    And the user close the search
    Then the search popup should be closed
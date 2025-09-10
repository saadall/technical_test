Feature: home page
  
  @smoke
  Scenario Outline: User access Home page 
    When the user visit the home page of local '<local>'
    Then the page title should contain 'Lacoste'
    
    Examples:
      | local |
      | fr    |
      | us    |
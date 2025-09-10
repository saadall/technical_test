/// <reference types="cypress" />
import { When, Then, Given, DataTable } from '@badeball/cypress-cucumber-preprocessor';
import searchModule from '../Pages/Components/SearchModule'

/*  GIVEN  */


Given("the user search for keayword {string}", (keyword:string) => {
    searchModule.search(keyword);
});


/*  WHEN  */
When("the user reset the search", () => {
  searchModule.reset();
});

When("the user close the search", () => {
  searchModule.close();
});

/*  THEN  */

Then("the search results are displayed", () => {
    searchModule.searchResultsDisplayed();
  });
  Then("the search message is displayed for keyword {string}", (keyword:string) => {
    searchModule.searchMessgeContains(keyword);
  });

Then("no search results recommandations are displayed", () => {
    searchModule.noResultsModuleDisplayed();
  });

Then("the search input should be empty", () => {
    cy.get('#search-input').should('have.value', '');
});

Then("the search popup should be closed", () => {
    cy.get('#popin-search').should('not.be.visible');
});
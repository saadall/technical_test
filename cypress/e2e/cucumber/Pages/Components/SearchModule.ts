
class SearchModule {
  private searchInput = '#search-input';
  private resetButton = '.js-search-reset';
  private closeButton = '.js-search-close';
  private searchResult = '.js-search-result';
  private searchResultProducts = '.js-search-product-tile';
  private noResultSearchSuggestion = '.js-no-result-search-suggestion';
  private noResultRecommendationse = '.js-no-result-recommendationse';
  private searchMessage = '.js-search-message';

search(keyword:string){
  cy.get(this.searchInput)
  .should('be.visible')
  .click();
  // wait 2s for the search input toe be stable
  cy.wait(2000);
  //cy.get('#popin-search').should('be.visible');
  

  //cy.get(this.searchInput).type(keyword + '{enter}');
  cy.get('.js-before-search-suggestions').should('be.visible');
  cy.get('.js-before-search-top-searches').should('be.visible');
  cy.get(this.searchInput).clear();

  cy.get(this.searchInput).type(keyword + '{enter}');
}

reset(){
  cy.get(this.resetButton)
  .should('be.visible')
  .click();
}

close(){
  cy.get(this.closeButton)
  .should('be.visible')
  .click();
}

searchResultsDisplayed(){
  cy.get(this.searchResultProducts, { timeout: 20000 }).should('be.visible');
}

searchMessgeContains(keyword:string){
  cy.get(this.searchMessage).filter(':visible').should('contain.text', keyword);
}

noResultsModuleDisplayed(){
  cy.get(this.noResultSearchSuggestion).should('be.visible');
  cy.get(this.noResultRecommendationse).should('be.visible');
}

}

const searchModule = new SearchModule();
export default searchModule;

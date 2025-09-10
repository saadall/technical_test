
class ConsentPopup {
  private popup ="#didomi-popup"; 
  private continueWithoutAgreeingButton = ".didomi-continue-without-agreeing"
  
  isDisplayed(){
    cy.get(this.popup).should('be.visible');
  }
  continueWithoutAgreeing() {
    cy.setCookie('euconsent-v2', 'CQXh3sAQXh3sAAHABBENB7FgAAAAAAAAAAqIAAAAAADDoAMAAQXKCQAYAAguUSgAwABBcoUAAGAACgAA.YAAAAAAAAAAA');
    cy.get(this.continueWithoutAgreeingButton).should("have.length.gte", 0).then( $el => {
      if($el.length > 0) {
        cy.wrap($el).click();  
      }
    });
  }
}
export default ConsentPopup;
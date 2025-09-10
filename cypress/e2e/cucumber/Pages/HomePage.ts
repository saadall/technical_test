import ConsentPopup from "./Components/ConsentPopup";
import Navigation from "./Components/Navigation";

class HomePage {

    private url: string ;
    private consentPopup : ConsentPopup;
    private navigation: Navigation;
    
  constructor() {
    this.url = "/";
    this.consentPopup = new ConsentPopup();
    this.navigation = new Navigation();
  }

  visit(local?: string) {
    if(local) { this.url = "/" + local };
    cy.visit(this.url, {
      headers: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Encoding': 'gzip, deflate',
        'Connection': 'keep-alive'
      }
    });
    
  }

  consentPopupDisplayed(){
    this.consentPopup.isDisplayed();
  }
  closeConsentPopupIfOpen(){
    this.consentPopup.continueWithoutAgreeing(); 
  }

  assertTitleContains(text:string) {
    cy.title().should("include", text);
  }
}

const homePage = new HomePage();
export default homePage;
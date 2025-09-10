/// <reference types="cypress" />
import { When, Then, Given, DataTable } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../Pages/HomePage'

/*  GIVEN  */


Given("the user visit the home page", () => {
    homePage.visit();
});

Given("the user visit the home page of local {string}", (local:string) => {
    homePage.visit(local);
    homePage.closeConsentPopupIfOpen();
});

/*  WHEN  */


/*  THEN  */

Then("the page title should contain {string}", (title:string) => {
    homePage.assertTitleContains(title);
  });

  Then("consentement popup is displayed", () => {
    homePage.consentPopupDisplayed();
  });
/// <reference types="cypress" />
import { When, Then } from '@badeball/cypress-cucumber-preprocessor';

/*  WHEN  */



/*  THEN  */




Then("all critical resources should be loaded", () => {
    cy.get('img').should('be.visible');
    cy.get('.main-navigation').should('be.visible');
});

Then("the page should have a proper title", () => {
    cy.title().should('not.be.empty');
    cy.title().should('include', 'Lacoste');
});


Then("cookies should be set properly", () => {
    cy.getCookie('euconsent-v2').should('exist');
});
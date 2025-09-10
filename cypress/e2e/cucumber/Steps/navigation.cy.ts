/// <reference types="cypress" />
import { When, Then, Given } from '@badeball/cypress-cucumber-preprocessor';
import Navigation from '../Pages/Components/Navigation';

const navigation = new Navigation();

/*  WHEN  */
When("the user navigates to men category", () => {
    navigation.navigateToMen();
});

When("the user navigates to women category", () => {
    navigation.navigateToWomen();
});

When("the user navigates to kids category", () => {
    navigation.navigateToKids();
});

When("the user navigates to sale category", () => {
    navigation.navigateToSale();
});

When("the user hovers over {string} category", (category: string) => {
    navigation.hoverOverCategory(category);
});

When("the user clicks on {string} subcategory", (subCategory: string) => {
    navigation.clickSubCategory(subCategory);
});

/*  THEN  */


Then("the submenu should be visible", () => {
    navigation.assertSubMenuVisible();
});
/// <reference types="cypress" />
import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import productDetailPage from '../Pages/ProductDetailPage';

/*  WHEN  */
When("the user selects a size {string}", (size: string) => {
    productDetailPage.selectSize(size);
});


When("the user adds product to cart", () => {
    productDetailPage.addToCart();
});

When("the user adds product to wishlist", () => {
    productDetailPage.addToWishlist();
});

/*  THEN  */
Then("the product detail page should be displayed", () => {
    productDetailPage.assertProductTitleVisible();
});

Then("product title should be visible", () => {
    productDetailPage.assertProductTitleVisible();
});

Then("product price should be visible", () => {
    productDetailPage.assertProductPriceVisible();
});

Then("product images should be visible", () => {
    productDetailPage.assertProductImagesVisible();
});

Then("the add to cart button should be enabled", () => {
    productDetailPage.assertAddToCartButtonEnabled();
});

Then("product description should be visible", () => {
    productDetailPage.assertProductDescriptionVisible();
});

Then("stock status should be visible", () => {
    productDetailPage.assertStockStatus();
});
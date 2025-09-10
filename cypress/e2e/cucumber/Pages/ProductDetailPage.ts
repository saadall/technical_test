import ConsentPopup from "./Components/ConsentPopup";

class ProductDetailPage {
    private consentPopup: ConsentPopup;
    
    // Product detail selectors
    private productTitle = '.product-name, .product-title, h1';
    private productPrice = '.product-price, .price';
    private addToCartButton = '.add-to-cart, .btn-add-to-cart';
    private sizeSelector = '.size-selector, .size-option';
    private colorSelector = '.color-selector, .color-option';
    private productImages = '.product-image, .product-gallery img';
    private productDescription = '.product-description';
    private wishlistButton = '.wishlist-btn, .add-to-wishlist';
    private stockStatus = '.stock-status';
    
    constructor() {
        this.consentPopup = new ConsentPopup();
    }

    assertProductTitleVisible() {
        cy.get(this.productTitle).should('be.visible');
    }

    assertProductPriceVisible() {
        cy.get(this.productPrice).should('be.visible');
    }

    assertProductImagesVisible() {
        cy.get(this.productImages).should('be.visible').and('have.length.gte', 1);
    }

    selectSize(size: string) {
        cy.get(this.sizeSelector).contains(size).click();
    }

    selectColor() {
        cy.get(this.colorSelector).first().click();
    }

    addToCart() {
        cy.get(this.addToCartButton).click();
    }

    addToWishlist() {
        cy.get(this.wishlistButton).click();
    }

    assertAddToCartButtonEnabled() {
        cy.get(this.addToCartButton).should('not.be.disabled');
    }

    assertProductDescriptionVisible() {
        cy.get(this.productDescription).should('be.visible');
    }

    assertStockStatus() {
        cy.get(this.stockStatus).should('be.visible');
    }
}

const productDetailPage = new ProductDetailPage();
export default productDetailPage;
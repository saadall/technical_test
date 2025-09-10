class Navigation {
    // Main navigation selectors
    private menCategory = 'a[data-id="Lacoste_Men"]';
    private womenCategory = '[data-category="women"], .nav-women';
    private kidsCategory = '[data-category="kids"], .nav-kids';
    private saleCategory = '[data-category="sale"], .nav-sale';
    private menuToggle = '.menu-toggle, .hamburger-menu';
    private subMenu = '.sub-menu, .dropdown-menu';
    
    navigateToMen() {
        cy.get(this.menCategory).filter(':visible').click();
    }

    navigateToWomen() {
        cy.get(this.womenCategory).click();
    }

    navigateToKids() {
        cy.get(this.kidsCategory).click();
    }

    navigateToSale() {
        cy.get(this.saleCategory).click();
    }

    hoverOverCategory(category: string) {
        cy.get(`[data-category="${category}"]`).trigger('mouseover');
    }

    assertSubMenuVisible() {
        cy.get(this.subMenu).should('be.visible');
    }

    clickSubCategory(subCategory: string) {
        cy.get(this.subMenu).contains(subCategory).click();
    }

    toggleMobileMenu() {
        cy.get(this.menuToggle).click();
    }
}

export default Navigation;
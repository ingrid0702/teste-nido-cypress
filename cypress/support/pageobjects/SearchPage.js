import searchElements from "../elements/SearchElements.js";

const pathname = '/catalogsearch/result';

class SearchPage {

    isSearchPage() {
        cy.location('pathname').should('include', pathname);
        return this;
    }

    accessFirstProductPage() {
        cy.get(searchElements.productName)
            .last()
            .should('be.visible')
            .click();
        return this;
    }

    configureProduct() {
        cy.get(searchElements.product).should('be.visible');
        cy.get(searchElements.size).should('be.visible').click();
        cy.get(searchElements.color).should('be.visible').click();
        return this;
    }

    addProductToCart() {
        cy.get(searchElements.addToCart)
            .should('be.visible')
            .click({ force: true });
        return this;
    }

    validateProductAddedToCart() {
        cy.get(searchElements.productName).invoke('text').then((productName) => {
            const trimmedProductName = productName.trim();

            cy.get(searchElements.message)
                .should('be.visible')
                .and('contain.text', 'You added')
                .and('contain.text', 'to your shopping cart')
                .and('contain.text', trimmedProductName);
        });
        return this;
    }

    accessCheckoutPage() {
        cy.get(searchElements.buttonCart)
            .should('be.visible')
            .click({ force: true });
        return this;
    }
}

export default SearchPage;
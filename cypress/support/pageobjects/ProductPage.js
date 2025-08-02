import productElements from "../elements/ProductElements.js";

class ProductPage {

    configureProduct() {
        cy.get(productElements.size).should('be.visible').click();
        cy.get(productElements.color).should('be.visible').click();
        return this;
    }

    addProductToCart() {
        cy.get(productElements.addToCart)
            .should('be.visible')
            .click({ force: true });
        return this;
    }

    validateProductAddedToCart() {
        cy.get(productElements.productName).invoke('text').then((productName) => {
            const trimmedProductName = productName.trim();

            cy.get(productElements.message)
                .should('be.visible')
                .and('contain.text', 'You added')
                .and('contain.text', 'to your shopping cart')
                .and('contain.text', trimmedProductName);
        });
        return this;
    }

    addProductComment() {
        cy.get(productElements.reviewTab).should('be.visible').click();

        cy.get(productElements.rating).should('be.visible').check({ force: true });
        cy.get(productElements.nickname).should('be.visible').type('Test User');
        cy.get(productElements.summary).should('be.visible').type('Great product!');
        cy.get(productElements.review).should('be.visible').type('I highly recommend it!');

        cy.get(productElements.submitReview).should('be.visible').click();

        return this;
    }

    validateProductCommentAdded() {
        cy.get(productElements.message)
            .should('be.visible')
            .and('contain.text', 'You submitted your review for moderation.');
        return this;
    }
}

export default ProductPage; 
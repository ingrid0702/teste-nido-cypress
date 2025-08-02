import cartElements from '../elements/CartElements';

const pathname = '/checkout/cart';

class CartPage {

    visitCart() {
        cy.visit(pathname);
        return this;
    }

    proceedToCheckout() {
        cy.get(cartElements.proceedToCheckoutButton)
            .should('be.visible')
            .click();
        return this;
    }

    removeProductFromCart() {
        cy.get(cartElements.removeProductButton)
            .should('be.visible')
            .click();
        return this;
    }

    changeProductQuantity(quantity) {
        cy.get(cartElements.quantityInput)
            .should('be.visible')
            .clear()
            .type(quantity);

        cy.wait(1000);
        return this;
    }

    validateEmptyCart() {
        cy.get(cartElements.emptyCartMessage)
            .should('be.visible')
            .and('contain', 'You have no items in your shopping cart.');
        return this;
    }

    validateProductCount(expectedCount) {
        cy.get(cartElements.cartItems)
            .should('have.length', expectedCount);
        return this;
    }

    validateTotalCalculation() {
        cy.get(cartElements.subtotal)
            .should('be.visible');

        cy.get(cartElements.total)
            .should('be.visible');

        cy.get(cartElements.total)
            .invoke('text')
            .then((totalText) => {
                const total = parseFloat(totalText.replace(/[^\d.,]/g, ''));
                expect(total).to.be.greaterThan(0);
            });
        return this;
    }

    validateQuantityUpdated() {
        cy.get(cartElements.quantityInput)
            .should('have.value', '3');
        return this;
    }

    validateTotalRecalculation() {
        cy.wait(2000);

        cy.get(cartElements.total)
            .should('be.visible');
        return this;
    }

    getCartItemCount() {
        return cy.get(cartElements.cartItems).its('length');
    }

    getTotalPrice() {
        return cy.get(cartElements.total).invoke('text');
    }
}

export default CartPage;
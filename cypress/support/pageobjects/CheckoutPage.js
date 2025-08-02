import checkoutElements from '../elements/CheckoutElements';

const pathname = '/checkout';

class CheckoutPage {

    visitCheckout() {
        cy.visit(pathname);
        return this;
    }

    fillWithRandomUser() {
        cy.request("https://randomuser.me/api/").then((res) => {
            const user = res.body.results[0];
            const nome = user.name.first;
            const sobrenome = user.name.last;
            const email = user.email;
            const telefone = user.phone;
            const rua = user.location.street.name;
            const numero = user.location.street.number;
            const cidade = user.location.city;
            const estado = user.location.state;
            const cep = user.location.postcode;
            const country = user.location.country;

            cy.get(checkoutElements.selectCountry)
                .should('be.visible')
                .select(country, { force: true });

            cy.get(checkoutElements.inputSurname)
                .should('be.visible')
                .type(sobrenome);

            cy.get(checkoutElements.inputFirstname)
                .should('be.visible')
                .type(nome);

            cy.get(checkoutElements.inputPhone)
                .should('be.visible')
                .type(telefone);

            cy.get(checkoutElements.inputAddres)
                .should('be.visible')
                .type(`${rua}, ${numero}`);

            cy.get(checkoutElements.inputCity)
                .should('be.visible')
                .type(cidade);

            cy.get('body').then(($body) => {
                if ($body.find(checkoutElements.selectState).length > 0) {
                    cy.get(checkoutElements.selectState)
                        .should('be.visible')
                        .select(estado);
                } else {
                    cy.get('[name="region"]')
                        .should('be.visible')
                        .type(estado);
                }
            });

            cy.get(checkoutElements.inputPostcode)
                .should('be.visible')
                .type(`${cep}`);

            cy.get(checkoutElements.shippingMethod)
                .should('be.visible')
                .click({ force: true });

            cy.wait(5000)
            cy.get(checkoutElements.buttonSubmitFirstStep)
                .should('be.visible')
                .click({ force: true });
        });
        return this;
    }



    selectShippingMethod() {
        cy.wait(1000);
        return this;
    }

    placeOrder() {
        cy.get(checkoutElements.placeOrder)
            .should('be.visible')
            .click({ force: true });
        return this;
    }

    validateOrderSuccess() {
        cy.url().should('include', '/checkout/onepage/success');
        cy.get('.page-title').should('contain.text', 'Thank you for your purchase!');
        return this;
    }

    validateOrderNumber() {
        cy.get(checkoutElements.orderNumber)
            .should('be.visible')
            .and('not.be.empty');
        return this;
    }





    validateCheckoutPage() {
        cy.url().should('include', '/checkout');
        cy.get('.page-title').should('contain.text', 'Checkout');
        return this;
    }
}

export default CheckoutPage;
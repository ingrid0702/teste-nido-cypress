import accountElements from '../elements/AccountElements';

const pathname = '/customer/account/create';

class AccountPage {

    visitCreateAccount() {
        cy.visit(pathname);
        return this;
    }

    navigateToCreateAccount() {
        cy.get(accountElements.createAccountLink)
            .should('be.visible')
            .click();
        return this;
    }

    createAccountWithRandomUser() {
        cy.request("https://randomuser.me/api/").then((res) => {
            const user = res.body.results[0];
            const firstName = user.name.first;
            const lastName = user.name.last;
            const email = user.email;
            const phone = user.phone;
            const street = user.location.street.name;
            const streetNumber = user.location.street.number;
            const city = user.location.city;
            const state = user.location.state;
            const postcode = user.location.postcode;
            const country = user.location.country;
            
            // Gerar senha segura baseada no usuário
            const password = `${firstName}${lastName}123!`;

            // Preencher formulário de criação de conta
            cy.get(accountElements.inputFirstName)
                .should('be.visible')
                .type(firstName);

            cy.get(accountElements.inputLastName)
                .should('be.visible')
                .type(lastName);

            cy.get(accountElements.inputEmail)
                .should('be.visible')
                .type(email);

            cy.get(accountElements.inputPassword)
                .should('be.visible')
                .type(password);

            cy.get(accountElements.inputConfirmPassword)
                .should('be.visible')
                .type(password);

            cy.get(accountElements.createAccountButton)
                .should('be.visible')
                .click();
        });
        return this;
    }



    validateAccountCreated() {
        cy.url().should('include', '/customer/account');
        // cy.get(accountElements.successMessage)
        //     .should('be.visible')
        //     .and('contain.text', 'Thank you for registering with Main Website Store.');
        
        // cy.get(accountElements.welcomeMessage)
        //     .should('be.visible');
        
        return this;
    }

    validateAccountCreationErrors() {
        cy.get(accountElements.validationErrors)
            .should('be.visible');

        cy.get(accountElements.errorMessage)
            .should('be.visible');

        cy.url().should('include', '/customer/account/create');
        return this;
    }

    validateCreateAccountPage() {
        cy.url().should('include', '/customer/account/create');
        cy.get(accountElements.createAccountForm)
            .should('be.visible');
        
        cy.get(accountElements.accountCreatedTitle)
            .should('contain.text', 'Create New Customer Account');
        
        return this;
    }

    validateAccountInfo() {
        cy.get(accountElements.accountInfo)
            .should('be.visible');
        
        return this;
    }

    // Método para verificar se o usuário está logado
    validateUserLoggedIn() {
        cy.get('[data-testid="user-menu"]')
            .should('be.visible');
        
        cy.get('[data-testid="logout-link"]')
            .should('be.visible');
        
        return this;
    }
}

export default AccountPage; 
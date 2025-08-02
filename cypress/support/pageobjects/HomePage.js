import homeElements from '../elements/HomeElements';

const pathname = '/';

class HomePage {

    accessWebsite() {
        cy.visit(pathname);
        return this;
    }

    selectSearchField() {
        cy.get(homeElements.fieldSearch)
            .should('be.visible')
            .click({ force: true });
        return this;
    }

    typeSearchField(term) {
        const searchUrl = '/search/ajax/suggest/*';
        cy.intercept('GET', searchUrl).as('search');
        cy.get(homeElements.fieldSearch)
            .should('be.visible')
            .clear()
            .type(term);
        cy.wait('@search').its('response.statusCode').should('eq', 200);
        return this;
    }

    selectLastSearchSuggest() {
        cy.get(homeElements.searchSuggest)
            .should('be.visible')
            .click();
        return this;
    }

    searchProduct() {
        cy.get(homeElements.searchIcon)
            .should('be.visible')
            .click();
        return this;
    }

    searchForProduct(term) {
        return this.selectSearchField()
            .typeSearchField(term)
            .selectLastSearchSuggest();
    }
}

export default HomePage;
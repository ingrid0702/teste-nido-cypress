import categoryElements from '../elements/CategoryElements';

class CategoryPage {

    visitCategory(categoryPath) {
        cy.visit(categoryPath);
        return this;
    }

    visitMenJackets() {
        cy.visit('/men/tops-men/jackets-men.html');
        return this;
    }

    validateCategoryPage() {
        cy.url().should('include', '/men/tops-men/jackets-men.html');
        cy.get(categoryElements.categoryTitle)
            .should('be.visible')
            .and('contain.text', 'Jackets');
        return this;
    }

    accessFirstProduct() {
        cy.get(categoryElements.firstProductLink)
            .should('be.visible')
            .first()
            .click();
        return this;
    }

    validateProductList() {
        cy.get(categoryElements.productGrid)
            .should('be.visible');
        cy.get(categoryElements.productItems)
            .should('have.length.greaterThan', 0);
        return this;
    }
}

export default CategoryPage; 
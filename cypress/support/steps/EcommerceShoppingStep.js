/* global Given, Then, When */
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from '../pageobjects/HomePage';
import SearchPage from '../pageobjects/SearchPage';
import ProductPage from '../pageobjects/ProductPage';
import CartPage from '../pageobjects/CartPage';
import AccountPage from '../pageobjects/AccountPage';
import CheckoutPage from '../pageobjects/CheckoutPage';

const homePageObject = new HomePage();
const searchPageObject = new SearchPage();
const productPageObject = new ProductPage();
const cartPageObject = new CartPage();
const accountPageObject = new AccountPage();
const checkoutPageObject = new CheckoutPage();

// Background step
Given("que estou na página inicial do e-commerce", () => {
    homePageObject.accessWebsite();
});

// Search steps
When("busco por {string} na barra de busca superior", (term) => {
    homePageObject.searchForProduct(term);
    searchPageObject.isSearchPage();
});

// Product steps - Nova implementação com 5 passos
When("acesso a página do primeiro produto da busca", () => {
    searchPageObject.accessFirstProductPage();
});

// Cart steps
When("acesso o carrinho de compras", () => {
    cartPageObject.visitCart();
});

When("prossigo para o checkout", () => {
    cartPageObject.proceedToCheckout();
});

When("removo o produto do carrinho", () => {
    cartPageObject.removeProductFromCart();
});

When("altero a quantidade para {string}", (quantity) => {
    cartPageObject.changeProductQuantity(quantity);
});

// Account creation steps
When("crio uma nova conta de usuário", () => {
    accountPageObject
        .visitCreateAccount()
        .validateCreateAccountPage()
        .createAccountWithRandomUser()
        .validateAccountCreated();
});



When("navego para a página de criação de conta", () => {
    accountPageObject.visitCreateAccount();
});

When("navego para a página inicial", () => {
    homePageObject.accessWebsite();
});



When("adiciono o produto ao carrinho", () => {
    productPageObject
        .configureProduct()
        .addProductToCart()
        .validateProductAddedToCart();
});

When("adiciono um comentário ao produto", () => {
    productPageObject
        .addProductComment()
        .validateProductCommentAdded();
});

// Checkout steps
When("preencho os dados pessoais de compra", () => {
    checkoutPageObject
        .visitCheckout()
        .validateCheckoutPage()
        .fillWithRandomUser();
});



When("seleciono o método de envio", () => {
    checkoutPageObject.selectShippingMethod();
});

When("clico em finalizar pedido", () => {
    checkoutPageObject.placeOrder();
});

// Validation steps
Then("vejo a confirmação de que a compra foi finalizada com sucesso", () => {
    checkoutPageObject.validateOrderSuccess();
});

Then("recebo o número do pedido", () => {
    checkoutPageObject.validateOrderNumber();
});

Then("vejo a mensagem de {string}", (message) => {
    cy.contains(message).should('be.visible');
});



Then("vejo que existem {int} produtos no carrinho", (productCount) => {
    cartPageObject.validateProductCount(productCount);
});

Then("o valor total é calculado corretamente", () => {
    cartPageObject.validateTotalCalculation();
});

Then("vejo que o carrinho está vazio", () => {
    cartPageObject.validateEmptyCart();
});

Then("vejo que a quantidade foi atualizada", () => {
    cartPageObject.validateQuantityUpdated();
});

Then("o valor total é recalculado corretamente", () => {
    cartPageObject.validateTotalRecalculation();
});

// Account validation steps
Then("vejo que a conta foi criada com sucesso", () => {
    accountPageObject.validateAccountCreated();
});

Then("vejo as informações da conta criada", () => {
    accountPageObject.validateAccountInfo();
});

Then("vejo que estou logado no sistema", () => {
    accountPageObject.validateUserLoggedIn();
});



Then("vejo que o comentário foi adicionado com sucesso", () => {
    productPageObject.validateProductCommentAdded();
});



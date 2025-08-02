const accountElements = {
    // Links e botões de navegação
    createAccountLink: '[data-testid="create-account-link"]',
    loginLink: '[data-testid="login-link"]',
    
    // Formulário de criação de conta
    createAccountForm: 'form.form-create-account',
    inputFirstName: '#firstname',
    inputLastName: '#lastname',
    inputEmail: '#email_address',
    inputPassword: '#password',
    inputConfirmPassword: '#password-confirmation',
    inputPhone: '#telephone',
    inputStreet: '#street_1',
    inputCity: '#city',
    inputState: '#region_id',
    
    // Checkbox e botões
    agreeToTerms: '[data-testid="agree-terms"]',
    subscribeNewsletter: '[data-testid="subscribe-newsletter"]',
    createAccountButton: 'form.form-create-account .actions-toolbar button[type="submit"]',
    
    // Mensagens de validação
    successMessage: '[data-testid="account-created-success"]',
    errorMessage: '[data-testid="error-message"]',
    validationErrors: '[data-testid="validation-error"]',
    
    // Elementos de confirmação
    accountCreatedTitle: '.page-title',
    welcomeMessage: '[data-testid="welcome-message"]',
    accountInfo: '[data-testid="account-info"]'
};

export default accountElements; 
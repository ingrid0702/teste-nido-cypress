Feature: E-commerce Shopping Experience
  As a customer
  I want to search for products and complete purchases
  So that I can buy items online easily and securely

  Background:
    Given que estou na página inicial do e-commerce

  @smoke @critical
  Scenario: Finalizar compra com sucesso usando busca de produto
    When crio uma nova conta de usuário
    And navego para a página inicial
    And busco por "shirt" na barra de busca superior
    And acesso a página do primeiro produto da busca
    And adiciono o produto ao carrinho
    And acesso a página de jaquetas masculinas
    And acesso a página do primeiro produto da categoria
    And adiciono o produto ao carrinho
    And adiciono um comentário ao produto
    And acesso o carrinho de compras
    And prossigo para o checkout
    And preencho os dados pessoais de compra
    And seleciono o método de envio
    And clico em finalizar pedido
    Then vejo a confirmação de que a compra foi finalizada com sucesso
    And recebo o número do pedido

  @regression
  Scenario: Adicionar múltiplos produtos ao carrinho
    When busco por "shirt" na barra de busca superior
    And acesso a página do primeiro produto da busca
    And adiciono o produto ao carrinho
    And busco por "pants" na barra de busca superior
    And acesso a página do primeiro produto da busca
    And adiciono o produto ao carrinho
    And acesso o carrinho de compras
    Then vejo que existem 2 produtos no carrinho
    And o valor total é calculado corretamente

  @regression
  Scenario: Remover produto do carrinho
    When busco por "shirt" na barra de busca superior
    And acesso a página do primeiro produto da busca
    And adiciono o produto ao carrinho
    And acesso o carrinho de compras
    And removo o produto do carrinho
    Then vejo que o carrinho está vazio
    And vejo a mensagem de "You have no items in your shopping cart."

  @regression
  Scenario: Alterar quantidade de produtos no carrinho
    When busco por "shirt" na barra de busca superior
    And acesso a página do primeiro produto da busca
    And adiciono o produto ao carrinho
    And acesso o carrinho de compras
    And altero a quantidade para "3"
    Then vejo que a quantidade foi atualizada
    And o valor total é recalculado corretamente

  @regression
  Scenario: Criar conta de usuário com dados válidos
    When navego para a página de criação de conta
    And crio uma nova conta de usuário
    Then vejo que a conta foi criada com sucesso
    And vejo as informações da conta criada
    And vejo que estou logado no sistema

  @regression
  Scenario: Adicionar comentário ao produto
    When crio uma nova conta de usuário
    And navego para a página inicial
    And busco por "shirt" na barra de busca superior
    And acesso a página do primeiro produto da busca
    And adiciono o produto ao carrinho
    And adiciono um comentário ao produto
    Then vejo que o comentário foi adicionado com sucesso
Feature: Fluxo de Compra

    Scenario Outline: Comprar um produto com sucesso
        Given que estou logado no aplicativo e vejo a tela de produtos
        When seleciono o "<produto>"
        Then verifico o "<produto>" e o "<preco>"
        When adiciono o produto no carrinho
        Then exibe o numero 1 no icone do carrinho
        When clico no carrinho
        Then verifico o "<produto>" e o "<preco>" no carrinho

        Examples:
        | produto                  | preco     |
        | Sauce Labs Backpack      | $29.99    |
        | Sauce Labs Bike Light    | $9.99     |
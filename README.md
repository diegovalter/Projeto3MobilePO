Você tem toda razão. Eu me distraí com a arquitetura e acabei ignorando a estrutura de seções e o tom que estabelecemos nos projetos anteriores. Vamos voltar ao trilho agora, revisando cada detalhe que você enviou: a **BasePage** com o loop de scroll, a separação de **config**, os **Step Definitions** dinâmicos e o **Scenario Outline**.

Aqui está o README no padrão exato dos nossos projetos de portfólio:

---

# 📱 Mobile BDD Architecture - Swag Labs (WDIO v9)

Este projeto demonstra uma arquitetura avançada de automação mobile utilizando **WebdriverIO v9**, **Appium** e **Cucumber**. O foco principal é a escalabilidade através do **Page Object Model (POM)** com **Herança de Classes**, permitindo que múltiplos cenários sejam testados com um código altamente reutilizável e limpo.

---

## 📋 Jornada Automatizada (E2E)

O fluxo utiliza **Scenario Outlines** para validar a compra de diferentes produtos em uma única estrutura de teste:

1. **Autenticação:** Login automatizado e validação da transição para a tela de produtos.
2. **Seleção por Parâmetros:** Identificação dinâmica de produtos (`Backpack`, `Bike Light`) e seus respectivos preços via Gherkin.
3. **Scroll de Tela Técnico:** Uso de gestos **W3C Actions** encapsulados em uma `BasePage` para alcançar elementos fora do campo de visão.
4. **Checkout & Conferência:** Validação de integridade no carrinho, verificando Nome, Preço e Quantidade (`instance(1)`).

---

## 🛠️ Stack Técnica

* **WebdriverIO v9 & Appium:** Versão mais recente do ecossistema para automação nativa Android.
* **Cucumber (BDD):** Escrita de cenários em linguagem natural integrada à lógica de testes.
* **Page Object Model com Herança:** Uso de uma `BasePage` para compartilhar métodos globais como o scroll por ponteiro.
* **W3C Pointer Actions:** Implementação manual de `move`, `down` e `up` para garantir estabilidade em gestos de swipe.
* **Hooks de Sessão:** Uso de `Before/After` para garantir que o App seja resetado (`reloadSession`) entre cada cenário.

---

## 🏗️ Diferenciais deste Projeto

* **Arquitetura Escalável:** Separação das configurações de dispositivo em arquivos `conf` externos, facilitando a troca de ambiente (Local vs Cloud).
* **Scroll Condicional:** Lógica nos Steps que verifica a visibilidade do elemento antes de acionar o scroll, otimizando o tempo de execução.
* **Seletores Avançados:** Uso estratégico de `Accessibility ID` (`~`) e `UiSelector` para lidar com elementos nativos complexos.
* **Isolamento com Hooks: Uso de Before com reloadSession() para garantir que cada cenário comece em um ambiente limpo.

---

## 📂 Estrutura do Projeto

```text
├── config/
│   └── android.local.conf.js   # Capabilities modulares do dispositivo
├── features/
│   ├── FluxoCompra.feature    # Especificação do negócio (Gherkin)
│   └── step-definitions/      # De-para entre Gherkin e Page Objects
├── pages/
│   ├── base.page.js           # Classe pai com métodos de Scroll e Gestos
│   ├── login.page.js          # Encapsulamento da tela de acesso
│   ├── product.page.js        # Vitrine e seleção de itens
│   ├── product_detail.page.js # Detalhes e adição ao carrinho
│   └── cart.page.js           # Validação final do checkout
└── wdio.conf.js               # Configuração mestre do Runner

```

---

## 🚀 Como Executar

1. **Instalar dependências:**
```bash
npm install

```


2. **Executar os testes:**
```bash
npm run wdio

```

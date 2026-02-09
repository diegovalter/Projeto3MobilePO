import { Given, When, Then } from "@wdio/cucumber-framework"
import LoginPage from "../../pages/login.page"
import ProductPage from "../../pages/product.page"
import ProductDetailPage from "../../pages/product_detail.page"
import CartPage from "../../pages/cart.page"

Given("que estou logado no aplicativo e vejo a tela de produtos", async () =>{
    await LoginPage.realizarLogin('standard_user', 'secret_sauce')
    //await expect(ProductPage.logo).toBeDisplayed()
    await expect(ProductPage.titulo_secao).toBeDisplayed()

})

When("seleciono o {string}", async (produto) => {
    await ProductPage.clicar_no_produto(produto)
})

Then("verifico o {string} e o {string}", async (produto, preco) => {
    await expect(await ProductDetailPage.titulo_produto(produto)).toBeDisplayed()
    const precoEl = await ProductDetailPage.preco_produto(preco)
    if (!(await precoEl.isDisplayed())) {
        await ProductDetailPage.scrolldatela(1)
    }
    await driver.pause(1000)
    await expect(precoEl).toBeDisplayed()
    
    //await ProductDetailPage.scrolldatela(1)
    //await expect(await ProductDetailPage.preco_produto(preco)).toBeDisplayed()  
})

When("adiciono o produto no carrinho", async () => {
    await ProductDetailPage.btn_add_cart()
})

Then("exibe o numero 1 no icone do carrinho", async () => {
    await expect(ProductDetailPage.icone_carrinho).toBeDisplayed()
})

When("clico no carrinho", async () =>{
    await ProductDetailPage.btn_carrinho()
})

Then("verifico o {string} e o {string} no carrinho", async (produto, preco) => {
    await expect(CartPage.titulo_secao).toBeDisplayed()
    await expect(await(CartPage.titulo_produto(produto))).toBeDisplayed()
    await expect(await(CartPage.preco_produto(preco))).toBeDisplayed()
    await expect(CartPage.quantidade_produto).toBeDisplayed()
})
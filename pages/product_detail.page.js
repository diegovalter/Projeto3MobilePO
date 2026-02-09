const BasePage = require ('./base.page')

class ProductDetailPage extends BasePage {

    async titulo_produto(produto){
        return $(`android=new UiSelector().text("${produto}")`)
    }

    async preco_produto(preco){
        return $(`android=new UiSelector().text("${preco}")`)        
    }

    async btn_add_cart(){
        await $('android=new UiSelector().text("ADD TO CART")').click()
    }

    get icone_carrinho(){
        return $('android=new UiSelector().text("1")')        
    }

    async btn_carrinho(){
        await $('~test-Cart').click()        
    }
}
module.exports = new ProductDetailPage()
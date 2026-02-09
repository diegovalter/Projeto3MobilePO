const BasePage = require ('./base.page')

class CartPage extends BasePage {

    get titulo_secao(){
        return $('android=new UiSelector().text("YOUR CART")')
    }

    async titulo_produto(produto){
        return $(`android=new UiSelector().text("${produto}")`)
    }

    async preco_produto(preco){
        return $(`android=new UiSelector().text("${preco}")`)        
    }

    get quantidade_produto(){
        return $('android=new UiSelector().text("1").instance(1)')
    }
}
module.exports = new CartPage()
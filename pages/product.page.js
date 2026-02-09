const BasePage = require ('./base.page')

class ProductPage extends BasePage{

    get logo(){
        return $('android=new UiSelector().className("android.widget.ImageView").instance(2)')
    }

    get titulo_secao(){
        return $('android=new UiSelector().text("PRODUCTS")')        
    }

    async clicar_no_produto(produto){
        await $(`android=new UiSelector().text("${produto}")`).click()
    }
}
module.exports = new ProductPage()
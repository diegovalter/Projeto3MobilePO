const BasePage = require ('./base.page')

class LoginPage extends BasePage {

    get username() {
        return $('~test-Username')}
    get password() {
        return $('~test-Password')}
    get btn_login() {
        return $('android=new UiSelector().text("LOGIN")')}

    async realizarLogin(user, pass) {
        await this.username.setValue(user);
        await this.password.setValue(pass);
        await this.btn_login.click();
    }
}
module.exports = new LoginPage()
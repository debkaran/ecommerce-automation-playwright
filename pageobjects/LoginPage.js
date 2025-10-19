const { expect } = require("@playwright/test")
const { BasePage } = require("./BasePage")
class LoginPage extends BasePage {

    constructor(page) {
        super(page)
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginBtn = page.locator("#login-button")
        this.loginLogo = page.locator(".login_logo")
    }

    async goTo() {
        // await this.page.goto("https://www.saucedemo.com")
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        // await expect(this.loginLogo).toHaveText('Swag Labs')
    }

    async validLogin(username, password) {

        await expect(this.username).toBeVisible();
        await this.username.type(username, {delay:100})
        await expect(this.password).toBeVisible();
        await this.password.type(password, {delay:100})
    }

    async clickOnLoginButton() {

        await expect(this.loginBtn).toBeVisible();
        await this.loginBtn.click()
    }
}

module.exports = { LoginPage }
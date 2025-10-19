const { expect } = require("@playwright/test")
const { BasePage } = require("./BasePage")

class ProductCheckoutPage extends BasePage {

    constructor(page) {

        super(page)
        this.title = page.locator('.title')
        this.firstName = page.locator('#first-name')
        this.lastName = page.locator('#last-name')
        this.zipCode = page.locator('#postal-code')
        this.continueBtn = page.locator('#continue')
    }

    async validateCheckoutPage() {

        await expect(this.title).toHaveClass('title')
    }

    async enterFirstName(firstName){
        
        await expect(this.firstName).toBeVisible()
        await this.firstName.type(firstName)
    }

    async enterLastName(lastName){
        
        await expect(this.lastName).toBeVisible()
        await this.lastName.type(lastName)
    }

    async enterPostalCode(postalCode) {
        
        await expect(this.zipCode).toBeVisible()
        await this.zipCode.type(postalCode)
    }

    async clickOnContinueBtn() {

        await expect(this.continueBtn).toHaveValue('Continue')
        await this.continueBtn.click()
    }
}

module.exports = { ProductCheckoutPage }
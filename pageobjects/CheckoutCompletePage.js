const { expect } = require("@playwright/test");
const { BasePage } = require("./BasePage");

class CheckoutCompletePage extends BasePage {

    constructor(page) {

        super(page)
        this.checkoutCompleteTitle = page.locator('.title')
        this.checkoutCompleteHeader = page.locator('.complete-header')
        this.backToHomeBtn = page.locator('#back-to-products')
    }

    async validateCheckoutCompletePage() {

        await expect(this.checkoutCompleteTitle).toContainText('Complete')
        await expect(this.checkoutCompleteHeader).toHaveText('Thank you for your order!')
    }
    async clickOnBackToHomeBtn() {

        await expect(this.backToHomeBtn).toBeVisible()
        await this.backToHomeBtn.click()
    }
}

module.exports = { CheckoutCompletePage }
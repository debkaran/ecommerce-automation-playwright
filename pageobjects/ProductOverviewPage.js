const { expect } = require("@playwright/test");
const { BasePage } = require("./BasePage");

class ProductOverviewPage extends BasePage {

    constructor(page) {

        super(page)
        this.overviewTitle = page.locator('.title')
        this.paymentInfo = page.locator('[data-test="payment-info-label"]')
        this.shippingInfo = page.locator('[data-test="shipping-info-label"]')
        this.priceTotal = page.locator('[data-test="total-info-label"]')
        this.finishBtn = page.locator('#finish')
    }

    async validateProductOverview() {

        await expect(this.overviewTitle).toContainText('Overview')
        await expect(this.paymentInfo).toHaveText('Payment Information:')
        await expect(this.shippingInfo).toHaveText('Shipping Information:')
        await expect(this.priceTotal).toHaveText('Price Total')
    }

    async clickOnFinishBtn() {

        await expect(this.finishBtn).toBeVisible()
        await this.finishBtn.click()
    }
}

module.exports = { ProductOverviewPage }
const { expect } = require("@playwright/test")
const { BasePage } = require("./BasePage")

class DashboardPage extends BasePage {

    constructor(page) {
        super(page)
        this.title = page.locator('.title')
    }

    async verifyTheDashboardPage() {

        await expect(this.title).toHaveText('Products')
    }

    async searchAndClickOnProduct(productName) {

        this.locator = await this.page.locator('text=' + productName).first()
        await expect(this.locator).toBeVisible()
        await this.locator.click()
    }
}

module.exports = { DashboardPage }
const { expect } = require("@playwright/test")
const { BasePage } = require("./BasePage")

class ProductCartPage extends BasePage {

    constructor(page) {

        super(page)
        this.title = page.locator('.title')
        this.itemPrice = page.locator('.inventory_item_price')
        this.checkoutBtn = page.locator('#checkout')
    }

    async validateCartPage() {

        await expect(this.title).toHaveText('Your Cart')
    }

    async validateItemPrice(){
        
        await expect(this.itemPrice).toBeVisible()
        console.log("Item price : " + await this.itemPrice.textContent())
    }

    async clickOnCheckout() {

        await expect(this.checkoutBtn).toHaveId('checkout')
        await this.checkoutBtn.click()
    }
}

module.exports = { ProductCartPage }
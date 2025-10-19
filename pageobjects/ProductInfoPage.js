const { expect } = require("@playwright/test");
const { BasePage } = require("./BasePage");

class ProductInfoPage extends BasePage {

    constructor(page) {

        super(page)
        this.inventoryItem = page.locator('.inventory_details_name.large_size')
        this.addToCart = page.locator('text=Add to cart')
        this.removeFromCart = page.locator('text=Remove')
        this.cartLink = page.locator('.shopping_cart_link')
    }

    async verifyProductInfo(productName){

        await expect(this.inventoryItem).toHaveText(productName)
    }

    async addProductToCart() {

        await expect(this.addToCart).toBeVisible()
        await this.addToCart.click()
        await expect(this.removeFromCart).toHaveText('Remove')
    }

    async clickOnCartLink(){

        await expect(this.cartLink).toBeVisible()
        await this.cartLink.click()
    }
}

module.exports = { ProductInfoPage }
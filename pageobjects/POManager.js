const { CheckoutCompletePage } = require("./CheckoutCompletePage")
const { DashboardPage } = require("./DashboardPage")
const { LoginPage } = require("./LoginPage")
const { ProductCartPage } = require("./ProductCartPage")
const { ProductCheckoutPage } = require("./ProductCheckoutPage")
const { ProductInfoPage } = require("./ProductInfoPage")
const { ProductOverviewPage } = require("./ProductOverviewPage")


class POManager {

    constructor(page) {
        this.page = page
        this.loginPage = new LoginPage(this.page)
        this.dashboardPage = new DashboardPage(this.page)
        this.productInfoPage = new ProductInfoPage(this.page)
        this.productCartPage = new ProductCartPage(this.page)
        this.productCheckoutPage = new ProductCheckoutPage(this.page)
        this.productOverviewPage = new ProductOverviewPage(this.page)
        this.checkoutCompletePage = new CheckoutCompletePage(this.page)
    }

    getLoginPage() {
        return this.loginPage
    }

    getDashboardPage() {
        return this.dashboardPage
    }

    getProductInfoPage() {
        return this.productInfoPage
    }

    getProductCartPage() {
        return this.productCartPage
    }

    getProductCheckoutPage() {
        return this.productCheckoutPage
    }

    getProductOverviewPage() {
        return this.productOverviewPage
    }

    getCheckoutCompletePage() {
        return this.checkoutCompletePage
    }
}

module.exports = { POManager }
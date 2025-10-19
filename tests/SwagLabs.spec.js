const { test } = require('@playwright/test');
const { customtest } = require('./TestBase');
const { POManager } = require('../pageobjects/POManager');
const loginDataSet = JSON.parse(JSON.stringify(require('../utils/loginTestData.json')))
const productCheckoutDataSet = JSON.parse(JSON.stringify(require('../utils/productCheckoutTestData.json')))


let dashboardPage
let loginPage
let productInfoPage
let productCartPage
let productCheckoutPage
let productOverviewPage
let checkoutCompletePage

test.beforeAll(async ({ browser }) => {

        // const context = await browser.newContext({
        //     recordVideo: { dir: 'videos/' }   // manually enable recording
        // })
        const context = await browser.newContext()
        const page = await context.newPage()
        const poManager = new POManager(page)
        loginPage = poManager.getLoginPage()
        dashboardPage = poManager.getDashboardPage()
        productInfoPage = poManager.getProductInfoPage()
        productCartPage = poManager.getProductCartPage()
        productCheckoutPage = poManager.getProductCheckoutPage()
        productOverviewPage = poManager.getProductOverviewPage()
        checkoutCompletePage = poManager.getCheckoutCompletePage()
    })

for (const data of loginDataSet) {

    // customtest.only(`Swag Labs Login ${data.productName}`, async({testDataForOrder}) => {

    //     const username = testDataForOrder.username
    //     const password = testDataForOrder.password
    //     await loginPage.goTo()
    //     await loginPage.validLogin(username, password)
    // })

    test(`Swag Labs Login for ${data.productName}`, async () => {

        const username = data.username
        const password = data.password
        await loginPage.goTo()
        await loginPage.validLogin(username, password)
        await loginPage.clickOnLoginButton()
    });

    test(`Swag Labs Product Search for ${data.productName}`, async () => {

        await dashboardPage.verifyTheDashboardPage()
        await dashboardPage.searchAndClickOnProduct(data.productName)
    });

    test(`Swag Labs Product Info for ${data.productName}`, async () => {

        await productInfoPage.verifyProductInfo(data.productName)
        await productInfoPage.addProductToCart()
        await productInfoPage.clickOnCartLink()
    });

    test(`Swag Labs Product Cart for ${data.productName}`, async () => {

        await productCartPage.validateCartPage()
        await productCartPage.validateItemPrice()
        await productCartPage.clickOnCheckout()
    });

    test(`Swag Labs Product Checkout ${data.productName}`, async () => {

        const firstName = productCheckoutDataSet.firstName
        const lastName = productCheckoutDataSet.lastName
        const postalCode = productCheckoutDataSet.postalCode
        await productCheckoutPage.validateCheckoutPage()
        await productCheckoutPage.enterFirstName(firstName)
        await productCheckoutPage.enterLastName(lastName)
        await productCheckoutPage.enterPostalCode(postalCode)
        await productCheckoutPage.clickOnContinueBtn()
    });

    test(`Swag Labs Product Overview for ${data.productName}`, async () => {

        await productOverviewPage.validateProductOverview()
        await productOverviewPage.clickOnFinishBtn()
    });

    test(`Swag Labs Checkout Complete for ${data.productName}`, async () => {

        await checkoutCompletePage.validateCheckoutCompletePage()
        await checkoutCompletePage.clickOnBackToHomeBtn()
    });
}
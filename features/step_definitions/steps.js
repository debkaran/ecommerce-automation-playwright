const { Given, When, Then } = require("@cucumber/cucumber")

let dashboardPage, loginPage, productInfoPage, productCartPage, productCheckoutPage, productOverviewPage, checkoutCompletePage

Given('User is on the Swag Labs Application login page', async function () {

    loginPage = poManager.getLoginPage()
    dashboardPage = poManager.getDashboardPage()
    productInfoPage = poManager.getProductInfoPage()
    productCartPage = poManager.getProductCartPage()
    productCheckoutPage = poManager.getProductCheckoutPage()
    productOverviewPage = poManager.getProductOverviewPage()
    checkoutCompletePage = poManager.getCheckoutCompletePage()
});

When('User enters the username as {string} and password as {string}', async function (username, password) {

    await loginPage.goTo()
    await loginPage.validLogin(username, password)
    console.log('Successfully launched the application and entered the username ' + username + ' and password ' + password)
});

When('User clicks on the login button', async function () {

    await loginPage.clickOnLoginButton()
});

Then('User verify the successful login into the Swag Labs Application', async function () {

    await dashboardPage.verifyTheDashboardPage()
    console.log("Successfully logged in to the Swag Labs Application")
});

When('User searches and clicks on the {string} product to buy', async function (productName) {

    await dashboardPage.searchAndClickOnProduct(productName)
});

Then('User verify the {string} item is displayed in the product info page', async function (productName) {

    await productInfoPage.verifyProductInfo(productName)
    console.log('Successfully searched the product ' + productName)
});

When('User clicks on add to cart button', async function () {

    await productInfoPage.addProductToCart()
});

When('User navigate to cart page', async function () {

    await productInfoPage.clickOnCartLink()
    console.log('Item added to cart successfully')
});

Then('User verify the cart page is opened', async function () {

    await productCartPage.validateCartPage()
});

Then('User verify the item price is displayed in the cart page', async function () {

    await productCartPage.validateItemPrice()
});

When('User clicks on checkout button', async function () {

    await productCartPage.clickOnCheckout()
});

Then('User verify the checkout page is opened', async function () {

    await productCheckoutPage.validateCheckoutPage()
    console.log('Successfully navigated to the checkout page')
});

Then('User enters the first name as {string}', async function (firstName) {

    await productCheckoutPage.enterFirstName(firstName)
    console.log('Successfully entered the first name : ' + firstName)
});

Then('User enters the last name as {string}', async function (lastName) {

    await productCheckoutPage.enterLastName(lastName)
    console.log('Successfully entered the last name : ' + lastName)
});

Then('User enters the postal code as {string}', async function (postalCode) {

    await productCheckoutPage.enterPostalCode(postalCode)
    console.log('Successfully entered the postal code : ' + postalCode)
});

Then('User clicks on continue button', async function () {

    await productCheckoutPage.clickOnContinueBtn()
});

Then('User verify the product overview page is opened', async function () {

    await productOverviewPage.validateProductOverview()
});

Then('User clicks on finish button', async function () {

    await productOverviewPage.clickOnFinishBtn()
});

Then('User verify the checkout complete page is opened', async function () {

    await checkoutCompletePage.validateCheckoutCompletePage()
    console.log('Item purchased successfully')
});

Then('User clicks on back to home button', async function () {

    await checkoutCompletePage.clickOnBackToHomeBtn()
    console.log('Successfully naviagated to Home page')
});
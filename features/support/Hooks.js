const { AfterAll, BeforeAll, BeforeStep, AfterStep, setDefaultTimeout } = require("@cucumber/cucumber");
const { POManager } = require('../../pageobjects/POManager');
const { chromium, webkit, firefox } = require('playwright');
const fs = require('fs');
const path = require('path');

let page;

setDefaultTimeout(120 * 1000); // 2 minutes
const screenshotDir = path.join(__dirname, '../../screenshots');

function clearScreenshotDir() {
    if (fs.existsSync(screenshotDir)) {
        // Delete all files in the folder
        fs.readdirSync(screenshotDir).forEach(file => {
            fs.unlinkSync(path.join(screenshotDir, file));
        });
    }
}

BeforeAll(async function () {

    clearScreenshotDir()
    const browser = await webkit.launch({ headless: false })
    const context = await browser.newContext()
    await context.storageState({path: 'state.json'})
    page = await context.newPage()
    poManager = new POManager(page)
    console.log('Browser launched successfully')
})

BeforeStep(function () {

})

AfterStep(async function (scenario) {

    await page.screenshot({ path: `./screenshots/${Date.now()}_${scenario.pickle.name}.png` })
})

AfterAll(function () {

    console.log('Browser closed successfully')
})

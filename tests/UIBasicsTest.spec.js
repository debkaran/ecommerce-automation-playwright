const { test, expect } = require('@playwright/test');

test('Playwright Test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://amazon.in")
});

test.only('Assertion Test', async ({ page }) => {

    await page.goto("https://google.com")
    await expect(page).toHaveTitle('Google')
});
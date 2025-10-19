const { test: base } = require('@playwright/test');

exports.customtest = base.extend(
    {
        testDataForOrder: async ({ }, use) => {
            const testData = {
                username: "standard_user",
                password: "secret_sauce",
                productName: "Sauce Labs Fleece Jacket"
            };
            await use(testData)
        }
    }
)
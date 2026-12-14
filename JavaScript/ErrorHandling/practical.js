const { test, expect } = require('@playwright/test');

test('Click button that may not exist', async ({ page }) => {
    await page.goto('https://example.com');
    try {
        await page.click('#non-existent-button');
    } catch (error) {
        console.error('Error occurred while clicking the button:', error.message);
    }
});
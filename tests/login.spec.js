import { test, expect } from '@playwright/test';

//declare a group of tests
test.describe('Login to Sauce Demo', () => {
    //test case #1
    test('The user must successfully log into the system', async ({ page }) => {
        //go to page
        await page.goto('https://www.saucedemo.com/');
        
        //enter login using id 
        await page.fill('#user-name', 'standard_user');
        
        //enter password using placeholder
        await page.fill('[placeholder="Password"]', 'secret_sauce');

        //click 'Login' button
        await page.locator('[data-test="login-button"]').click();

        //check if url has changed and contains the expected part
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    //test case #2
    test('The user must fail the login attempt', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.fill('#user-name', 'locked_out_user');
        await page.fill('[placeholder="Password"]', 'secret_sauce');
        await page.locator('[data-test="login-button"]').click();

        //assert that the error message is visible and has the expected text
        const errorLocator = page.locator('.error-message-container.error > h3');
        await expect(errorLocator).toHaveText('Epic sadface: Sorry, this user has been locked out.')
    });
});

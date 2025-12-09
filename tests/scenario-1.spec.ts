import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/features/login-page/login-page';


test('Checking if login to app is possible', async ({ page }) => {

    const loginPage = LoginPage.of(page.locator('//div[@class="login_wrapper-inner"]')); 
    
    await page.goto('https://www.saucedemo.com/');
    await loginPage.setLogin('standard_user');
    await loginPage.setPassword('secret_sauce');
    await loginPage.clickLoginButton();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});
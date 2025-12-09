import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/features/login-page/login-page';
import { HeaderPage } from '../src/pages/ui-controls/header-page/header-page';


test('Checking if logout from app is possible', async ({ page }) => {

    await test.step('Step 1: Login to app', async () => {
        const loginPage = LoginPage.of(page.locator('//div[@class="login_wrapper-inner"]')); 
        
        await page.goto('https://www.saucedemo.com/');
        await loginPage.setLogin('standard_user');
        await loginPage.setPassword('secret_sauce');
        await loginPage.clickLoginButton();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

    await test.step('Step 2: Logout from app', async () => {
        const headerPage = HeaderPage.of(page.locator('//div[@class="header_label"]'));
        
        await headerPage.clickMenuButton();
        await headerPage.clickLogoutButton();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
});

});
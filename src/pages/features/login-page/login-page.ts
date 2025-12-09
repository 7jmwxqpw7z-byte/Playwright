import { expect, Locator } from '@playwright/test';

export class LoginPage {

    private constructor(private readonly locator: Locator) {
    }

    static of(locator: Locator): LoginPage {
        return new LoginPage(locator);
    }

    async setLogin(userName: string): Promise <void> {
        await this.locator.locator('//input[@name="user-name"]').fill(userName);
    }

    async setPassword(password: string): Promise <void> {
        await this.locator.locator('//input[@name="password"]').fill(password);
    }

    async clickLoginButton(): Promise <void> {
        await this.locator.locator('//input[@name="login-button"]').click();
    }
}
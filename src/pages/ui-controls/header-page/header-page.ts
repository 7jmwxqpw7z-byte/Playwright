import { Locator } from '@playwright/test';

export class HeaderPage {

    private constructor(private readonly locator: Locator) {
    }

    static of(locator: Locator): HeaderPage {
        return new HeaderPage(locator);
    }

    async isLogoVisible(): Promise<boolean> {
        return await this.locator.locator('//div[@class="app_logo"]').isVisible();
    }

    async clickMenuButton(): Promise<void> {
        await this.locator.locator('//button[@id="react-burger-menu-btn"]').click();
    }

    async checkIfMenuIsVisible(): Promise<boolean> {
        return await this.locator.locator('//a[@id="logout_sidebar_link"]').isVisible();
    }

    async clickLogoutButton(): Promise<void> {
        await this.locator.locator('//a[@id="logout_sidebar_link"]').click();
    }
}
import { Locator } from '@playwright/test';

export class MainMenuPage {

    private constructor(private readonly locator: Locator) {
    }

    static of(locator: Locator): MainMenuPage {
        return new MainMenuPage(locator);
    }

    async isLogoVisible(): Promise<boolean> {
        return await this.locator.locator('//div[@class="app_logo"]').isVisible();
    }
}
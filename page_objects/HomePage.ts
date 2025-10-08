import { Locator, Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly cookieBanner: Locator;
    readonly acceptAllButton: Locator;
    readonly heroBannerHeading: Locator;
    readonly heroCTA: Locator;
    readonly viewServicesButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.cookieBanner = page.locator('[aria-label="Cookie banner"]');
        this.acceptAllButton = page.getByRole('button', { name: 'Accept All' });
        this.heroBannerHeading = page.getByRole('heading', {level: 1});
        this.heroCTA = page.getByRole('link', {name: 'Learn Why Industry Leaders'});
        this.viewServicesButton = page.getByRole('link', {name: 'View Services'});
    }

    async acceptCookies() {
        if (await this.acceptAllButton.isVisible()) {
            await this.acceptAllButton.click();
        }
    }
}
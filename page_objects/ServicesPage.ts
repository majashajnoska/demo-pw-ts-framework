import { Page, Locator } from '@playwright/test';

export class ServicesPage {
    readonly page: Page;
    readonly youtubeFrame: Locator;

    constructor(page: Page){
        this.page = page;
        this.youtubeFrame = page.locator('iframe[title="YouTube video player"]');
    }

     async getVideoSrc(): Promise<string | null> {
        return await this.youtubeFrame.getAttribute('src');
    }
}
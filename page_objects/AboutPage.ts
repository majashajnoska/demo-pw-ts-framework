import { Locator, Page } from "@playwright/test";

export class AboutPage {
    readonly page: Page;
    readonly contactUs: Locator;

    constructor(page: Page){
        this.page = page;
        this.contactUs = page.getByRole('link', {name: 'Contact Us'});
    }
} 
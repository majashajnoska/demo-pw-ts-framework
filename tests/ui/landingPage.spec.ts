import { test, expect } from '@playwright/test';
import { HomePage } from '../../page_objects/HomePage';
import { AboutPage } from '../../page_objects/AboutPage';
import { ServicesPage } from '../../page_objects/ServicesPage';

let homePage: HomePage;
let aboutPage: AboutPage;
let servicesPage: ServicesPage;

test.describe('Landing Page UI Tests', () => {
    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        aboutPage = new AboutPage(page);
        servicesPage = new ServicesPage(page);

        await page.goto('/');
        await homePage.acceptCookies();
    });

    test('Hero banner should display correct heading', async ({ page }) => {
        await expect(homePage.heroBannerHeading).toBeVisible(); 
        await expect(homePage.heroBannerHeading).toHaveText(/The Gold Standard in Capital Markets/i);
    });

    test('Hero banner CTA redirect correctly', async ({ page }) => {
        await expect(homePage.heroCTA).toBeVisible();
        await homePage.heroCTA.click();
        await expect(page).toHaveURL('/about/');
    });

    test('View Services button redirects correctly', async({ page }) => {
        await expect(homePage.viewServicesButton).toBeVisible();
        await homePage.viewServicesButton.click();
        await expect(page).toHaveURL('/services/');
    });

      test('Contact Us link redirects to contact page', async({ page }) => {
        await expect(aboutPage.contactUs).toBeVisible();
        await aboutPage.contactUs.click();
        await expect(page).toHaveURL('/contact/sales/');
    });
    
      test('YouTube iframe is embedded correctly', async ({ page }) => {
        await page.goto('/services/');
        await expect(servicesPage.youtubeFrame).toBeVisible();

        const videoSrc = await servicesPage.getVideoSrc();
        expect(videoSrc).toContain('7U-56jZCXqQ');
    });
})




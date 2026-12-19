import { test as base, expect, Page } from '@playwright/test';
import users from '../data/users.json';
import urls from '../data/all_urls.json';
import { MainPage } from '../pages/mainPage.ts';

type AuthFixtures = {
    standardUserPage: Page;
};

export const test = base.extend<AuthFixtures>({
    standardUserPage: async ({ page }, use) => {
        const mainPage = new MainPage(page);

        await mainPage.open();
        await mainPage.login(
            users.standard_user.username,
            users.standard_user.password
        );
        await expect(page).toHaveURL(urls.inventoryUrl);

        await use(page);
    },
});

export { expect };

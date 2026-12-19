import { expect, Page } from '@playwright/test';
import { test as authTest } from './auth.fixture.ts';
import { Header } from '../pages/header.ts';

type ShoppingCartFixtures = {
    cleanedShoppingCartPage: Page;
};

export const test = authTest.extend<ShoppingCartFixtures>({
    cleanedShoppingCartPage: async ({ standardUserPage }, use) => {
        await use(standardUserPage);

        const header = new Header(standardUserPage);
        await header.resetShoppingCart();
        await expect(header.shoppingCartBadge).not.toBeVisible();
        standardUserPage.close();
    },
});

export { expect };
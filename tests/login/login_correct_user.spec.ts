import { test, expect } from '@playwright/test';
import users from '../../data/users.json';
import { MainPage } from '../../pages/mainPage.ts';
import { InventoryPage } from '../../pages/inventoryPage.ts';
import timeout from '../../data/timeouts.json';

test('login standard user',{tag:['@login'],},
     async ({ page }) => {
    
    const mainPage = new MainPage(page);
    const inventoryPage = new InventoryPage(page);
    await mainPage.open();
    await mainPage.login(
        users.standard_user.username,
        users.standard_user.password
    );
    // Expect user is redirected
    await expect(page).toHaveURL(inventoryPage.inventoryUrl, { timeout: timeout.timeout_login });
});
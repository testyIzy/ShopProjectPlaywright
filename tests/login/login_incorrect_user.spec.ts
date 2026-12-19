import { test, expect } from '@playwright/test';
import users from '../../data/users.json';
import { MainPage } from '../../pages/mainPage.ts';
import timeout from '../../data/timeouts.json';

test('login locked out user',{tag:['@login'],},
     async ({ page }) => {
    const mainPage = new MainPage(page);
    await mainPage.open();
    await mainPage.login(
        users.locked_out_user.username,
        users.locked_out_user.password
    );
    // Expect user is not redirected
    await expect(page).toHaveURL(mainPage.homeUrl, { timeout: timeout.timeout_login });
    await expect(mainPage.error).toBeVisible({ timeout: timeout.timeout_login });
    await expect(await mainPage.getErrorMessageText()).toEqual(mainPage.errorMessageText);
});
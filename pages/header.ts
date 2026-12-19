import { Page } from "@playwright/test";

export class Header {
    readonly menuButton; // Menu button
    readonly resetLink; // Reset link in the menu
    readonly shopLogo; // Shop logo
    readonly shoppingCartLink; // Shopping cart icon/link
    readonly shoppingCartBadge; // Shopping cart number of products

    constructor(private readonly page: Page) {
        this.menuButton = page.locator('button', { hasText: 'Open Menu' });
        this.resetLink = page.locator('[data-test="reset-sidebar-link"]');
        this.shopLogo = page.locator('.app_logo');
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
        this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    // Opens the shopping cart page
    async openShoppingCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }

    // Checks the number of products in the shopping cart badge
    async checkNumberOfProductsInCart(expectedCount: number): Promise<void> {
        const badgeText = await this.shoppingCartBadge.textContent();
        const actualCount = badgeText ? parseInt(badgeText) : 0;
    }

    // Retrieves the number of products in the shopping cart badge
    async getCartBadgeCount(): Promise<string | null> {
        return await this.shoppingCartBadge.textContent();
    }

    //resets the shopping cart by clicking the reset link in the menu
    async resetShoppingCart(): Promise<void> {
        await this.menuButton.click();
        await this.resetLink.click();
    }
}
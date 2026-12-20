import { Page } from "@playwright/test";
import { Header } from "./header";
import urls from "../data/all_urls.json";

export class CartPage {
    readonly cartUrl = urls.cartUrl; // Shopping cart page URL
    // Shopping cart page elements
    readonly header: Header; // Header component
    readonly cartItems; // List of items in the shopping cart
    readonly cartItemQuantity; // Locator for the quantity of each cart item
    readonly cartItemLabel; // Locator for the label of each cart item
    readonly cartItemDescribtion; // Locator for the description of each cart item
    readonly cartItemPrice; // Locator for the price of each cart item
    readonly cartItemRemoveButton; // Locator for the remove button of each cart item
    readonly checkoutButton; // Button to proceed to checkout
    readonly continueShoppingButton; // Button to continue shopping

    constructor(page: Page) {
        this.header = new Header(page);
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.cartItemQuantity = page.locator('[data-test="item-quantity"]');
        this.cartItemLabel = this.cartItems.locator('a');
        this.cartItemDescribtion = this.cartItems.locator('[data-test="inventory-item-desc"]');
        this.cartItemPrice = this.cartItems.locator('[data-test="inventory-item-price"]');
        this.cartItemRemoveButton = this.cartItems.getByRole('button', { name: 'Remove' });
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    }

    //Counts the number of items in the shopping cart and returns the count as a number.
    async getCartItemCount(): Promise<number> {
        return await this.cartItems.count();
    }

    // Retrieves the index of a cart item based on its name. If the item is not found, it throws an error.
    async getCartItemIndexByNmame(itemName: string): Promise<number> {
        const itemIndex = await this.cartItemLabel.allTextContents();
        if (!itemIndex.includes(itemName)) {
            throw new Error(`Item with name "${itemName}" not found in the cart.`);
        }
        return itemIndex.findIndex((label) => label === itemName);
    }

    //Gets the details of a cart item based on its index or name. If the item is not found, it throws an error.
    async getCartItemDetails(parameter: number | string): Promise<{ quantity: string | null; label: string | null; description: string | null; price: string | null }> {
        const index: number = typeof parameter === 'string'
            ? await this.getCartItemIndexByNmame(parameter)
            : parameter;
        if (index === -1) {
            throw new Error(`Item with name "${parameter}" not found in the cart.`);
        }
        const quantity = await this.cartItemQuantity.nth(index).textContent();
        const label = await this.cartItemLabel.nth(index).textContent();
        const description = await this.cartItemDescribtion.nth(index).textContent();
        const price = await this.cartItemPrice.nth(index).textContent();
        return { quantity, label, description, price };
    }

    //Removes items from the shopping cart based on provided indexes. If no indexes are provided, removes a random item.
    async removeItemFromCartProductIndex(indexes?: number[]): Promise<void> {
        const itemCount = await this.getCartItemCount();
        if (itemCount === 0) {
            throw new Error('Cannot remove a product from an empty cart.');
        }

        const indexesToRemove = !indexes || indexes.length === 0
            ? [Math.floor(Math.random() * itemCount)]
            : [...new Set(indexes)];

        if (indexesToRemove.some(index => !Number.isInteger(index) || index < 0 || index >= itemCount)) {
            throw new RangeError(`Product index must be between 0 and ${itemCount - 1}.`);
        }

        for (const index of indexesToRemove.sort((first, second) => second - first)) {
            await this.cartItemRemoveButton.nth(index).click();
        }
    }

    //Backs to the inventory page by clicking the "Continue Shopping" button.
    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    //go to checkout
    async goToCheckout():Promise<void>{
        await this.checkoutButton.click();
    }
}
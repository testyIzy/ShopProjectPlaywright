import { Page } from '@playwright/test';
import urls from '../data/all_urls.json';
import { Header } from './header.ts';

export class InventoryItemPage {
    readonly inventoryItemUrl = urls.inventoryItemUrl;// Inventory item page URL, user needs to declare id number
    //Inventory item page elements
    readonly header: Header;// Header component
    readonly backToProductsButton;// Button to navigate back to the inventory page
    // Inventory item details
    readonly itemImage;// Image of the inventory item
    readonly itemName;// Name of the inventory item
    readonly itemDescription;// Description of the inventory item
    readonly itemPrice;// Price of the inventory item
    readonly addToCartButton;// Button to add the inventory item to the shopping cart
    readonly removeFromCartButton;// Button to remove the inventory item from the shopping cart

    constructor(private readonly page: Page) {
        this.header = new Header(page);
        this.backToProductsButton = page.locator('[data-test="back-to-products"]');
        this.itemImage = page.locator('[data-test="item-sauce-labs-backpack-img"]');
        this.itemName = page.locator('[data-test="inventory-item-name"]');
        this.itemDescription = page.locator('[data-test="inventory-item-desc"]');
        this.itemPrice = page.locator('[data-test="inventory-item-price"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.removeFromCartButton = page.locator('[data-test="remove"]');
    }


    // Opens the inventory item page by appending the provided item ID to the base URL
    async open(itemId: number | string): Promise<void> {
        await this.page.goto(`${this.inventoryItemUrl}${itemId}`);
    }

    // Adds the inventory item to the shopping cart
    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    // Removes the inventory item from the shopping cart
    async removeFromCart(): Promise<void> {
        await this.removeFromCartButton.click();
    }

    // Navigates back to the inventory page
    async backToProducts(): Promise<void> {
        await this.backToProductsButton.click();
    }
}

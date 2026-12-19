import { Page } from '@playwright/test';
import url from '../data/all_urls.json';
import timeout from '../data/timeouts.json';
import { Header } from './header.ts';

export class InventoryPage {
    [x: string]: any;
    readonly inventoryUrl = url.inventoryUrl;// Inventory page URL
    // Header component
    readonly header: Header;// Inventory page elements    
    readonly listTitle; // Title of the inventory list
    readonly inventoryList;// Container for the inventory items
    readonly inventoryItem;// Individual inventory items
    readonly inventoryItemName;// Name of the inventory item
    readonly inventoryItemRemoveButton;// Remove button for the inventory item
    readonly sortSelect;// Dropdown for sorting inventory items

    constructor(private readonly page: Page) {
        this.header = new Header(page);
        this.listTitle = page.locator('[data-test="title"]');
        this.inventoryList = page.locator('[data-test="inventory-list"]');
        this.inventoryItem = page.locator('[data-test="inventory-item"]');
        this.inventoryItemName = this.inventoryItem.locator(".inventory_item_name");
        this.inventoryItemRemoveButton = this.inventoryItem.getByRole('button', { name: 'Remove' });
        this.sortSelect = page.locator('[data-test="product-sort-container"]');
    }

    // Opens the inventory page
    async open(): Promise<void> {
        await this.page.goto(this.inventoryUrl);
    }

    // Sorts the inventory items based on the provided option 
    async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
        await this.sortSelect.selectOption(option);
    }

    // Adds an item to the shopping cart based on the provided item name
    async addItemToCart(itemName: string): Promise<void> {
        const item = this.inventoryItem.filter({ hasText: itemName });
        await item.getByRole('button', { name: 'Add to cart' }).click();
    }

    // Removes an item from the shopping cart based on the provided item name
    async removeItemFromCart(itemName: string): Promise<void> {
        const item = this.inventoryItem.filter({ hasText: itemName });
        await this.inventoryItemRemoveButton.click();
    }

    //Adds many items to cart
    async addMultipleItemsToCart(itemNumbers: number): Promise<string[]> {
        await this.inventoryItem.first().waitFor({ state: 'visible' });
        const allItems = await this.inventoryItemName.allTextContents();
        const selectedIndexes: number[] = [];
        const selectedNames: string[] = [];
        const numberToAdd = Math.min(itemNumbers, allItems.length);
        while (selectedIndexes.length < numberToAdd) {
            const randomIndex = Math.floor(Math.random() * allItems.length);
            if (!selectedIndexes.includes(randomIndex)) {
                selectedIndexes.push(randomIndex);
            }
        }
        for (const index of selectedIndexes) {
            const itemName = allItems[index];
            selectedNames.push(itemName);
            await this.addItemToCart(itemName);
        }
        return selectedNames;
    }

    //Opens shopping cart page by clicking on the shopping cart icon in the header
    async clickOnShoppingCart(): Promise<void> {
        await this.header.openShoppingCart();
    }

    //Removes many items from inventory page
    async removeItemFromCartOnProductList(numberOfProductsToRemove: number): Promise<void> {
        await this.inventoryItem.first().waitFor({ state: 'visible' });
        for (let i = 0; i < numberOfProductsToRemove; i++) {
            let numberItemAdded = await this.inventoryItemRemoveButton.count();
            if (numberItemAdded === 0) {
                throw new Error('Cannot remove a product as no product added.');
            }
            const randomIndex = Math.floor(Math.random() * numberItemAdded);
            await this.inventoryItemRemoveButton.nth(randomIndex).click();
        }
    }
}

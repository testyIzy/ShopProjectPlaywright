import { test, expect } from '../../fixtures/shoppingCart.fixture.ts';
import { InventoryPage } from '../../pages/inventoryPage.ts';
import { CartPage } from '../../pages/cart.ts';
import urls from '../../data/all_urls.json';

test.describe('Shopping Tests', { tag: ['@shopping-list', '@shopping-cart'] }, () => {
    test('Add one product to shopping cart', { tag: ['@shopping-cart-one-product'] },
        async ({ cleanedShoppingCartPage }) => {
            const productName = 'Sauce Labs Fleece Jacket';
            const inventoryPage = new InventoryPage(cleanedShoppingCartPage);

            await test.step('The customer is on the product list', async () => {
                await expect(cleanedShoppingCartPage).toHaveURL(inventoryPage.inventoryUrl);
            });

            await test.step(`The customer adds "${productName}" to the cart`, async () => {
                await inventoryPage.addItemToCart(productName);
                await expect(inventoryPage.header.shoppingCartBadge).toHaveText('1');
            });

            const cartPage = new CartPage(cleanedShoppingCartPage);
            await test.step('The customer opens the shopping cart', async () => {
                await inventoryPage.clickOnShoppingCart();
                await expect(cleanedShoppingCartPage).toHaveURL(urls.cartUrl);
            });

            await test.step('The cart contains one unit of the selected product', async () => {
                await expect(cartPage.cartItems).toHaveCount(1);
                const itemDetails = await cartPage.getCartItemDetails(productName);
                expect(itemDetails.label).toBe(productName);
                expect(itemDetails.quantity).toBe('1');
            });
        });

    test('Add more products to shopping cart', { tag: ['@shopping-cart-many-products'] },
        async ({ cleanedShoppingCartPage }) => {
            const inventoryPage = new InventoryPage(cleanedShoppingCartPage);
            const cartPage = new CartPage(cleanedShoppingCartPage);

            await test.step('The customer is on the product list', async () => {
                await expect(cleanedShoppingCartPage).toHaveURL(inventoryPage.inventoryUrl);
            });

            const selectedProducts = await test.step('The customer adds three different products to the cart', async () => {
                const products = await inventoryPage.addMultipleItemsToCart(3);
                await expect(inventoryPage.header.shoppingCartBadge).toHaveText('3');
                return products;
            });

            await test.step('The customer opens the shopping cart', async () => {
                await inventoryPage.clickOnShoppingCart();
                await expect(cleanedShoppingCartPage).toHaveURL(urls.cartUrl);
            });

            await test.step('The cart contains each selected product once', async () => {
                await expect(cartPage.cartItems).toHaveCount(selectedProducts.length);
                for (const productName of selectedProducts) {
                    const details = await cartPage.getCartItemDetails(productName);
                    expect(details.label).toBe(productName);
                    expect(details.quantity).toBe('1');
                }
            });
        });
});
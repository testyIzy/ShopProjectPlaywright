import { InventoryPage } from "../../pages/inventoryPage";
import { test, expect } from '../../fixtures/shoppingCart.fixture.ts';
import { CartPage } from "../../pages/cart.ts";

test.describe('Change Cart Tests - remove', { tag: ['@change-shopping-cart-remove','@shopping-cart','@shopping-cart-remove'] }, () => {
    test('Remove products from shopping cart',
        async ({ cleanedShoppingCartPage }) => {
            const inventoryPage = new InventoryPage(cleanedShoppingCartPage);
            const cartPage = new CartPage(cleanedShoppingCartPage);
            await test.step('The customer is on the product list', async () => {
                await expect(cleanedShoppingCartPage).toHaveURL(inventoryPage.inventoryUrl);
            });

            await test.step('The customer adds three different products to the cart', async () => {
                await inventoryPage.addMultipleItemsToCart(3);
                await expect(inventoryPage.header.shoppingCartBadge).toHaveText('3');
            });

            await test.step('The customer opens the shopping cart', async () => {
                await inventoryPage.clickOnShoppingCart();
                await expect(cleanedShoppingCartPage).toHaveURL(cartPage.cartUrl);
            });

            await test.step('The customer removes selected products from the cart', async () => {
                await cartPage.removeItemFromCartProductIndex([2, 0]);
            });

            await test.step('One product remains in the cart', async () => {
                await expect(cartPage.cartItems).toHaveCount(1);
            });

            await test.step('The customer removes the remaining product from the cart', async () => {
                await cartPage.removeItemFromCartProductIndex();
            });

            await test.step('The cart is empty', async () => {
                await expect(cartPage.cartItems).toHaveCount(0);
            });
        });

    test('Remove products from shopping cart on product list', { tag: ['@shopping-list'] },
        async ({ cleanedShoppingCartPage }) => {
            const inventoryPage = new InventoryPage(cleanedShoppingCartPage);
            const cartPage = new CartPage(cleanedShoppingCartPage);
            await test.step('The customer is on the product list', async () => {
                await expect(cleanedShoppingCartPage).toHaveURL(inventoryPage.inventoryUrl);
            });

            await test.step('The customer adds five different products to the cart', async () => {
                await inventoryPage.addMultipleItemsToCart(5);
                await expect(inventoryPage.header.shoppingCartBadge).toHaveText('5');
            });

            await test.step('The customer opens the shopping cart', async () => {
                await inventoryPage.clickOnShoppingCart();
                await expect(cleanedShoppingCartPage).toHaveURL(cartPage.cartUrl);
            });

            await test.step('The customer verifies the cart contains 5 products', async () => {
                await expect(cartPage.cartItems).toHaveCount(5);
            });

            await test.step('The customer backs to the product list', async () => {
                await cartPage.continueShopping();
                await expect(cleanedShoppingCartPage).toHaveURL(inventoryPage.inventoryUrl);
            });

            await test.step('The customer removes 3 products from the cart', async () => {
                await inventoryPage.removeItemFromCartOnProductList(3);
            });

            await test.step('The customer verifies number of products on cart badge', async () => {
                await expect(inventoryPage.header.shoppingCartBadge).toHaveText('2');
            });

            await test.step('The customer opens the shopping cart', async () => {
                await inventoryPage.clickOnShoppingCart();
                await expect(cleanedShoppingCartPage).toHaveURL(cartPage.cartUrl);
            });

            await test.step('The customer verifies the cart contains 2 products', async () => {
                await expect(cartPage.cartItems).toHaveCount(2);
            });
            
            await test.step('The customer verifies number of products on cart badge', async () => {
                await expect(cartPage.header.shoppingCartBadge).toHaveText('2');
            });
        }                                                                                                                                                           
    );
})
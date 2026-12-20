import { InventoryPage } from "../../pages/inventoryPage.ts";
import { test, expect } from '../../fixtures/shoppingCart.fixture.ts';
import { CartPage } from "../../pages/cart.ts";
import urls from "../../data/all_urls.json";
import messages from "../../data/messages.json";
import { CheckoutStepOnePage } from "../../pages/checkoutStepOnePage.ts";
import { CheckoutStepTwoPage } from "../../pages/checkoutStepTwoPage.ts";
import { CheckoutCompletePage } from "../../pages/checkoutCompletePage.ts";

const examples = [
    { numberOfProduct: 1, firstName: 'Adam', lastName: 'Wiśniewski', postalCode: '91-115' },
    { numberOfProduct: 3, firstName: 'Anna', lastName: 'Kowalska', postalCode: '00-001' },
];

for (const { numberOfProduct, firstName, lastName, postalCode } of examples) {
    test(`Filling in checkout page - correct data - ${numberOfProduct} product(s)`, { tag: ['@checkout-steps', '@order_confirmed'] },
        async ({ cleanedShoppingCartPage }) => {
            const inventoryPage = new InventoryPage(cleanedShoppingCartPage);
            const productName = 'Sauce Labs Fleece Jacket';

            await test.step('The customer is on the product list', async () => {
                await expect(cleanedShoppingCartPage).toHaveURL(inventoryPage.inventoryUrl);
            });

            await test.step(`The customer adds ${numberOfProduct} product(s) to the cart`, async () => {
                await inventoryPage.addMultipleItemsToCart(numberOfProduct);
            });

            const cartPage = new CartPage(cleanedShoppingCartPage);
            await test.step('The customer opens the shopping cart', async () => {
                await inventoryPage.clickOnShoppingCart();
                await expect(cleanedShoppingCartPage).toHaveURL(urls.cartUrl);
            });

            await test.step('The customer goes to checkout page step one', async () => {
                await cartPage.goToCheckout();
                await expect(cleanedShoppingCartPage).toHaveURL(urls.checkoutStepOneUrl);
            });

            const checkoutPageStepOne = new CheckoutStepOnePage(cleanedShoppingCartPage);
            await test.step('The customer fills in data on fisrt checkout step and clicks Continue', async () => {
                await checkoutPageStepOne.fillCustomerInformation('Adam', 'Wiśniewski', '91-115');
                expect(checkoutPageStepOne.errorMessage).not.toBeVisible();
                await checkoutPageStepOne.continueToOverview();
                await expect(cleanedShoppingCartPage).toHaveURL(urls.checkoutStepTwoUrl);
            });

            const checkoutPageStepTwo = new CheckoutStepTwoPage(cleanedShoppingCartPage);
            await test.step('Veryfing subtotal sum', async () => {
                const numericSubtotal = checkoutPageStepTwo.removeCurrency(await checkoutPageStepTwo.getPrice(checkoutPageStepTwo.subtotal));
                const tax = checkoutPageStepTwo.removeCurrency(await checkoutPageStepTwo.getPrice(checkoutPageStepTwo.tax));
                const totalAmount = checkoutPageStepTwo.removeCurrency(await checkoutPageStepTwo.getPrice(checkoutPageStepTwo.total));
                const sumWithNoTax=await checkoutPageStepTwo.calculateTotalSum();

                expect(sumWithNoTax).toBe(numericSubtotal);
                expect(checkoutPageStepTwo.calculateTax(sumWithNoTax)).toBe(tax);
                expect(checkoutPageStepTwo.calculateTotalAmount(sumWithNoTax)).toBe(totalAmount)
            });

            const checkoutCompletePage = new CheckoutCompletePage(cleanedShoppingCartPage);
            await test.step('The customer completes the order', async () => {
                await checkoutPageStepTwo.finishCheckout();
                await expect(cleanedShoppingCartPage).toHaveURL(checkoutCompletePage.checkoutCompleteUrl);
                await expect(checkoutCompletePage.completeHeader).toHaveText(messages.infoMessage.order_completed);
                await expect(checkoutCompletePage.completeText).toBeVisible();
                await expect(checkoutCompletePage.completeText).toHaveText(messages.infoMessage.order_completed_description);
                await expect(checkoutCompletePage.backToProductsButton).toBeVisible();
            });
        })
}

import { InventoryPage } from "../../pages/inventoryPage";
import { test, expect } from '../../fixtures/shoppingCart.fixture.ts';
import { CartPage } from "../../pages/cart.ts";
import urls from "../../data/all_urls.json"
import { CheckoutStepOnePage } from "../../pages/checkoutStepOnePage.ts";
import { CheckoutStepTwoPage } from "../../pages/checkoutStepTwoPage.ts";

const examples = [
    { numberOfProduct: 1, firstName: 'Adam', lastName: 'Wiśniewski', postalCode: '91-115' },
    { numberOfProduct: 3, firstName: 'Anna', lastName: 'Kowalska', postalCode: '00-001' },
];

for(const{numberOfProduct, firstName,lastName,postalCode}of examples){
test(`Filling in checkout page - correct data - ${numberOfProduct} product(s)`, { tag: ['@checkout-step-1'] },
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
            const numericSubtotal = checkoutPageStepTwo.removeCurrency(await checkoutPageStepTwo.getSubtotal())
            expect(await checkoutPageStepTwo.calculateTotalSum()).toBe(numericSubtotal)
        });
    })
}

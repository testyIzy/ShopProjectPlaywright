import { Locator, Page } from '@playwright/test';
import urls from '../data/all_urls.json';
import { Header } from './header.ts';
import { StringHelper } from '../utils/stringHelper.ts';
import constance from '../data/testdata_constance.json'

export class CheckoutStepTwoPage {
    readonly checkoutStepTwoUrl = urls.checkoutStepTwoUrl;
    readonly header: Header;
    readonly title;
    readonly summaryItems;
    readonly summaryItemQuantity;
    readonly summaryItemPrice;
    readonly paymentInformation;
    readonly shippingInformation;
    readonly subtotal;
    readonly tax;
    readonly total;
    readonly cancelButton;
    readonly finishButton;

    constructor(private readonly page: Page) {
        this.header = new Header(page);
        this.title = page.locator('[data-test="title"]');
        this.summaryItems = page.locator('[data-test="inventory-item"]');
        this.summaryItemQuantity = this.summaryItems.locator('[data-test="item-quantity"]');
        this.summaryItemPrice = this.summaryItems.locator('[data-test="inventory-item-price"]');
        this.paymentInformation = page.locator('[data-test="payment-info-value"]');
        this.shippingInformation = page.locator('[data-test="shipping-info-value"]');
        this.subtotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.finishButton = page.locator('[data-test="finish"]');
    }

    //Counts number of added products
    async getSummaryItemCount(): Promise<number> {
        return await this.summaryItems.count();
    }

    //Cancles step two of checkout
    async cancelCheckout(): Promise<void> {
        await this.cancelButton.click();
    }

    //Clicks finish 
    async finishCheckout(): Promise<void> {
        await this.finishButton.click();
    }

    //Calculates sum of added products
    async calculateTotalSum(): Promise<number> {
        const stringHelper = new StringHelper();
        const allPrices = await this.summaryItemPrice.allTextContents();
        let sum = 0;
        for (const price of allPrices) {
            sum = sum + stringHelper.removeCurrency(price);
        }
        return sum
    }

    //Gets price value from expression
    async getPrice(locator: Locator): Promise<string> {
        const value = await locator.textContent();
        if (!value) {
            return '';
        }

        const separatorIndex = value.indexOf(':');
        return separatorIndex >= 0
            ? value.slice(separatorIndex + 1).trim()
            : value.trim();
    }

    //Removes currency 
    removeCurrency(expression: string): number {
        const stringHelper = new StringHelper();
        return stringHelper.removeCurrency(expression)
    }

    //Calculates tax
    calculateTax(amount: number): number {
        return Math.round((amount * constance.tax + Number.EPSILON) * 100) / 100
    }

    //Calculates total
    calculateTotalAmount(amount: number): number {
        return Math.round((amount + this.calculateTax(amount) + Number.EPSILON) * 100) / 100
    }

}
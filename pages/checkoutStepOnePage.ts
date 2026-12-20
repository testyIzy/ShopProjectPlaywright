import { Page } from '@playwright/test';
import urls from '../data/all_urls.json';
import { Header } from './header.ts';

export class CheckoutStepOnePage {
    readonly checkoutStepOneUrl = urls.checkoutStepOneUrl;
    readonly header: Header;
    readonly firstNameInput;
    readonly lastNameInput;
    readonly postalCodeInput;
    readonly cancelButton;
    readonly continueButton;
    readonly errorMessage;

    constructor(private readonly page: Page) {
        this.header = new Header(page);
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    //Fills in data on first step of checkout
    async fillCustomerInformation(
        firstName: string,
        lastName: string,
        postalCode: string,
    ): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    //Goes to next checkout step
    async continueToOverview(): Promise<void> {
        await this.continueButton.click();
    }

    //Cancels first step checkout
    async cancelCheckout(): Promise<void> {
        await this.cancelButton.click();
    }
}
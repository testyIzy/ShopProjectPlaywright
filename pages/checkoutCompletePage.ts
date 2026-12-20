import { Page } from '@playwright/test';
import urls from '../data/all_urls.json';
import { Header } from './header.ts';

export class CheckoutCompletePage {
    readonly checkoutCompleteUrl = urls.checkoutCompleteUrl;
    readonly header: Header;
    readonly title;
    readonly completeHeader;
    readonly completeText;
    readonly ponyExpressImage;
    readonly backToProductsButton;

    constructor(private readonly page: Page) {
        this.header = new Header(page);
        this.title = page.locator('[data-test="title"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.completeText = page.locator('[data-test="complete-text"]');
        this.ponyExpressImage = page.locator('[data-test="pony-express"]');
        this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    }

    async backToProducts(): Promise<void> {
        await this.backToProductsButton.click();
    }
}

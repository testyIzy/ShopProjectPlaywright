import { Page } from '@playwright/test';
import urls from '../data/all_urls.json';
import messages from '../data/messages.json';

export class MainPage {
  readonly homeUrl = urls.mainUrl;// Main page URL
  // Main page elements
  readonly logo; // Logo element
  readonly usernameInput; // Username input field
  readonly passwordInput; // Password input field
  readonly loginButton; // Login button
  readonly error; // Error message container
  readonly errorMessageText = messages.errorMessage.locked_out_user;// Expected error message text for locked out user

  constructor(private readonly page: Page) {
    this.logo = page.locator('.login_logo');
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.error = page.locator('[data-test="error"]');
  }

  // Opens the main page by url
  async open(): Promise<void> {
    await this.page.goto(this.homeUrl);
  }

  // Performs login action with provided username and password
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Retrieves the text content of the error message
  async getErrorMessageText(): Promise<string | null> {
    return await this.error.textContent();
  }
}
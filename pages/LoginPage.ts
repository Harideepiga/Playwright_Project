import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  readonly headerMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.locator('#email_field');
    this.password = page.locator('#password_field');
    this.loginButton = page.locator('button', { hasText: 'Login to Account' });
    this.logoutButton = page.locator('text=Logout');
    this.headerMessage = page.locator('.card-header');
  }

  async gotoLoginPage() {
    await this.page.goto('https://selenium-prd.firebaseapp.com/');
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async assertLoginSuccess() {
    await expect(this.logoutButton).toBeVisible();
  }

  async assertLoginFailed() {
    await expect(this.headerMessage).toContainText('Invalid email or password');
  }
}
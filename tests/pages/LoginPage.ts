/**
 * Login Page Object
 * 
 * This page object represents the login page of the application.
 * It demonstrates the Page Object Model (POM) pattern with:
 * - Locator definitions
 * - Page-specific methods
 * - Reusable interactions
 * - Clear separation of concerns
 * 
 * Usage:
 *   const loginPage = new LoginPage(page);
 *   await loginPage.login('user@example.com', 'password');
 *   await loginPage.assertLoginSuccess();
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page class extending BasePage
 * Provides methods for interacting with login page elements
 */
export class LoginPage extends BasePage {
  /**
   * Username input field locator
   * @readonly
   */
  readonly usernameInput: Locator = this.page.locator('input[name="username"], input[type="email"]');

  /**
   * Password input field locator
   * @readonly
   */
  readonly passwordInput: Locator = this.page.locator('input[name="password"], input[type="password"]');

  /**
   * Login button locator
   * @readonly
   */
  readonly loginButton: Locator = this.page.locator('button:has-text("Login"), button[type="submit"]');

  /**
   * Remember me checkbox locator
   * @readonly
   */
  readonly rememberMeCheckbox: Locator = this.page.locator('input[type="checkbox"]');

  /**
   * Forgot password link locator
   * @readonly
   */
  readonly forgotPasswordLink: Locator = this.page.locator('a:has-text("Forgot Password")');

  /**
   * Sign up link locator
   * @readonly
   */
  readonly signUpLink: Locator = this.page.locator('a:has-text("Sign Up"), a:has-text("Register")');

  /**
   * Error message locator
   * @readonly
   */
  readonly errorMessage: Locator = this.page.locator('.error-message, .alert-danger, [role="alert"]');

  /**
   * Success message locator
   * @readonly
   */
  readonly successMessage: Locator = this.page.locator('.success-message, .alert-success');

  /**
   * Loading spinner locator
   * @readonly
   */
  readonly loadingSpinner: Locator = this.page.locator('.spinner, .loader, [role="progressbar"]');

  /**
   * Constructor for LoginPage
   * 
   * @param page - Playwright Page instance
   * @param environmentName - Optional environment name
   */
  constructor(page: Page, environmentName: string = 'staging') {
    super(page, environmentName);
  }

  /**
   * Navigate to login page
   * 
   * @example
   * await loginPage.navigateToLoginPage();
   */
  async navigateToLoginPage(): Promise<void> {
    console.log('[LoginPage] Navigating to login page');
    await this.goto('/login');
    await this.waitForElement(this.usernameInput);
  }

  /**
   * Perform login with username and password
   * 
   * @param username - Username or email
   * @param password - Password
   * @param rememberMe - Optional: remember me checkbox
   * 
   * @example
   * await loginPage.login('user@example.com', 'password');
   * await loginPage.login('user@example.com', 'password', true);
   */
  async login(username: string, password: string, rememberMe: boolean = false): Promise<void> {
    console.log(`[LoginPage] Logging in with username: ${username}`);

    // Fill username
    await this.fill(this.usernameInput, username);

    // Fill password
    await this.fill(this.passwordInput, password);

    // Check remember me if requested
    if (rememberMe) {
      console.log('[LoginPage] Checking remember me checkbox');
      await this.click(this.rememberMeCheckbox);
    }

    // Click login button
    await this.click(this.loginButton);

    // Wait for loading to complete
    await this.waitForElementToDisappear(this.loadingSpinner);
  }

  /**
   * Perform login with test user credentials
   * 
   * @example
   * await loginPage.loginWithTestUser();
   */
  async loginWithTestUser(): Promise<void> {
    console.log('[LoginPage] Logging in with test user');
    await this.login(this.env.credentials.username, this.env.credentials.password);
  }

  /**
   * Check if login was successful
   * 
   * @returns true if login was successful
   * 
   * @example
   * const isLoggedIn = await loginPage.isLoginSuccessful();
   * expect(isLoggedIn).toBe(true);
   */
  async isLoginSuccessful(): Promise<boolean> {
    console.log('[LoginPage] Checking if login was successful');

    try {
      // Check if redirected to dashboard
      await this.waitForURL('/dashboard', 5000);
      return true;
    } catch {
      // Check if error message is displayed
      const hasError = await this.isVisible(this.errorMessage);
      return !hasError;
    }
  }

  /**
   * Assert login was successful
   * 
   * @example
   * await loginPage.assertLoginSuccess();
   */
  async assertLoginSuccess(): Promise<void> {
    console.log('[LoginPage] Asserting login success');
    await this.waitForURL('/dashboard');
  }

  /**
   * Assert login failed with error message
   * 
   * @param expectedMessage - Expected error message (optional)
   * 
   * @example
   * await loginPage.assertLoginFailed();
   * await loginPage.assertLoginFailed('Invalid credentials');
   */
  async assertLoginFailed(expectedMessage?: string): Promise<void> {
    console.log('[LoginPage] Asserting login failed');
    await this.assertVisible(this.errorMessage);

    if (expectedMessage) {
      await this.assertText(this.errorMessage, expectedMessage);
    }
  }

  /**
   * Get error message text
   * 
   * @returns Error message text
   * 
   * @example
   * const error = await loginPage.getErrorMessage();
   * console.log(error);
   */
  async getErrorMessage(): Promise<string> {
    console.log('[LoginPage] Getting error message');
    return await this.getText(this.errorMessage);
  }

  /**
   * Click forgot password link
   * 
   * @example
   * await loginPage.clickForgotPassword();
   */
  async clickForgotPassword(): Promise<void> {
    console.log('[LoginPage] Clicking forgot password link');
    await this.click(this.forgotPasswordLink);
  }

  /**
   * Click sign up link
   * 
   * @example
   * await loginPage.clickSignUp();
   */
  async clickSignUp(): Promise<void> {
    console.log('[LoginPage] Clicking sign up link');
    await this.click(this.signUpLink);
  }

  /**
   * Check if remember me checkbox is checked
   * 
   * @returns true if checked
   * 
   * @example
   * const isRemembered = await loginPage.isRememberMeChecked();
   */
  async isRememberMeChecked(): Promise<boolean> {
    console.log('[LoginPage] Checking if remember me is checked');
    return await this.isChecked(this.rememberMeCheckbox);
  }

  /**
   * Get username input value
   * 
   * @returns Username input value
   * 
   * @example
   * const username = await loginPage.getUsernameValue();
   */
  async getUsernameValue(): Promise<string | null> {
    console.log('[LoginPage] Getting username input value');
    return await this.getAttribute(this.usernameInput, 'value');
  }

  /**
   * Clear all input fields
   * 
   * @example
   * await loginPage.clearAllInputs();
   */
  async clearAllInputs(): Promise<void> {
    console.log('[LoginPage] Clearing all input fields');
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Verify login page elements are visible
   * 
   * @example
   * await loginPage.verifyPageElements();
   */
  async verifyPageElements(): Promise<void> {
    console.log('[LoginPage] Verifying page elements');
    await this.assertVisible(this.usernameInput, 'Username input should be visible');
    await this.assertVisible(this.passwordInput, 'Password input should be visible');
    await this.assertVisible(this.loginButton, 'Login button should be visible');
  }

  /**
   * Check if login button is enabled
   * 
   * @returns true if login button is enabled
   * 
   * @example
   * const isEnabled = await loginPage.isLoginButtonEnabled();
   */
  async isLoginButtonEnabled(): Promise<boolean> {
    console.log('[LoginPage] Checking if login button is enabled');
    return await this.isEnabled(this.loginButton);
  }

  /**
   * Perform login and wait for dashboard
   * 
   * @param username - Username or email
   * @param password - Password
   * 
   * @example
   * await loginPage.loginAndWaitForDashboard('user@example.com', 'password');
   */
  async loginAndWaitForDashboard(username: string, password: string): Promise<void> {
    console.log('[LoginPage] Logging in and waiting for dashboard');
    await this.login(username, password);
    await this.waitForURL('/dashboard', this.env.timeouts.long);
  }

  /**
   * Take screenshot of login page
   * 
   * @param filename - Screenshot filename
   * 
   * @example
   * await loginPage.takeLoginPageScreenshot('login-page');
   */
  async takeLoginPageScreenshot(filename: string = 'login-page'): Promise<void> {
    console.log('[LoginPage] Taking login page screenshot');
    await this.takeScreenshot(filename);
  }
}

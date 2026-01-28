/**
 * Base Page Class
 * 
 * This is the foundation class for all page objects in the framework.
 * It provides common methods, utilities, and locators that are used across
 * multiple pages. Implements the Page Object Model (POM) pattern.
 * 
 * Features:
 * - Common element interactions (click, fill, wait, etc.)
 * - Assertion helpers
 * - Navigation utilities
 * - Screenshot and logging capabilities
 * - Error handling and retry logic
 * 
 * Usage:
 *   class LoginPage extends BasePage {
 *     readonly usernameInput = this.page.locator('input[name="username"]');
 *     
 *     async login(username: string, password: string) {
 *       await this.fill(this.usernameInput, username);
 *     }
 *   }
 */

import { Page, Locator, expect } from '@playwright/test';
import { EnvironmentConfig, getEnvironmentConfig } from '../config/environments';

/**
 * Base Page class providing common functionality for all page objects
 */
export class BasePage {
  /**
   * Playwright Page object
   * @protected
   */
  protected page: Page;

  /**
   * Current environment configuration
   * @protected
   */
  protected env: EnvironmentConfig;

  /**
   * Constructor for BasePage
   * 
   * @param page - Playwright Page instance
   * @param environmentName - Optional environment name (defaults to 'staging')
   */
  constructor(page: Page, environmentName: string = 'staging') {
    this.page = page;
    this.env = getEnvironmentConfig(environmentName);
  }

  /**
   * Navigate to a specific URL
   * 
   * @param url - URL to navigate to (relative or absolute)
   * @param waitUntil - Wait condition ('load', 'domcontentloaded', 'networkidle')
   * 
   * @example
   * await page.goto('/login');
   * await page.goto('https://example.com', 'networkidle');
   */
  async goto(url: string, waitUntil: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    const fullUrl = url.startsWith('http') ? url : `${this.env.baseUrl}${url}`;
    console.log(`[Navigation] Going to: ${fullUrl}`);
    await this.page.goto(fullUrl, { waitUntil });
  }

  /**
   * Click on an element
   * 
   * @param locator - Element to click
   * @param options - Click options (button, clickCount, delay, force, etc.)
   * 
   * @example
   * await page.click(loginButton);
   * await page.click(submitButton, { force: true });
   */
  async click(locator: Locator, options?: any): Promise<void> {
    console.log(`[Click] Clicking element: ${locator}`);
    await locator.click(options);
  }

  /**
   * Fill an input field with text
   * 
   * @param locator - Input element to fill
   * @param text - Text to enter
   * @param options - Fill options (delay, etc.)
   * 
   * @example
   * await page.fill(usernameInput, 'testuser');
   * await page.fill(passwordInput, 'password123', { delay: 50 });
   */
  async fill(locator: Locator, text: string, options?: any): Promise<void> {
    console.log(`[Fill] Filling element with text: ${text}`);
    await locator.fill(text, options);
  }

  /**
   * Type text character by character (slower than fill)
   * Useful for testing autocomplete or real-time validation
   * 
   * @param locator - Element to type into
   * @param text - Text to type
   * @param options - Type options (delay, etc.)
   * 
   * @example
   * await page.type(searchInput, 'playwright', { delay: 100 });
   */
  async type(locator: Locator, text: string, options?: any): Promise<void> {
    console.log(`[Type] Typing text: ${text}`);
    await locator.type(text, options);
  }

  /**
   * Get text content of an element
   * 
   * @param locator - Element to get text from
   * @returns Text content
   * 
   * @example
   * const message = await page.getText(successMessage);
   * expect(message).toBe('Login successful');
   */
  async getText(locator: Locator): Promise<string> {
    console.log(`[GetText] Getting text from element`);
    return await locator.textContent() || '';
  }

  /**
   * Get attribute value of an element
   * 
   * @param locator - Element to get attribute from
   * @param attributeName - Name of the attribute
   * @returns Attribute value
   * 
   * @example
   * const href = await page.getAttribute(link, 'href');
   * const placeholder = await page.getAttribute(input, 'placeholder');
   */
  async getAttribute(locator: Locator, attributeName: string): Promise<string | null> {
    console.log(`[GetAttribute] Getting attribute "${attributeName}"`);
    return await locator.getAttribute(attributeName);
  }

  /**
   * Check if an element is visible
   * 
   * @param locator - Element to check
   * @returns true if visible, false otherwise
   * 
   * @example
   * const isVisible = await page.isVisible(errorMessage);
   * expect(isVisible).toBe(true);
   */
  async isVisible(locator: Locator): Promise<boolean> {
    console.log(`[IsVisible] Checking if element is visible`);
    return await locator.isVisible();
  }

  /**
   * Check if an element is enabled
   * 
   * @param locator - Element to check
   * @returns true if enabled, false otherwise
   * 
   * @example
   * const isEnabled = await page.isEnabled(submitButton);
   * expect(isEnabled).toBe(true);
   */
  async isEnabled(locator: Locator): Promise<boolean> {
    console.log(`[IsEnabled] Checking if element is enabled`);
    return await locator.isEnabled();
  }

  /**
   * Check if an element is checked (for checkboxes and radio buttons)
   * 
   * @param locator - Element to check
   * @returns true if checked, false otherwise
   * 
   * @example
   * const isChecked = await page.isChecked(rememberMeCheckbox);
   * expect(isChecked).toBe(false);
   */
  async isChecked(locator: Locator): Promise<boolean> {
    console.log(`[IsChecked] Checking if element is checked`);
    return await locator.isChecked();
  }

  /**
   * Wait for an element to be visible
   * 
   * @param locator - Element to wait for
   * @param timeout - Maximum wait time in milliseconds
   * 
   * @example
   * await page.waitForElement(successMessage, 5000);
   */
  async waitForElement(locator: Locator, timeout: number = this.env.timeouts.medium): Promise<void> {
    console.log(`[WaitForElement] Waiting for element (timeout: ${timeout}ms)`);
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for an element to disappear
   * 
   * @param locator - Element to wait for
   * @param timeout - Maximum wait time in milliseconds
   * 
   * @example
   * await page.waitForElementToDisappear(loadingSpinner, 5000);
   */
  async waitForElementToDisappear(locator: Locator, timeout: number = this.env.timeouts.medium): Promise<void> {
    console.log(`[WaitForElementToDisappear] Waiting for element to disappear (timeout: ${timeout}ms)`);
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for a specific URL
   * 
   * @param urlPattern - URL pattern to match (string or regex)
   * @param timeout - Maximum wait time in milliseconds
   * 
   * @example
   * await page.waitForURL('/dashboard');
   * await page.waitForURL(/\/user\/\d+/);
   */
  async waitForURL(urlPattern: string | RegExp, timeout: number = this.env.timeouts.medium): Promise<void> {
    console.log(`[WaitForURL] Waiting for URL: ${urlPattern}`);
    await this.page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Take a screenshot of the page
   * 
   * @param filename - Name of the screenshot file
   * @param path - Optional path to save screenshot
   * 
   * @example
   * await page.takeScreenshot('login-page');
   * await page.takeScreenshot('error', 'screenshots/errors');
   */
  async takeScreenshot(filename: string, path: string = 'test-results/screenshots'): Promise<void> {
    console.log(`[Screenshot] Taking screenshot: ${filename}`);
    await this.page.screenshot({ path: `${path}/${filename}.png` });
  }

  /**
   * Get the current page URL
   * 
   * @returns Current URL
   * 
   * @example
   * const url = await page.getCurrentURL();
   * expect(url).toContain('/dashboard');
   */
  async getCurrentURL(): Promise<string> {
    console.log(`[GetURL] Getting current URL`);
    return this.page.url();
  }

  /**
   * Get the page title
   * 
   * @returns Page title
   * 
   * @example
   * const title = await page.getPageTitle();
   * expect(title).toBe('Login - My App');
   */
  async getPageTitle(): Promise<string> {
    console.log(`[GetTitle] Getting page title`);
    return await this.page.title();
  }

  /**
   * Reload the page
   * 
   * @param waitUntil - Wait condition ('load', 'domcontentloaded', 'networkidle')
   * 
   * @example
   * await page.reload();
   * await page.reload('networkidle');
   */
  async reload(waitUntil: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    console.log(`[Reload] Reloading page`);
    await this.page.reload({ waitUntil });
  }

  /**
   * Go back in browser history
   * 
   * @example
   * await page.goBack();
   */
  async goBack(): Promise<void> {
    console.log(`[GoBack] Going back in history`);
    await this.page.goBack();
  }

  /**
   * Go forward in browser history
   * 
   * @example
   * await page.goForward();
   */
  async goForward(): Promise<void> {
    console.log(`[GoForward] Going forward in history`);
    await this.page.goForward();
  }

  /**
   * Accept browser alert/dialog
   * 
   * @example
   * await page.acceptAlert();
   */
  async acceptAlert(): Promise<void> {
    console.log(`[AcceptAlert] Accepting alert dialog`);
    this.page.once('dialog', dialog => dialog.accept());
  }

  /**
   * Dismiss browser alert/dialog
   * 
   * @example
   * await page.dismissAlert();
   */
  async dismissAlert(): Promise<void> {
    console.log(`[DismissAlert] Dismissing alert dialog`);
    this.page.once('dialog', dialog => dialog.dismiss());
  }

  /**
   * Press a keyboard key
   * 
   * @param key - Key to press (e.g., 'Enter', 'Escape', 'Tab')
   * 
   * @example
   * await page.pressKey('Enter');
   * await page.pressKey('Escape');
   */
  async pressKey(key: string): Promise<void> {
    console.log(`[PressKey] Pressing key: ${key}`);
    await this.page.keyboard.press(key);
  }

  /**
   * Scroll to an element
   * 
   * @param locator - Element to scroll to
   * 
   * @example
   * await page.scrollToElement(bottomSection);
   */
  async scrollToElement(locator: Locator): Promise<void> {
    console.log(`[ScrollToElement] Scrolling to element`);
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Scroll page to top
   * 
   * @example
   * await page.scrollToTop();
   */
  async scrollToTop(): Promise<void> {
    console.log(`[ScrollToTop] Scrolling to top`);
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  /**
   * Scroll page to bottom
   * 
   * @example
   * await page.scrollToBottom();
   */
  async scrollToBottom(): Promise<void> {
    console.log(`[ScrollToBottom] Scrolling to bottom`);
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  /**
   * Get count of elements matching a locator
   * 
   * @param locator - Locator to count
   * @returns Number of matching elements
   * 
   * @example
   * const itemCount = await page.getElementCount(tableRows);
   * expect(itemCount).toBe(10);
   */
  async getElementCount(locator: Locator): Promise<number> {
    console.log(`[GetElementCount] Counting elements`);
    return await locator.count();
  }

  /**
   * Assert that an element is visible
   * 
   * @param locator - Element to assert
   * @param message - Optional assertion message
   * 
   * @example
   * await page.assertVisible(successMessage);
   * await page.assertVisible(errorMessage, 'Error message should be visible');
   */
  async assertVisible(locator: Locator, message?: string): Promise<void> {
    console.log(`[AssertVisible] Asserting element is visible`);
    await expect(locator).toBeVisible();
  }

  /**
   * Assert that an element is hidden
   * 
   * @param locator - Element to assert
   * @param message - Optional assertion message
   * 
   * @example
   * await page.assertHidden(errorMessage);
   */
  async assertHidden(locator: Locator, message?: string): Promise<void> {
    console.log(`[AssertHidden] Asserting element is hidden`);
    await expect(locator).toBeHidden();
  }

  /**
   * Assert that an element has specific text
   * 
   * @param locator - Element to assert
   * @param text - Expected text
   * 
   * @example
   * await page.assertText(heading, 'Welcome');
   */
  async assertText(locator: Locator, text: string): Promise<void> {
    console.log(`[AssertText] Asserting text: ${text}`);
    await expect(locator).toContainText(text);
  }

  /**
   * Assert that an element has specific attribute value
   * 
   * @param locator - Element to assert
   * @param attributeName - Attribute name
   * @param value - Expected attribute value
   * 
   * @example
   * await page.assertAttribute(input, 'placeholder', 'Enter username');
   */
  async assertAttribute(locator: Locator, attributeName: string, value: string): Promise<void> {
    console.log(`[AssertAttribute] Asserting attribute "${attributeName}" = "${value}"`);
    await expect(locator).toHaveAttribute(attributeName, value);
  }

  /**
   * Wait for page to load (network idle)
   * 
   * @param timeout - Maximum wait time in milliseconds
   * 
   * @example
   * await page.waitForPageLoad();
   */
  async waitForPageLoad(timeout: number = this.env.timeouts.long): Promise<void> {
    console.log(`[WaitForPageLoad] Waiting for page to load (timeout: ${timeout}ms)`);
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Get all text content from page
   * 
   * @returns All text on the page
   * 
   * @example
   * const pageText = await page.getAllText();
   */
  async getAllText(): Promise<string> {
    console.log(`[GetAllText] Getting all text from page`);
    return await this.page.textContent('body') || '';
  }

  /**
   * Check if page contains specific text
   * 
   * @param text - Text to search for
   * @returns true if text is found
   * 
   * @example
   * const hasText = await page.hasText('Welcome');
   * expect(hasText).toBe(true);
   */
  async hasText(text: string): Promise<boolean> {
    console.log(`[HasText] Checking if page contains text: ${text}`);
    const pageText = await this.getAllText();
    return pageText.includes(text);
  }
}

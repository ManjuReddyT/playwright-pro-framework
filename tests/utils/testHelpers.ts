/**
 * Test Helpers and Utilities
 * 
 * This module provides utility functions and helpers for test execution.
 * Includes:
 * - Data generation utilities
 * - Wait and retry logic
 * - API helpers
 * - Common test operations
 * 
 * Usage:
 *   import { generateEmail, retryAsync, delay } from '../utils/testHelpers';
 *   const email = generateEmail();
 *   await retryAsync(() => page.click(button), 3);
 */

import { Page, expect } from '@playwright/test';

/**
 * Generate a unique email address for testing
 * 
 * @param prefix - Optional prefix for the email
 * @returns Unique email address
 * 
 * @example
 * const email = generateEmail('testuser');
 * // Returns: testuser-1234567890@test.com
 */
export function generateEmail(prefix: string = 'testuser'): string {
  const timestamp = Date.now();
  return `${prefix}-${timestamp}@test.com`;
}

/**
 * Generate a unique username for testing
 * 
 * @param prefix - Optional prefix for the username
 * @returns Unique username
 * 
 * @example
 * const username = generateUsername('user');
 * // Returns: user-1234567890
 */
export function generateUsername(prefix: string = 'user'): string {
  const timestamp = Date.now();
  return `${prefix}-${timestamp}`;
}

/**
 * Generate a random string of specified length
 * 
 * @param length - Length of the string to generate
 * @returns Random string
 * 
 * @example
 * const randomString = generateRandomString(10);
 * // Returns: 'aBc3DeF9gH'
 */
export function generateRandomString(length: number = 10): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a random number within a range
 * 
 * @param min - Minimum value (inclusive)
 * @param max - Maximum value (inclusive)
 * @returns Random number
 * 
 * @example
 * const randomNum = generateRandomNumber(1, 100);
 * // Returns: 42
 */
export function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Delay execution for specified milliseconds
 * 
 * @param ms - Milliseconds to delay
 * 
 * @example
 * await delay(1000); // Wait 1 second
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry an async function with exponential backoff
 * 
 * @param fn - Async function to retry
 * @param maxRetries - Maximum number of retries
 * @param delayMs - Initial delay in milliseconds (increases exponentially)
 * @returns Result of the function
 * @throws Error if all retries fail
 * 
 * @example
 * const result = await retryAsync(
 *   () => page.click(button),
 *   3,
 *   1000
 * );
 */
export async function retryAsync<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`[Retry] Attempt ${attempt}/${maxRetries}`);
      return await fn();
    } catch (error) {
      lastError = error as Error;
      console.log(`[Retry] Attempt ${attempt} failed: ${lastError.message}`);

      if (attempt < maxRetries) {
        const waitTime = delayMs * Math.pow(2, attempt - 1);
        console.log(`[Retry] Waiting ${waitTime}ms before retry...`);
        await delay(waitTime);
      }
    }
  }

  throw new Error(`Failed after ${maxRetries} retries: ${lastError?.message}`);
}

/**
 * Wait for a condition to be true with timeout
 * 
 * @param condition - Function that returns boolean
 * @param timeoutMs - Timeout in milliseconds
 * @param intervalMs - Check interval in milliseconds
 * @throws Error if condition is not met within timeout
 * 
 * @example
 * await waitForCondition(
 *   () => page.url().includes('/dashboard'),
 *   5000
 * );
 */
export async function waitForCondition(
  condition: () => boolean | Promise<boolean>,
  timeoutMs: number = 5000,
  intervalMs: number = 100
): Promise<void> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeoutMs) {
    try {
      const result = await condition();
      if (result) {
        return;
      }
    } catch (error) {
      // Continue waiting
    }

    await delay(intervalMs);
  }

  throw new Error(`Condition not met within ${timeoutMs}ms`);
}

/**
 * Extract data from table rows
 * 
 * @param page - Playwright Page instance
 * @param tableSelector - CSS selector for the table
 * @returns Array of row data objects
 * 
 * @example
 * const rows = await extractTableData(page, 'table.users');
 * // Returns: [{ name: 'John', email: 'john@example.com' }, ...]
 */
export async function extractTableData(
  page: Page,
  tableSelector: string
): Promise<Record<string, string>[]> {
  console.log(`[ExtractTableData] Extracting data from table: ${tableSelector}`);

  const data = await page.evaluate((selector: string) => {
    const table = document.querySelector(selector);
    if (!table) return [];

    const rows: Record<string, string>[] = [];
    const headerCells = table.querySelectorAll('thead th');
    const headers = Array.from(headerCells).map(cell => cell.textContent?.trim() || '');

    const bodyRows = table.querySelectorAll('tbody tr');
    bodyRows.forEach(row => {
      const cells = row.querySelectorAll('td');
      const rowData: Record<string, string> = {};

      cells.forEach((cell, index) => {
        const header = headers[index] || `column_${index}`;
        rowData[header] = cell.textContent?.trim() || '';
      });

      rows.push(rowData);
    });

    return rows;
  }, tableSelector);

  return data;
}

/**
 * Get all text content from elements matching a selector
 * 
 * @param page - Playwright Page instance
 * @param selector - CSS selector for elements
 * @returns Array of text content
 * 
 * @example
 * const items = await getElementsText(page, '.list-item');
 * // Returns: ['Item 1', 'Item 2', 'Item 3']
 */
export async function getElementsText(page: Page, selector: string): Promise<string[]> {
  console.log(`[GetElementsText] Getting text from elements: ${selector}`);

  const texts = await page.evaluate((sel: string) => {
    const elements = document.querySelectorAll(sel);
    return Array.from(elements).map(el => el.textContent?.trim() || '');
  }, selector);

  return texts;
}

/**
 * Check if element is in viewport
 * 
 * @param page - Playwright Page instance
 * @param selector - CSS selector for the element
 * @returns true if element is visible in viewport
 * 
 * @example
 * const isInViewport = await isElementInViewport(page, '.header');
 */
export async function isElementInViewport(page: Page, selector: string): Promise<boolean> {
  console.log(`[IsElementInViewport] Checking if element is in viewport: ${selector}`);

  const isInViewport = await page.evaluate((sel: string) => {
    const element = document.querySelector(sel);
    if (!element) return false;

    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }, selector);

  return isInViewport;
}

/**
 * Get computed style of an element
 * 
 * @param page - Playwright Page instance
 * @param selector - CSS selector for the element
 * @param property - CSS property name
 * @returns Computed style value
 * 
 * @example
 * const color = await getComputedStyle(page, '.button', 'color');
 * // Returns: 'rgb(255, 0, 0)'
 */
export async function getComputedStyle(
  page: Page,
  selector: string,
  property: string
): Promise<string> {
  console.log(`[GetComputedStyle] Getting style "${property}" from element: ${selector}`);

  const style = await page.evaluate(
    ({ sel, prop }: { sel: string; prop: string }) => {
      const element = document.querySelector(sel);
      if (!element) return '';
      return window.getComputedStyle(element).getPropertyValue(prop);
    },
    { sel: selector, prop: property }
  );

  return style;
}

/**
 * Execute JavaScript in page context
 * 
 * @param page - Playwright Page instance
 * @param script - JavaScript code to execute
 * @param args - Arguments to pass to the script
 * @returns Result of the script execution
 * 
 * @example
 * const result = await executeScript(page, 'return document.title');
 * // Returns: 'My App'
 */
export async function executeScript(
  page: Page,
  script: string,
  ...args: any[]
): Promise<any> {
  console.log(`[ExecuteScript] Executing script in page context`);
  return await page.evaluate((s: string, ...scriptArgs: any[]) => {
    return eval(s);
  }, script, ...args);
}

/**
 * Get all cookies from the page
 * 
 * @param page - Playwright Page instance
 * @returns Array of cookies
 * 
 * @example
 * const cookies = await getAllCookies(page);
 * console.log(cookies);
 */
export async function getAllCookies(page: Page): Promise<any[]> {
  console.log(`[GetAllCookies] Getting all cookies`);
  return await page.context().cookies();
}

/**
 * Set a cookie on the page
 * 
 * @param page - Playwright Page instance
 * @param name - Cookie name
 * @param value - Cookie value
 * @param options - Additional cookie options
 * 
 * @example
 * await setCookie(page, 'sessionId', 'abc123', { path: '/' });
 */
export async function setCookie(
  page: Page,
  name: string,
  value: string,
  options?: any
): Promise<void> {
  console.log(`[SetCookie] Setting cookie: ${name} = ${value}`);
  await page.context().addCookies([
    {
      name,
      value,
      url: page.url(),
      ...options,
    },
  ]);
}

/**
 * Clear all cookies from the page
 * 
 * @param page - Playwright Page instance
 * 
 * @example
 * await clearAllCookies(page);
 */
export async function clearAllCookies(page: Page): Promise<void> {
  console.log(`[ClearAllCookies] Clearing all cookies`);
  await page.context().clearCookies();
}

/**
 * Format test data for logging
 * 
 * @param data - Data to format
 * @returns Formatted string
 * 
 * @example
 * const formatted = formatTestData({ username: 'test', password: '***' });
 */
export function formatTestData(data: any): string {
  return JSON.stringify(data, null, 2);
}

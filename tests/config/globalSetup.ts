/**
 * Global Setup
 * 
 * This file runs once before all tests start.
 * Use it for:
 * - Setting up test data
 * - Initializing database
 * - Creating test users
 * - Setting up test environment
 * 
 * @see https://playwright.dev/docs/test-global-setup-teardown
 */

import { chromium, FullConfig } from '@playwright/test';

/**
 * Global setup function
 * Runs once before all tests
 * 
 * @param config - Playwright configuration
 */
async function globalSetup(config: FullConfig) {
  console.log('[GlobalSetup] Starting global setup...');

  try {
    // Example: Launch browser and perform setup actions
    const browser = await chromium.launch();
    const context = await browser.createBrowserContext();
    const page = await context.newPage();

    // Example: Navigate to application and perform setup
    console.log('[GlobalSetup] Navigating to application...');
    const baseUrl = config.use.baseURL || 'http://localhost:3000';
    await page.goto(baseUrl);

    // Example: Create test data or perform initialization
    console.log('[GlobalSetup] Performing initialization tasks...');
    // Add your setup logic here

    // Cleanup
    await context.close();
    await browser.close();

    console.log('[GlobalSetup] Global setup completed successfully');
  } catch (error) {
    console.error('[GlobalSetup] Error during global setup:', error);
    throw error;
  }
}

export default globalSetup;

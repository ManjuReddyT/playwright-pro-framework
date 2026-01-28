/**
 * Global Teardown
 * 
 * This file runs once after all tests complete.
 * Use it for:
 * - Cleaning up test data
 * - Closing database connections
 * - Removing test users
 * - Generating reports
 * 
 * @see https://playwright.dev/docs/test-global-setup-teardown
 */

import { FullConfig } from '@playwright/test';

/**
 * Global teardown function
 * Runs once after all tests complete
 * 
 * @param config - Playwright configuration
 */
async function globalTeardown(config: FullConfig) {
  console.log('[GlobalTeardown] Starting global teardown...');

  try {
    // Example: Cleanup test data
    console.log('[GlobalTeardown] Cleaning up test data...');
    // Add your cleanup logic here

    // Example: Close database connections
    console.log('[GlobalTeardown] Closing database connections...');
    // Add your database cleanup here

    // Example: Generate reports
    console.log('[GlobalTeardown] Generating test reports...');
    // Reports are generated automatically by Playwright

    console.log('[GlobalTeardown] Global teardown completed successfully');
  } catch (error) {
    console.error('[GlobalTeardown] Error during global teardown:', error);
    // Don't throw - teardown should complete even if there are errors
  }
}

export default globalTeardown;

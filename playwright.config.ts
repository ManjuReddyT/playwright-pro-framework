/**
 * Playwright Configuration
 * 
 * This configuration file sets up Playwright with support for multiple browsers,
 * environments, and custom reporting. It includes:
 * - Multi-browser support (Chromium, Firefox, WebKit)
 * - Environment-specific configurations
 * - Custom HTML reporter with screenshots and videos
 * - Trace collection for debugging
 * - Parallel execution settings
 * 
 * @see https://playwright.dev/docs/test-configuration
 */

import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Read environment variables for test configuration
 * These can be overridden via command line or environment
 */
const BASE_URL = process.env.BASE_URL || 'https://example.com';
const BROWSER = process.env.BROWSER || 'chromium';
const ENVIRONMENT = process.env.ENVIRONMENT || 'staging';
const HEADLESS = process.env.HEADLESS !== 'false';
const WORKERS = parseInt(process.env.WORKERS || '4', 10);
const TIMEOUT = parseInt(process.env.TIMEOUT || '30000', 10);
const RETRY = parseInt(process.env.RETRY || '1', 10);

/**
 * Playwright configuration object
 * Defines test execution parameters, reporters, and browser configurations
 */
export default defineConfig({
  // Test configuration
  testDir: path.join(__dirname, 'tests'),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: RETRY,
  workers: process.env.CI ? 1 : WORKERS,
  reporter: [
    ['html', { outputFolder: 'test-results/html' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
  ],

  // Global test timeout (30 seconds)
  timeout: TIMEOUT,

  // Expect timeout (5 seconds)
  expect: {
    timeout: 5000,
  },

  // Global setup and teardown
  globalSetup: require.resolve('./tests/config/globalSetup.ts'),
  globalTeardown: require.resolve('./tests/config/globalTeardown.ts'),

  // Use configuration
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  // Project configurations for different browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      skip: BROWSER !== 'chromium' && BROWSER !== 'all',
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      skip: BROWSER !== 'firefox' && BROWSER !== 'all',
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      skip: BROWSER !== 'webkit' && BROWSER !== 'all',
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
      skip: BROWSER !== 'mobile' && BROWSER !== 'all',
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
      skip: BROWSER !== 'mobile' && BROWSER !== 'all',
    },
  ],

  // Web server configuration (optional)
  webServer: {
    command: 'npm run dev',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});

/**
 * Jio Mart Test Configuration
 * 
 * Configuration specific to Jio Mart e-commerce tests.
 * Includes URLs, timeouts, and environment-specific settings.
 * 
 * @module jiomart.config
 */

/**
 * Jio Mart URLs
 */
export const jiomartUrls = {
  home: 'https://store1.jiomartjcp.com/',
  search: (query: string) => `https://store1.jiomartjcp.com/products?q=${query}`,
  product: (productId: string) => `https://store1.jiomartjcp.com/product/${productId}`,
  cart: 'https://store1.jiomartjcp.com/cart/bag',
  checkout: 'https://store1.jiomartjcp.com/checkout',
  account: 'https://store1.jiomartjcp.com/account',
};

/**
 * Test timeouts (in milliseconds)
 */
export const jiomartTimeouts = {
  pageLoad: 10000,
  elementWait: 5000,
  networkIdle: 10000,
  popup: 5000,
  animation: 1000,
};

/**
 * Search terms for testing
 */
export const jiomartSearchTerms = {
  primary: 'milk',
  secondary: 'bread',
  tertiary: 'eggs',
};

/**
 * Product selectors and locators
 */
export const jiomartSelectors = {
  locationPopup: '[data-testid="location-popup"]',
  useDefaultLocation: 'button:has-text("Use Default Location")',
  enableLocation: 'button:has-text("Enable Location")',
  productCard: '[data-testid="product-card"]',
  addToCartButton: '[data-testid="add-to-cart-button"]',
  cartIcon: '[data-testid="cart-icon"]',
  cartCount: '[data-testid="cart-count"]',
};

/**
 * Retry configuration
 */
export const jiomartRetry = {
  maxRetries: 2,
  delayMs: 1000,
};

/**
 * Test data
 */
export const jiomartTestData = {
  defaultQuantity: 1,
  maxQuantity: 10,
  searchTimeout: 5000,
};

/**
 * Browser configuration for Jio Mart tests
 */
export const jiomartBrowserConfig = {
  headless: process.env.HEADLESS !== 'false',
  slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO, 10) : 0,
  viewport: {
    width: 1280,
    height: 720,
  },
};

/**
 * Get configuration for environment
 * 
 * @param environment - Environment name (local, staging, production)
 * @returns Configuration object
 */
export function getJiomartConfig(environment: string = 'staging') {
  return {
    urls: jiomartUrls,
    timeouts: jiomartTimeouts,
    searchTerms: jiomartSearchTerms,
    selectors: jiomartSelectors,
    retry: jiomartRetry,
    testData: jiomartTestData,
    browserConfig: jiomartBrowserConfig,
    environment,
  };
}

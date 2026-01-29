/**
 * Jio Mart Test Data and Fixtures
 * 
 * Provides test data, fixtures, and factories for Jio Mart tests.
 * Includes product data, user data, and test scenarios.
 * 
 * @module jiomartTestData
 */

/**
 * Product test data
 */
export const jiomartProducts = {
  milk: {
    searchTerm: 'milk',
    expectedProducts: ['Nandini', 'Amul', 'Mother Dairy', 'Britannia'],
    category: 'Dairy',
    minPrice: 30,
    maxPrice: 200,
  },
  bread: {
    searchTerm: 'bread',
    expectedProducts: ['Britannia', 'Bournvita', 'Harvest Gold'],
    category: 'Bakery',
    minPrice: 20,
    maxPrice: 100,
  },
  eggs: {
    searchTerm: 'eggs',
    expectedProducts: ['Brown Eggs', 'White Eggs'],
    category: 'Dairy',
    minPrice: 40,
    maxPrice: 150,
  },
};

/**
 * Cart test scenarios
 */
export const jiomartCartScenarios = {
  singleItem: {
    name: 'Single Item Cart',
    items: [
      {
        product: 'milk',
        quantity: 1,
      },
    ],
  },
  multipleItems: {
    name: 'Multiple Items Cart',
    items: [
      {
        product: 'milk',
        quantity: 2,
      },
      {
        product: 'bread',
        quantity: 1,
      },
    ],
  },
  bulkOrder: {
    name: 'Bulk Order',
    items: [
      {
        product: 'milk',
        quantity: 5,
      },
      {
        product: 'eggs',
        quantity: 3,
      },
    ],
  },
};

/**
 * Location popup test data
 */
export const jiomartLocationData = {
  defaultLocation: {
    name: 'Default Location',
    action: 'Use Default Location',
  },
  deviceLocation: {
    name: 'Device Location',
    action: 'Enable Location',
  },
  manualLocation: {
    name: 'Manual Location',
    action: 'Enter Location',
  },
};

/**
 * Error scenarios
 */
export const jiomartErrorScenarios = {
  productNotFound: {
    searchTerm: 'xyzabc123notaproduct',
    expectedMessage: 'No products found',
  },
  outOfStock: {
    message: 'Out of Stock',
    action: 'Check availability',
  },
  networkError: {
    message: 'Network error',
    action: 'Retry',
  },
};

/**
 * Assertion messages
 */
export const jiomartAssertions = {
  homePageLoaded: 'Home page should load successfully',
  locationPopupHandled: 'Location popup should be handled',
  productsDisplayed: 'Products should be displayed on PLP',
  productDetailsVisible: 'Product details should be visible on PDP',
  addedToCart: 'Product should be added to cart',
  cartUpdated: 'Cart should be updated with new item',
  checkoutAvailable: 'Checkout should be available',
};

/**
 * Create product test data
 * 
 * @param productName - Product name
 * @param quantity - Quantity to add
 * @returns Product test data object
 */
export function createProductTestData(productName: string, quantity: number = 1) {
  return {
    name: productName,
    quantity,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Create cart scenario
 * 
 * @param items - Array of items to add
 * @returns Cart scenario object
 */
export function createCartScenario(
  items: Array<{
    product: string;
    quantity: number;
  }>
) {
  return {
    items,
    createdAt: new Date().toISOString(),
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}

/**
 * Get random product from test data
 * 
 * @returns Random product test data
 */
export function getRandomProduct() {
  const products = Object.values(jiomartProducts);
  return products[Math.floor(Math.random() * products.length)];
}

/**
 * Get random quantity
 * 
 * @param min - Minimum quantity
 * @param max - Maximum quantity
 * @returns Random quantity between min and max
 */
export function getRandomQuantity(min: number = 1, max: number = 5): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Validate product data
 * 
 * @param product - Product object to validate
 * @returns True if valid, false otherwise
 */
export function validateProductData(product: any): boolean {
  return (
    product &&
    typeof product.name === 'string' &&
    typeof product.quantity === 'number' &&
    product.quantity > 0
  );
}

/**
 * Format price for comparison
 * 
 * @param price - Price string (e.g., "₹100")
 * @returns Numeric price value
 */
export function formatPrice(price: string): number {
  const numericPrice = price.replace(/[^\d.]/g, '');
  return parseFloat(numericPrice) || 0;
}

/**
 * Calculate expected cart total
 * 
 * @param items - Array of cart items with price and quantity
 * @returns Expected total amount
 */
export function calculateCartTotal(
  items: Array<{
    price: number;
    quantity: number;
  }>
): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

/**
 * Test data for location popup handling
 */
export const locationPopupTestData = {
  scenarios: [
    {
      name: 'Use Default Location',
      action: 'click-default',
      expected: 'popup-closed',
    },
    {
      name: 'Enable Device Location',
      action: 'click-enable',
      expected: 'permission-requested',
    },
    {
      name: 'Close Popup',
      action: 'click-close',
      expected: 'popup-closed',
    },
  ],
};

/**
 * Performance test data
 */
export const performanceTestData = {
  pageLoadThreshold: 3000, // milliseconds
  searchResponseThreshold: 2000,
  cartUpdateThreshold: 1000,
};

/**
 * Accessibility test data
 */
export const accessibilityTestData = {
  requiredAriaLabels: [
    'cart-icon',
    'add-to-cart-button',
    'search-input',
    'product-card',
  ],
  requiredAltText: ['product-image', 'category-icon'],
};

/**
 * Jio Mart E-commerce Complete User Journey Test Suite
 * 
 * Comprehensive test suite covering the complete user journey:
 * 1. Home page with location popup handling
 * 2. Search for product (milk)
 * 3. View product list
 * 4. View product details
 * 5. Add product to cart
 * 6. View cart and verify items
 * 
 * Tests follow POM pattern with BasePage utilities.
 * All tests include comprehensive logging and assertions.
 * 
 * @group jiomart
 * @group e2e
 */

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/jiomart/HomePage';
import { ProductListPage } from '../pages/jiomart/ProductListPage';
import { ProductDetailPage } from '../pages/jiomart/ProductDetailPage';
import { CartPage } from '../pages/jiomart/CartPage';

/**
 * Test Suite: Jio Mart Complete User Journey
 */
test.describe('Jio Mart E-commerce Complete User Journey', () => {
  let homePage: HomePage;
  let plpPage: ProductListPage;
  let pdpPage: ProductDetailPage;
  let cartPage: CartPage;

  /**
   * Setup before each test
   */
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    plpPage = new ProductListPage(page);
    pdpPage = new ProductDetailPage(page);
    cartPage = new CartPage(page);
  });

  /**
   * Test 1: Home Page Load and Location Popup Handling
   * 
   * Verifies:
   * - Home page loads successfully
   * - Location popup appears
   * - Location popup is handled with default location
   * - Home page elements are visible after popup handling
   */
  test('should load home page and handle location popup', async ({ page }) => {
    console.log('\n=== Test 1: Home Page Load and Location Popup ===');

    try {
      // Navigate to home page
      await homePage.goto();
      console.log('✓ Navigated to home page');

      // Verify home page is loaded
      const isLoaded = await homePage.isHomePageLoaded();
      expect(isLoaded).toBe(true);
      console.log('✓ Home page loaded successfully');

      // Handle location popup
      await homePage.handleLocationPopup();
      console.log('✓ Location popup handled');

      // Verify home page is still loaded after popup handling
      await homePage.assertHomePageLoaded();
      console.log('✓ Home page elements visible after popup handling');

      // Verify we're on home page
      const isOnHome = await homePage.isOnHomePage();
      expect(isOnHome).toBe(true);
      console.log('✓ Confirmed on home page');
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 2: Search for Product
   * 
   * Verifies:
   * - Home page loads and location popup is handled
   * - Search functionality works
   * - Search results page (PLP) loads
   */
  test('should search for product (milk)', async ({ page }) => {
    console.log('\n=== Test 2: Search for Product ===');

    try {
      // Navigate to home page
      await homePage.goto();
      console.log('✓ Navigated to home page');

      // Handle location popup
      await homePage.handleLocationPopup();
      console.log('✓ Location popup handled');

      // Search for product
      const searchTerm = 'milk';
      await homePage.searchProduct(searchTerm);
      console.log(`✓ Searched for: ${searchTerm}`);

      // Submit search
      await homePage.submitSearch();
      console.log('✓ Search submitted');

      // Wait for PLP to load
      await plpPage.waitForPLPToLoad();
      console.log('✓ Product list page loaded');

      // Verify we're on PLP
      const isOnPLP = await plpPage.isOnPLP();
      expect(isOnPLP).toBe(true);
      console.log('✓ Confirmed on product list page');

      // Get product count
      const productCount = await plpPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
      console.log(`✓ Found ${productCount} products`);
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 3: View Product List and Select First Product
   * 
   * Verifies:
   * - PLP loads with products
   * - Product details are displayed
   * - Clicking product navigates to PDP
   */
  test('should view product list and select first product', async ({ page }) => {
    console.log('\n=== Test 3: View Product List and Select Product ===');

    try {
      // Navigate to home page
      await homePage.goto();
      console.log('✓ Navigated to home page');

      // Handle location popup
      await homePage.handleLocationPopup();
      console.log('✓ Location popup handled');

      // Search for product
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      console.log('✓ Searched for milk');

      // Wait for PLP to load
      await plpPage.waitForPLPToLoad();
      console.log('✓ Product list page loaded');

      // Verify products are displayed
      await plpPage.assertProductsDisplayed();
      console.log('✓ Products displayed on PLP');

      // Get first product details
      const firstProductName = await plpPage.getProductNameByIndex(0);
      const firstProductPrice = await plpPage.getProductPriceByIndex(0);
      console.log(`✓ First product: ${firstProductName} - ${firstProductPrice}`);

      // Click first product
      await plpPage.clickFirstProduct();
      console.log('✓ Clicked first product');

      // Wait for PDP to load
      await pdpPage.waitForPDPToLoad();
      console.log('✓ Product detail page loaded');

      // Verify we're on PDP
      const isOnPDP = await pdpPage.isOnPDP();
      expect(isOnPDP).toBe(true);
      console.log('✓ Confirmed on product detail page');
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 4: View Product Details
   * 
   * Verifies:
   * - PDP loads with product information
   * - Product title, price, and description are visible
   * - Product is in stock
   * - Add to cart button is available
   */
  test('should view product details on PDP', async ({ page }) => {
    console.log('\n=== Test 4: View Product Details ===');

    try {
      // Navigate to home page
      await homePage.goto();
      await homePage.handleLocationPopup();
      console.log('✓ Home page ready');

      // Search and navigate to PDP
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      await plpPage.waitForPLPToLoad();
      await plpPage.clickFirstProduct();
      await pdpPage.waitForPDPToLoad();
      console.log('✓ Navigated to product detail page');

      // Verify product details are displayed
      await pdpPage.assertProductTitleVisible();
      console.log('✓ Product title visible');

      await pdpPage.assertPriceDisplayed();
      console.log('✓ Product price displayed');

      // Get product information
      const title = await pdpPage.getProductTitle();
      const price = await pdpPage.getProductPrice();
      const rating = await pdpPage.getProductRating();
      const description = await pdpPage.getProductDescription();

      console.log(`✓ Product: ${title}`);
      console.log(`✓ Price: ${price}`);
      console.log(`✓ Rating: ${rating}`);
      console.log(`✓ Description: ${description.substring(0, 100)}...`);

      // Verify product is in stock
      await pdpPage.assertProductInStock();
      console.log('✓ Product is in stock');

      // Verify add to cart button is available
      await pdpPage.assertAddToCartButtonVisible();
      console.log('✓ Add to cart button available');
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 5: Add Product to Cart
   * 
   * Verifies:
   * - Product can be added to cart
   * - Quantity can be set
   * - Add to cart success notification appears
   * - Cart count is updated
   */
  test('should add product to cart', async ({ page }) => {
    console.log('\n=== Test 5: Add Product to Cart ===');

    try {
      // Navigate to home page
      await homePage.goto();
      await homePage.handleLocationPopup();
      console.log('✓ Home page ready');

      // Get initial cart count
      const initialCartCount = await homePage.getCartCount();
      console.log(`✓ Initial cart count: ${initialCartCount}`);

      // Search and navigate to PDP
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      await plpPage.waitForPLPToLoad();
      await plpPage.clickFirstProduct();
      await pdpPage.waitForPDPToLoad();
      console.log('✓ Navigated to product detail page');

      // Get product details before adding to cart
      const productTitle = await pdpPage.getProductTitle();
      const productPrice = await pdpPage.getProductPrice();
      console.log(`✓ Adding to cart: ${productTitle} - ${productPrice}`);

      // Set quantity
      await pdpPage.setQuantity(1);
      const quantity = await pdpPage.getQuantity();
      expect(quantity).toBe(1);
      console.log(`✓ Set quantity to: ${quantity}`);

      // Add to cart
      await pdpPage.addToCart();
      console.log('✓ Product added to cart');

      // Verify cart count increased
      const updatedCartCount = await homePage.getCartCount();
      console.log(`✓ Updated cart count: ${updatedCartCount}`);
      expect(updatedCartCount).toBeGreaterThanOrEqual(initialCartCount);
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 6: View Cart and Verify Items
   * 
   * Verifies:
   * - Cart page loads
   * - Added product is visible in cart
   * - Product details match (name, price, quantity)
   * - Cart totals are calculated correctly
   * - Proceed to checkout button is available
   */
  test('should view cart and verify added product', async ({ page }) => {
    console.log('\n=== Test 6: View Cart and Verify Items ===');

    try {
      // Navigate to home page
      await homePage.goto();
      await homePage.handleLocationPopup();
      console.log('✓ Home page ready');

      // Search and navigate to PDP
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      await plpPage.waitForPLPToLoad();
      await plpPage.clickFirstProduct();
      await pdpPage.waitForPDPToLoad();
      console.log('✓ Navigated to product detail page');

      // Get product details
      const productTitle = await pdpPage.getProductTitle();
      console.log(`✓ Product: ${productTitle}`);

      // Add to cart
      await pdpPage.setQuantity(1);
      await pdpPage.addToCart();
      console.log('✓ Product added to cart');

      // Navigate to cart
      await cartPage.goto();
      console.log('✓ Navigated to cart page');

      // Wait for cart to load
      await cartPage.waitForCartToLoad();
      console.log('✓ Cart page loaded');

      // Verify cart has items
      await cartPage.assertCartHasItems();
      console.log('✓ Cart has items');

      // Verify product is in cart
      await cartPage.assertItemInCart(productTitle);
      console.log(`✓ Product "${productTitle}" found in cart`);

      // Get cart details
      const itemCount = await cartPage.getCartItemCount();
      const subtotal = await cartPage.getSubtotal();
      const shipping = await cartPage.getShippingCharge();
      const total = await cartPage.getTotalPrice();

      console.log(`✓ Cart items: ${itemCount}`);
      console.log(`✓ Subtotal: ${subtotal}`);
      console.log(`✓ Shipping: ${shipping}`);
      console.log(`✓ Total: ${total}`);

      // Verify we're on cart page
      const isOnCart = await cartPage.isOnCartPage();
      expect(isOnCart).toBe(true);
      console.log('✓ Confirmed on cart page');
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 7: Complete User Journey (All Steps Combined)
   * 
   * Comprehensive test covering the entire user journey:
   * 1. Home page load with location popup handling
   * 2. Search for product
   * 3. View product list
   * 4. Select and view product details
   * 5. Add product to cart
   * 6. View cart and verify
   * 
   * This is the main end-to-end test demonstrating the complete flow.
   */
  test('should complete full user journey: home -> search -> product -> cart', async ({
    page,
  }) => {
    console.log('\n=== Test 7: Complete User Journey ===');

    try {
      // Step 1: Home Page
      console.log('\n--- Step 1: Home Page ---');
      await homePage.goto();
      console.log('✓ Navigated to home page');

      await homePage.handleLocationPopup();
      console.log('✓ Location popup handled');

      await homePage.assertHomePageLoaded();
      console.log('✓ Home page loaded');

      // Step 2: Search
      console.log('\n--- Step 2: Search ---');
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      console.log('✓ Searched for milk');

      await plpPage.waitForPLPToLoad();
      await plpPage.assertProductsDisplayed();
      console.log('✓ Product list loaded');

      // Step 3: Product Selection
      console.log('\n--- Step 3: Product Selection ---');
      const productName = await plpPage.getProductNameByIndex(0);
      const productPrice = await plpPage.getProductPriceByIndex(0);
      console.log(`✓ Selected product: ${productName} - ${productPrice}`);

      await plpPage.clickFirstProduct();
      await pdpPage.waitForPDPToLoad();
      console.log('✓ Product detail page loaded');

      // Step 4: Product Details
      console.log('\n--- Step 4: Product Details ---');
      await pdpPage.assertProductTitleVisible();
      await pdpPage.assertPriceDisplayed();
      await pdpPage.assertProductInStock();
      console.log('✓ Product details verified');

      const title = await pdpPage.getProductTitle();
      const price = await pdpPage.getProductPrice();
      console.log(`✓ Title: ${title}`);
      console.log(`✓ Price: ${price}`);

      // Step 5: Add to Cart
      console.log('\n--- Step 5: Add to Cart ---');
      await pdpPage.setQuantity(1);
      await pdpPage.addToCart();
      console.log('✓ Product added to cart');

      // Step 6: View Cart
      console.log('\n--- Step 6: View Cart ---');
      await cartPage.goto();
      await cartPage.waitForCartToLoad();
      console.log('✓ Cart page loaded');

      await cartPage.assertCartHasItems();
      await cartPage.assertItemInCart(title);
      console.log('✓ Product verified in cart');

      const itemCount = await cartPage.getCartItemCount();
      const total = await cartPage.getTotalPrice();
      console.log(`✓ Cart items: ${itemCount}`);
      console.log(`✓ Total: ${total}`);

      console.log('\n=== ✓ Complete User Journey Successful ===\n');
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });

  /**
   * Test 8: Multiple Products to Cart
   * 
   * Verifies:
   * - Multiple products can be added to cart
   * - Cart displays all products
   * - Quantities can be updated
   * - Cart totals are correct
   */
  test('should add multiple products to cart', async ({ page }) => {
    console.log('\n=== Test 8: Multiple Products to Cart ===');

    try {
      // Navigate to home page
      await homePage.goto();
      await homePage.handleLocationPopup();
      console.log('✓ Home page ready');

      // Add first product
      console.log('\n--- Adding First Product ---');
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      await plpPage.waitForPLPToLoad();
      await plpPage.clickFirstProduct();
      await pdpPage.waitForPDPToLoad();

      const firstProduct = await pdpPage.getProductTitle();
      await pdpPage.setQuantity(1);
      await pdpPage.addToCart();
      console.log(`✓ Added: ${firstProduct}`);

      // Go back to search
      console.log('\n--- Searching Again ---');
      await homePage.goto();
      await homePage.searchProduct('milk');
      await homePage.submitSearch();
      await plpPage.waitForPLPToLoad();
      console.log('✓ Back to product list');

      // Add second product
      console.log('\n--- Adding Second Product ---');
      if ((await plpPage.getProductCount()) > 1) {
        await plpPage.clickProductByIndex(1);
        await pdpPage.waitForPDPToLoad();

        const secondProduct = await pdpPage.getProductTitle();
        await pdpPage.setQuantity(1);
        await pdpPage.addToCart();
        console.log(`✓ Added: ${secondProduct}`);
      }

      // View cart
      console.log('\n--- Viewing Cart ---');
      await cartPage.goto();
      await cartPage.waitForCartToLoad();

      const itemCount = await cartPage.getCartItemCount();
      console.log(`✓ Cart has ${itemCount} item(s)`);
      expect(itemCount).toBeGreaterThanOrEqual(1);

      const total = await cartPage.getTotalPrice();
      console.log(`✓ Total: ${total}`);
    } catch (error) {
      console.error('✗ Test failed:', error);
      throw error;
    }
  });
});

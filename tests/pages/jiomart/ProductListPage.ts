/**
 * Jio Mart Product List Page (PLP) Object
 * 
 * Represents the product listing page with search results.
 * Handles product filtering, sorting, and selection.
 * 
 * @class ProductListPage
 * @extends BasePage
 */

import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class ProductListPage extends BasePage {
  /**
   * Product list locators
   */
  readonly productList = this.page.locator('[data-testid="product-list"]');
  readonly productCards = this.page.locator('[data-testid="product-card"]');
  readonly productName = this.page.locator('[data-testid="product-name"]');
  readonly productPrice = this.page.locator('[data-testid="product-price"]');
  readonly productRating = this.page.locator('[data-testid="product-rating"]');

  /**
   * Filter and sort locators
   */
  readonly filterSection = this.page.locator('[data-testid="filter-section"]');
  readonly sortDropdown = this.page.locator('[data-testid="sort-dropdown"]');
  readonly priceFilter = this.page.locator('[data-testid="price-filter"]');
  readonly ratingFilter = this.page.locator('[data-testid="rating-filter"]');

  /**
   * Pagination locators
   */
  readonly paginationContainer = this.page.locator('[data-testid="pagination"]');
  readonly nextPageButton = this.page.locator('button:has-text("Next")');
  readonly previousPageButton = this.page.locator('button:has-text("Previous")');

  /**
   * Search and breadcrumb locators
   */
  readonly searchResultsTitle = this.page.locator('[data-testid="search-results-title"]');
  readonly breadcrumb = this.page.locator('[data-testid="breadcrumb"]');
  readonly resultCount = this.page.locator('[data-testid="result-count"]');

  /**
   * Constructor
   * 
   * @param page - Playwright page object
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Wait for PLP to load
   * 
   * @returns Promise<void>
   */
  async waitForPLPToLoad(): Promise<void> {
    await this.waitForElement(this.productList, 10000);
    console.log('[PLP] Product list loaded');
  }

  /**
   * Get number of products displayed
   * 
   * @returns Promise<number>
   */
  async getProductCount(): Promise<number> {
    const count = await this.getElementCount(this.productCards);
    console.log(`[PLP] Found ${count} products on page`);
    return count;
  }

  /**
   * Get product by index
   * 
   * @param index - Product index (0-based)
   * @returns Locator for the product card
   */
  getProductByIndex(index: number) {
    return this.productCards.nth(index);
  }

  /**
   * Get product name by index
   * 
   * @param index - Product index (0-based)
   * @returns Promise<string>
   */
  async getProductNameByIndex(index: number): Promise<string> {
    const productCard = this.getProductByIndex(index);
    const nameLocator = productCard.locator('[data-testid="product-name"]');
    return await this.getText(nameLocator);
  }

  /**
   * Get product price by index
   * 
   * @param index - Product index (0-based)
   * @returns Promise<string>
   */
  async getProductPriceByIndex(index: number): Promise<string> {
    const productCard = this.getProductByIndex(index);
    const priceLocator = productCard.locator('[data-testid="product-price"]');
    return await this.getText(priceLocator);
  }

  /**
   * Click on product by index
   * 
   * @param index - Product index (0-based)
   * @returns Promise<void>
   */
  async clickProductByIndex(index: number): Promise<void> {
    const productCard = this.getProductByIndex(index);
    await this.click(productCard);
    console.log(`[PLP] Clicked product at index ${index}`);
    
    // Wait for page to load
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Search for product by name
   * 
   * @param productName - Name of product to find
   * @returns Promise<number> - Index of product, or -1 if not found
   */
  async findProductByName(productName: string): Promise<number> {
    const count = await this.getProductCount();
    
    for (let i = 0; i < count; i++) {
      const name = await this.getProductNameByIndex(i);
      if (name.toLowerCase().includes(productName.toLowerCase())) {
        console.log(`[PLP] Found product: ${name}`);
        return i;
      }
    }
    
    console.warn(`[PLP] Product "${productName}" not found`);
    return -1;
  }

  /**
   * Click on first product
   * 
   * @returns Promise<void>
   */
  async clickFirstProduct(): Promise<void> {
    await this.clickProductByIndex(0);
  }

  /**
   * Sort products
   * 
   * @param sortOption - Sort option (e.g., "Price: Low to High")
   * @returns Promise<void>
   */
  async sortProducts(sortOption: string): Promise<void> {
    await this.click(this.sortDropdown);
    
    const option = this.page.locator(`text=${sortOption}`);
    await this.click(option);
    
    console.log(`[PLP] Sorted by: ${sortOption}`);
    
    // Wait for results to update
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get search results title
   * 
   * @returns Promise<string>
   */
  async getSearchResultsTitle(): Promise<string> {
    return await this.getText(this.searchResultsTitle);
  }

  /**
   * Get result count text
   * 
   * @returns Promise<string>
   */
  async getResultCountText(): Promise<string> {
    return await this.getText(this.resultCount);
  }

  /**
   * Verify PLP is loaded
   * 
   * @returns Promise<boolean>
   */
  async isPLPLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.productList, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Assert products are displayed
   * 
   * @returns Promise<void>
   */
  async assertProductsDisplayed(): Promise<void> {
    const count = await this.getProductCount();
    if (count === 0) {
      throw new Error('No products displayed on PLP');
    }
    console.log(`[PLP] ✓ ${count} products displayed`);
  }

  /**
   * Assert product list is visible
   * 
   * @returns Promise<void>
   */
  async assertProductListVisible(): Promise<void> {
    await this.assertVisible(this.productList, 'Product list should be visible on PLP');
  }

  /**
   * Get URL
   * 
   * @returns string
   */
  getURL(): string {
    return this.page.url();
  }

  /**
   * Verify on PLP
   * 
   * @returns Promise<boolean>
   */
  async isOnPLP(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/products');
  }
}

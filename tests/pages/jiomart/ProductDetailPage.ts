/**
 * Jio Mart Product Detail Page (PDP) Object
 * 
 * Represents the product detail page with product information,
 * images, pricing, and add to cart functionality.
 * 
 * @class ProductDetailPage
 * @extends BasePage
 */

import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class ProductDetailPage extends BasePage {
  /**
   * Product information locators
   */
  readonly productTitle = this.page.locator('[data-testid="product-title"]');
  readonly productPrice = this.page.locator('[data-testid="product-price"]');
  readonly originalPrice = this.page.locator('[data-testid="original-price"]');
  readonly discountPercentage = this.page.locator('[data-testid="discount-percentage"]');
  readonly productRating = this.page.locator('[data-testid="product-rating"]');
  readonly productDescription = this.page.locator('[data-testid="product-description"]');

  /**
   * Product images locators
   */
  readonly productImage = this.page.locator('[data-testid="product-image"]');
  readonly imageThumbnails = this.page.locator('[data-testid="image-thumbnail"]');
  readonly imageGallery = this.page.locator('[data-testid="image-gallery"]');

  /**
   * Quantity and add to cart locators
   */
  readonly quantityInput = this.page.locator('[data-testid="quantity-input"]');
  readonly quantityDecrement = this.page.locator('[data-testid="quantity-decrement"]');
  readonly quantityIncrement = this.page.locator('[data-testid="quantity-increment"]');
  readonly addToCartButton = this.page.locator('[data-testid="add-to-cart-button"]');
  readonly buyNowButton = this.page.locator('[data-testid="buy-now-button"]');

  /**
   * Stock and availability locators
   */
  readonly stockStatus = this.page.locator('[data-testid="stock-status"]');
  readonly outOfStockMessage = this.page.locator('text=Out of Stock');
  readonly inStockMessage = this.page.locator('text=In Stock');

  /**
   * Product details locators
   */
  readonly specificationTable = this.page.locator('[data-testid="specification-table"]');
  readonly reviewsSection = this.page.locator('[data-testid="reviews-section"]');
  readonly deliveryInfo = this.page.locator('[data-testid="delivery-info"]');

  /**
   * Toast/notification locators
   */
  readonly addedToCartToast = this.page.locator('[data-testid="added-to-cart-toast"]');
  readonly errorToast = this.page.locator('[data-testid="error-toast"]');

  /**
   * Constructor
   * 
   * @param page - Playwright page object
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Wait for PDP to load
   * 
   * @returns Promise<void>
   */
  async waitForPDPToLoad(): Promise<void> {
    await this.waitForElement(this.productTitle, 10000);
    console.log('[PDP] Product detail page loaded');
  }

  /**
   * Get product title
   * 
   * @returns Promise<string>
   */
  async getProductTitle(): Promise<string> {
    return await this.getText(this.productTitle);
  }

  /**
   * Get product price
   * 
   * @returns Promise<string>
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  /**
   * Get original price
   * 
   * @returns Promise<string>
   */
  async getOriginalPrice(): Promise<string> {
    try {
      return await this.getText(this.originalPrice);
    } catch {
      return await this.getProductPrice();
    }
  }

  /**
   * Get discount percentage
   * 
   * @returns Promise<string>
   */
  async getDiscountPercentage(): Promise<string> {
    try {
      return await this.getText(this.discountPercentage);
    } catch {
      return '0%';
    }
  }

  /**
   * Get product rating
   * 
   * @returns Promise<string>
   */
  async getProductRating(): Promise<string> {
    try {
      return await this.getText(this.productRating);
    } catch {
      return 'N/A';
    }
  }

  /**
   * Get product description
   * 
   * @returns Promise<string>
   */
  async getProductDescription(): Promise<string> {
    return await this.getText(this.productDescription);
  }

  /**
   * Set quantity
   * 
   * @param quantity - Quantity to set
   * @returns Promise<void>
   */
  async setQuantity(quantity: number): Promise<void> {
    // Clear existing value
    await this.page.locator('[data-testid="quantity-input"]').fill('');
    
    // Type new quantity
    await this.type(this.quantityInput, quantity.toString());
    
    console.log(`[PDP] Set quantity to: ${quantity}`);
  }

  /**
   * Increment quantity
   * 
   * @param times - Number of times to increment (default: 1)
   * @returns Promise<void>
   */
  async incrementQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.click(this.quantityIncrement);
    }
    console.log(`[PDP] Incremented quantity ${times} time(s)`);
  }

  /**
   * Decrement quantity
   * 
   * @param times - Number of times to decrement (default: 1)
   * @returns Promise<void>
   */
  async decrementQuantity(times: number = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.click(this.quantityDecrement);
    }
    console.log(`[PDP] Decremented quantity ${times} time(s)`);
  }

  /**
   * Get current quantity
   * 
   * @returns Promise<number>
   */
  async getQuantity(): Promise<number> {
    const value = await this.getAttribute(this.quantityInput, 'value');
    return parseInt(value || '1', 10);
  }

  /**
   * Add product to cart
   * 
   * @returns Promise<void>
   */
  async addToCart(): Promise<void> {
    // Scroll to button if needed
    await this.scrollToElement(this.addToCartButton);
    
    // Click add to cart button
    await this.click(this.addToCartButton);
    
    console.log('[PDP] Clicked "Add to Cart" button');
    
    // Wait for toast notification
    try {
      await this.waitForElement(this.addedToCartToast, 5000);
      console.log('[PDP] ✓ Product added to cart successfully');
    } catch {
      console.log('[PDP] Toast notification not found, but product may be added');
    }
  }

  /**
   * Buy now
   * 
   * @returns Promise<void>
   */
  async buyNow(): Promise<void> {
    await this.scrollToElement(this.buyNowButton);
    await this.click(this.buyNowButton);
    console.log('[PDP] Clicked "Buy Now" button');
    
    // Wait for checkout page to load
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if product is in stock
   * 
   * @returns Promise<boolean>
   */
  async isInStock(): Promise<boolean> {
    try {
      await this.waitForElement(this.inStockMessage, 2000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if product is out of stock
   * 
   * @returns Promise<boolean>
   */
  async isOutOfStock(): Promise<boolean> {
    try {
      await this.waitForElement(this.outOfStockMessage, 2000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get stock status text
   * 
   * @returns Promise<string>
   */
  async getStockStatus(): Promise<string> {
    return await this.getText(this.stockStatus);
  }

  /**
   * Click on image thumbnail
   * 
   * @param index - Thumbnail index (0-based)
   * @returns Promise<void>
   */
  async clickImageThumbnail(index: number): Promise<void> {
    const thumbnail = this.imageThumbnails.nth(index);
    await this.click(thumbnail);
    console.log(`[PDP] Clicked image thumbnail ${index}`);
  }

  /**
   * Verify PDP is loaded
   * 
   * @returns Promise<boolean>
   */
  async isPDPLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.productTitle, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Assert product title is visible
   * 
   * @returns Promise<void>
   */
  async assertProductTitleVisible(): Promise<void> {
    await this.assertVisible(this.productTitle, 'Product title should be visible on PDP');
  }

  /**
   * Assert price is displayed
   * 
   * @returns Promise<void>
   */
  async assertPriceDisplayed(): Promise<void> {
    await this.assertVisible(this.productPrice, 'Product price should be displayed on PDP');
  }

  /**
   * Assert add to cart button is visible
   * 
   * @returns Promise<void>
   */
  async assertAddToCartButtonVisible(): Promise<void> {
    await this.assertVisible(this.addToCartButton, 'Add to cart button should be visible');
  }

  /**
   * Assert product is in stock
   * 
   * @returns Promise<void>
   */
  async assertProductInStock(): Promise<void> {
    const inStock = await this.isInStock();
    if (!inStock) {
      throw new Error('Product is out of stock');
    }
    console.log('[PDP] ✓ Product is in stock');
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
   * Verify on PDP
   * 
   * @returns Promise<boolean>
   */
  async isOnPDP(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/product/');
  }
}

/**
 * Jio Mart Cart Page Object
 * 
 * Represents the shopping cart page with cart items,
 * pricing, and checkout functionality.
 * 
 * @class CartPage
 * @extends BasePage
 */

import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class CartPage extends BasePage {
  /**
   * Page URL
   */
  readonly pageUrl = 'https://store1.jiomartjcp.com/cart/bag';

  /**
   * Cart items locators
   */
  readonly cartItems = this.page.locator('[data-testid="cart-item"]');
  readonly cartItemCount = this.page.locator('[data-testid="cart-item-count"]');
  readonly emptyCartMessage = this.page.locator('text=Your cart is empty');

  /**
   * Item details locators
   */
  readonly itemName = this.page.locator('[data-testid="item-name"]');
  readonly itemPrice = this.page.locator('[data-testid="item-price"]');
  readonly itemQuantity = this.page.locator('[data-testid="item-quantity"]');
  readonly itemTotal = this.page.locator('[data-testid="item-total"]');

  /**
   * Item actions locators
   */
  readonly quantityInput = this.page.locator('[data-testid="quantity-input"]');
  readonly quantityIncrement = this.page.locator('[data-testid="quantity-increment"]');
  readonly quantityDecrement = this.page.locator('[data-testid="quantity-decrement"]');
  readonly removeItemButton = this.page.locator('[data-testid="remove-item"]');
  readonly saveForLaterButton = this.page.locator('[data-testid="save-for-later"]');

  /**
   * Price summary locators
   */
  readonly subtotal = this.page.locator('[data-testid="subtotal"]');
  readonly shippingCharge = this.page.locator('[data-testid="shipping-charge"]');
  readonly discount = this.page.locator('[data-testid="discount"]');
  readonly tax = this.page.locator('[data-testid="tax"]');
  readonly totalPrice = this.page.locator('[data-testid="total-price"]');

  /**
   * Promo code locators
   */
  readonly promoCodeInput = this.page.locator('[data-testid="promo-code-input"]');
  readonly applyPromoButton = this.page.locator('[data-testid="apply-promo-button"]');
  readonly promoCodeError = this.page.locator('[data-testid="promo-code-error"]');

  /**
   * Checkout locators
   */
  readonly proceedToCheckoutButton = this.page.locator('[data-testid="proceed-to-checkout"]');
  readonly continueShopping = this.page.locator('[data-testid="continue-shopping"]');

  /**
   * Cart summary locators
   */
  readonly cartSummary = this.page.locator('[data-testid="cart-summary"]');
  readonly cartHeader = this.page.locator('[data-testid="cart-header"]');

  /**
   * Constructor
   * 
   * @param page - Playwright page object
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to cart page
   * 
   * @returns Promise<void>
   */
  async goto(): Promise<void> {
    await this.page.goto(this.pageUrl, { waitUntil: 'networkidle' });
    console.log('[Cart] Navigated to cart page');
  }

  /**
   * Wait for cart to load
   * 
   * @returns Promise<void>
   */
  async waitForCartToLoad(): Promise<void> {
    try {
      await this.waitForElement(this.cartSummary, 10000);
      console.log('[Cart] Cart page loaded');
    } catch {
      // Cart might be empty, which is fine
      console.log('[Cart] Cart loaded (may be empty)');
    }
  }

  /**
   * Get number of items in cart
   * 
   * @returns Promise<number>
   */
  async getCartItemCount(): Promise<number> {
    const count = await this.getElementCount(this.cartItems);
    console.log(`[Cart] Cart contains ${count} item(s)`);
    return count;
  }

  /**
   * Check if cart is empty
   * 
   * @returns Promise<boolean>
   */
  async isCartEmpty(): Promise<boolean> {
    try {
      await this.waitForElement(this.emptyCartMessage, 2000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get item by index
   * 
   * @param index - Item index (0-based)
   * @returns Locator for the cart item
   */
  getItemByIndex(index: number) {
    return this.cartItems.nth(index);
  }

  /**
   * Get item name by index
   * 
   * @param index - Item index (0-based)
   * @returns Promise<string>
   */
  async getItemNameByIndex(index: number): Promise<string> {
    const item = this.getItemByIndex(index);
    const nameLocator = item.locator('[data-testid="item-name"]');
    return await this.getText(nameLocator);
  }

  /**
   * Get item price by index
   * 
   * @param index - Item index (0-based)
   * @returns Promise<string>
   */
  async getItemPriceByIndex(index: number): Promise<string> {
    const item = this.getItemByIndex(index);
    const priceLocator = item.locator('[data-testid="item-price"]');
    return await this.getText(priceLocator);
  }

  /**
   * Get item quantity by index
   * 
   * @param index - Item index (0-based)
   * @returns Promise<number>
   */
  async getItemQuantityByIndex(index: number): Promise<number> {
    const item = this.getItemByIndex(index);
    const quantityLocator = item.locator('[data-testid="item-quantity"]');
    const value = await this.getText(quantityLocator);
    return parseInt(value, 10) || 1;
  }

  /**
   * Update item quantity
   * 
   * @param index - Item index (0-based)
   * @param quantity - New quantity
   * @returns Promise<void>
   */
  async updateItemQuantity(index: number, quantity: number): Promise<void> {
    const item = this.getItemByIndex(index);
    const input = item.locator('[data-testid="quantity-input"]');
    
    await input.fill(quantity.toString());
    console.log(`[Cart] Updated item ${index} quantity to ${quantity}`);
    
    // Wait for price update
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Remove item from cart
   * 
   * @param index - Item index (0-based)
   * @returns Promise<void>
   */
  async removeItem(index: number): Promise<void> {
    const item = this.getItemByIndex(index);
    const removeButton = item.locator('[data-testid="remove-item"]');
    
    await this.click(removeButton);
    console.log(`[Cart] Removed item ${index} from cart`);
    
    // Wait for cart to update
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get subtotal
   * 
   * @returns Promise<string>
   */
  async getSubtotal(): Promise<string> {
    return await this.getText(this.subtotal);
  }

  /**
   * Get shipping charge
   * 
   * @returns Promise<string>
   */
  async getShippingCharge(): Promise<string> {
    try {
      return await this.getText(this.shippingCharge);
    } catch {
      return 'Free';
    }
  }

  /**
   * Get discount amount
   * 
   * @returns Promise<string>
   */
  async getDiscount(): Promise<string> {
    try {
      return await this.getText(this.discount);
    } catch {
      return '₹0';
    }
  }

  /**
   * Get total price
   * 
   * @returns Promise<string>
   */
  async getTotalPrice(): Promise<string> {
    return await this.getText(this.totalPrice);
  }

  /**
   * Apply promo code
   * 
   * @param promoCode - Promo code to apply
   * @returns Promise<void>
   */
  async applyPromoCode(promoCode: string): Promise<void> {
    await this.click(this.promoCodeInput);
    await this.type(this.promoCodeInput, promoCode);
    await this.click(this.applyPromoButton);
    
    console.log(`[Cart] Applied promo code: ${promoCode}`);
    
    // Wait for response
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Proceed to checkout
   * 
   * @returns Promise<void>
   */
  async proceedToCheckout(): Promise<void> {
    await this.scrollToElement(this.proceedToCheckoutButton);
    await this.click(this.proceedToCheckoutButton);
    
    console.log('[Cart] Clicked "Proceed to Checkout" button');
    
    // Wait for checkout page to load
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Continue shopping
   * 
   * @returns Promise<void>
   */
  async continueShopping(): Promise<void> {
    await this.click(this.continueShopping);
    console.log('[Cart] Clicked "Continue Shopping" button');
    
    // Wait for page to load
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify cart page is loaded
   * 
   * @returns Promise<boolean>
   */
  async isCartPageLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.cartHeader, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Assert cart has items
   * 
   * @returns Promise<void>
   */
  async assertCartHasItems(): Promise<void> {
    const count = await this.getCartItemCount();
    if (count === 0) {
      throw new Error('Cart is empty');
    }
    console.log(`[Cart] ✓ Cart has ${count} item(s)`);
  }

  /**
   * Assert item is in cart
   * 
   * @param itemName - Name of item to find
   * @returns Promise<void>
   */
  async assertItemInCart(itemName: string): Promise<void> {
    const count = await this.getCartItemCount();
    
    for (let i = 0; i < count; i++) {
      const name = await this.getItemNameByIndex(i);
      if (name.toLowerCase().includes(itemName.toLowerCase())) {
        console.log(`[Cart] ✓ Item "${itemName}" found in cart`);
        return;
      }
    }
    
    throw new Error(`Item "${itemName}" not found in cart`);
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
   * Verify on cart page
   * 
   * @returns Promise<boolean>
   */
  async isOnCartPage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('/cart');
  }
}

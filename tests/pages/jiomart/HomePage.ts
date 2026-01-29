/**
 * Jio Mart Home Page Object
 * 
 * Represents the Jio Mart home page with all interactions and assertions.
 * Handles location popup, navigation, and search functionality.
 * 
 * @class HomePage
 * @extends BasePage
 */

import { Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class HomePage extends BasePage {
  /**
   * Page URL
   */
  readonly pageUrl = 'https://store1.jiomartjcp.com/';

  /**
   * Location popup locators
   */
  readonly locationPopup = this.page.locator('[data-testid="location-popup"]');
  readonly locationPopupTitle = this.page.locator('text=Select your location');
  readonly enableLocationButton = this.page.locator('button:has-text("Enable Location")');
  readonly useDefaultLocationButton = this.page.locator('button:has-text("Use Default Location")');
  readonly locationPopupCloseButton = this.page.locator('[data-testid="location-popup-close"]');
  readonly locationConfirmButton = this.page.locator('button:has-text("Confirm")');

  /**
   * Search and navigation locators
   */
  readonly searchInput = this.page.locator('input[placeholder*="Search"]');
  readonly searchButton = this.page.locator('button[aria-label="Search"]');
  readonly cartIcon = this.page.locator('[data-testid="cart-icon"]');
  readonly cartCount = this.page.locator('[data-testid="cart-count"]');

  /**
   * Header and navigation locators
   */
  readonly header = this.page.locator('header');
  readonly logo = this.page.locator('[data-testid="jiomart-logo"]');
  readonly userMenu = this.page.locator('[data-testid="user-menu"]');

  /**
   * Banner and promotional locators
   */
  readonly mainBanner = this.page.locator('[data-testid="main-banner"]');
  readonly categorySection = this.page.locator('[data-testid="category-section"]');

  /**
   * Constructor
   * 
   * @param page - Playwright page object
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to home page
   * 
   * @returns Promise<void>
   */
  async goto(): Promise<void> {
    await this.page.goto(this.pageUrl, { waitUntil: 'networkidle' });
  }

  /**
   * Handle location popup by enabling default location
   * 
   * Waits for location popup to appear and clicks "Use Default Location" button.
   * This is the primary flow for location handling.
   * 
   * @returns Promise<void>
   */
  async handleLocationPopup(): Promise<void> {
    try {
      // Wait for location popup to be visible
      await this.waitForElement(this.locationPopup, 5000);
      
      // Log popup appearance
      console.log('[HomePage] Location popup detected');
      
      // Check if default location button is available
      const isDefaultLocationVisible = await this.isVisible(this.useDefaultLocationButton);
      
      if (isDefaultLocationVisible) {
        // Click "Use Default Location" button
        await this.click(this.useDefaultLocationButton);
        console.log('[HomePage] Clicked "Use Default Location" button');
        
        // Wait for popup to close
        await this.waitForElementToDisappear(this.locationPopup, 5000);
        console.log('[HomePage] Location popup closed successfully');
      } else {
        // Fallback: Try to close popup with close button
        const isCloseButtonVisible = await this.isVisible(this.locationPopupCloseButton);
        if (isCloseButtonVisible) {
          await this.click(this.locationPopupCloseButton);
          console.log('[HomePage] Closed location popup with close button');
        }
      }
    } catch (error) {
      console.warn('[HomePage] Location popup not found or already closed:', error);
      // Location popup may not appear in all scenarios, so we continue
    }
  }

  /**
   * Handle location popup by enabling device location
   * 
   * Alternative flow for enabling device location access.
   * 
   * @returns Promise<void>
   */
  async handleLocationPopupWithDeviceLocation(): Promise<void> {
    try {
      await this.waitForElement(this.locationPopup, 5000);
      
      const isEnableLocationVisible = await this.isVisible(this.enableLocationButton);
      
      if (isEnableLocationVisible) {
        await this.click(this.enableLocationButton);
        console.log('[HomePage] Clicked "Enable Location" button');
        
        // Wait for popup to close
        await this.waitForElementToDisappear(this.locationPopup, 5000);
      }
    } catch (error) {
      console.warn('[HomePage] Could not enable device location:', error);
    }
  }

  /**
   * Search for a product
   * 
   * @param searchTerm - Product search term (e.g., "milk")
   * @returns Promise<void>
   */
  async searchProduct(searchTerm: string): Promise<void> {
    // Click search input
    await this.click(this.searchInput);
    
    // Type search term
    await this.type(this.searchInput, searchTerm);
    
    console.log(`[HomePage] Searched for: ${searchTerm}`);
    
    // Wait for search results to load
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Submit search
   * 
   * @returns Promise<void>
   */
  async submitSearch(): Promise<void> {
    // Press Enter or click search button
    await this.page.keyboard.press('Enter');
    
    // Wait for PLP to load
    await this.page.waitForLoadState('networkidle');
    
    console.log('[HomePage] Search submitted');
  }

  /**
   * Get current cart count
   * 
   * @returns Promise<number> - Number of items in cart
   */
  async getCartCount(): Promise<number> {
    try {
      const countText = await this.getText(this.cartCount);
      return parseInt(countText, 10) || 0;
    } catch {
      return 0;
    }
  }

  /**
   * Click on cart icon
   * 
   * @returns Promise<void>
   */
  async clickCart(): Promise<void> {
    await this.click(this.cartIcon);
    console.log('[HomePage] Clicked cart icon');
  }

  /**
   * Verify home page is loaded
   * 
   * @returns Promise<boolean>
   */
  async isHomePageLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.header, 5000);
      await this.waitForElement(this.searchInput, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Verify logo is visible
   * 
   * @returns Promise<boolean>
   */
  async isLogoVisible(): Promise<boolean> {
    return await this.isVisible(this.logo);
  }

  /**
   * Assert home page is fully loaded
   * 
   * @returns Promise<void>
   */
  async assertHomePageLoaded(): Promise<void> {
    await this.assertVisible(this.header, 'Header should be visible on home page');
    await this.assertVisible(this.searchInput, 'Search input should be visible on home page');
    await this.assertVisible(this.logo, 'Jio Mart logo should be visible');
  }

  /**
   * Assert location popup is visible
   * 
   * @returns Promise<void>
   */
  async assertLocationPopupVisible(): Promise<void> {
    await this.assertVisible(this.locationPopup, 'Location popup should be visible');
  }

  /**
   * Assert location popup is closed
   * 
   * @returns Promise<void>
   */
  async assertLocationPopupClosed(): Promise<void> {
    await this.assertHidden(this.locationPopup, 'Location popup should be closed');
  }

  /**
   * Get page title
   * 
   * @returns Promise<string>
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Verify page URL
   * 
   * @returns Promise<boolean>
   */
  async isOnHomePage(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('jiomartjcp.com') && !url.includes('/products') && !url.includes('/product');
  }
}

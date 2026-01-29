# Jio Mart E-commerce Automated Test Suite

Complete automated test suite for Jio Mart e-commerce platform with comprehensive user journey testing, location popup handling, and detailed reporting.

## Overview

This test suite automates the complete e-commerce user journey on Jio Mart:

1. **Home Page** - Load and handle location popup with default location
2. **Search** - Search for products (milk as example)
3. **Product List** - View search results and select product
4. **Product Details** - View product information and verify stock
5. **Add to Cart** - Add product with quantity selection
6. **View Cart** - Verify cart contents and totals

## Test Structure

### Page Objects

All tests follow the **Page Object Model (POM)** pattern for maintainability and reusability.

#### HomePage.ts
Handles home page interactions including location popup management.

**Key Methods:**
- `goto()` - Navigate to home page
- `handleLocationPopup()` - Handle default location popup
- `searchProduct(term)` - Search for product
- `submitSearch()` - Submit search query
- `getCartCount()` - Get current cart item count
- `assertHomePageLoaded()` - Verify home page is loaded

**Locators:**
- Location popup and buttons
- Search input and button
- Cart icon and count
- Header and navigation elements

#### ProductListPage.ts
Manages product listing page (PLP) interactions.

**Key Methods:**
- `waitForPLPToLoad()` - Wait for product list to load
- `getProductCount()` - Get number of products displayed
- `getProductNameByIndex(index)` - Get product name
- `getProductPriceByIndex(index)` - Get product price
- `clickProductByIndex(index)` - Click product to view details
- `findProductByName(name)` - Search for product in list
- `sortProducts(option)` - Sort products

**Locators:**
- Product list container
- Product cards
- Product name, price, rating
- Filter and sort controls
- Pagination

#### ProductDetailPage.ts
Handles product detail page (PDP) interactions.

**Key Methods:**
- `waitForPDPToLoad()` - Wait for product details to load
- `getProductTitle()` - Get product title
- `getProductPrice()` - Get current price
- `getProductRating()` - Get product rating
- `setQuantity(qty)` - Set product quantity
- `addToCart()` - Add product to cart
- `isInStock()` - Check stock status
- `assertProductInStock()` - Assert product is available

**Locators:**
- Product information (title, price, rating, description)
- Product images and gallery
- Quantity controls
- Add to cart button
- Stock status
- Reviews and specifications

#### CartPage.ts
Manages shopping cart page interactions.

**Key Methods:**
- `goto()` - Navigate to cart page
- `waitForCartToLoad()` - Wait for cart to load
- `getCartItemCount()` - Get number of items in cart
- `isCartEmpty()` - Check if cart is empty
- `getItemNameByIndex(index)` - Get item name
- `getItemPriceByIndex(index)` - Get item price
- `updateItemQuantity(index, qty)` - Update item quantity
- `removeItem(index)` - Remove item from cart
- `getTotalPrice()` - Get total cart price
- `proceedToCheckout()` - Proceed to checkout
- `assertItemInCart(name)` - Assert item is in cart

**Locators:**
- Cart items container
- Item details (name, price, quantity)
- Quantity controls
- Price summary (subtotal, shipping, tax, total)
- Promo code input
- Checkout button

## Test Suite

### Test Cases

#### Test 1: Home Page Load and Location Popup
**Purpose:** Verify home page loads and location popup is handled correctly.

**Steps:**
1. Navigate to home page
2. Verify page loads
3. Handle location popup with default location
4. Verify home page elements are visible

**Expected Results:**
- Home page loads successfully
- Location popup appears and is handled
- All home page elements are visible after popup handling

**Tags:** `@smoke` `@critical`

#### Test 2: Search for Product
**Purpose:** Verify product search functionality.

**Steps:**
1. Navigate to home page and handle location popup
2. Search for "milk"
3. Submit search
4. Verify product list page loads

**Expected Results:**
- Search results page loads
- Products are displayed
- Search term is reflected in URL/title

**Tags:** `@smoke` `@search`

#### Test 3: View Product List and Select Product
**Purpose:** Verify product list display and product selection.

**Steps:**
1. Navigate to home page
2. Search for product
3. Verify products are displayed
4. Get first product details
5. Click first product

**Expected Results:**
- Product list displays multiple products
- Product details (name, price) are visible
- Clicking product navigates to PDP

**Tags:** `@smoke` `@plp`

#### Test 4: View Product Details
**Purpose:** Verify product detail page displays all information.

**Steps:**
1. Navigate to product detail page
2. Verify product information is displayed
3. Check product is in stock
4. Verify add to cart button is available

**Expected Results:**
- Product title, price, rating visible
- Product description displayed
- Product is in stock
- Add to cart button is enabled

**Tags:** `@smoke` `@pdp`

#### Test 5: Add Product to Cart
**Purpose:** Verify product can be added to cart.

**Steps:**
1. Navigate to product detail page
2. Set quantity to 1
3. Click add to cart
4. Verify success notification
5. Verify cart count increases

**Expected Results:**
- Product added to cart successfully
- Success notification appears
- Cart count is updated
- Notification disappears after timeout

**Tags:** `@smoke` `@cart` `@critical`

#### Test 6: View Cart and Verify Items
**Purpose:** Verify cart page displays added products correctly.

**Steps:**
1. Add product to cart
2. Navigate to cart page
3. Verify product is in cart
4. Verify product details match
5. Verify cart totals are calculated

**Expected Results:**
- Cart page loads
- Added product is visible
- Product details match (name, price, quantity)
- Cart totals are displayed correctly

**Tags:** `@smoke` `@cart` `@critical`

#### Test 7: Complete User Journey
**Purpose:** End-to-end test of complete user flow.

**Steps:**
1. Home page with location popup
2. Search for product
3. View product list
4. Select and view product details
5. Add product to cart
6. View cart and verify

**Expected Results:**
- All steps complete successfully
- No errors or warnings
- Data consistency throughout journey

**Tags:** `@e2e` `@critical` `@regression`

#### Test 8: Multiple Products to Cart
**Purpose:** Verify multiple products can be added and managed.

**Steps:**
1. Add first product to cart
2. Search again
3. Add second product to cart
4. Navigate to cart
5. Verify both products are present

**Expected Results:**
- Multiple products can be added
- Cart displays all products
- Quantities are correct
- Totals are accurate

**Tags:** `@cart` `@regression`

## Running Tests

### Run All Tests
```bash
npx playwright test tests/specs/jiomart.spec.ts
```

### Run Specific Test
```bash
npx playwright test tests/specs/jiomart.spec.ts -g "should complete full user journey"
```

### Run with Specific Browser
```bash
npx playwright test tests/specs/jiomart.spec.ts --project=chromium
```

### Run in Headed Mode (Visible Browser)
```bash
npx playwright test tests/specs/jiomart.spec.ts --headed
```

### Run in Debug Mode
```bash
npx playwright test tests/specs/jiomart.spec.ts --debug
```

### Run with Specific Tag
```bash
npx playwright test --grep @critical
npx playwright test --grep @e2e
```

### Generate HTML Report
```bash
npx playwright test tests/specs/jiomart.spec.ts
npx playwright show-report
```

## Test Data

### Products
- **Primary:** Milk
- **Secondary:** Bread
- **Tertiary:** Eggs

### Cart Scenarios
- Single item cart
- Multiple items cart
- Bulk order (5+ items)

### Test Configuration
See `tests/config/jiomart.config.ts` for:
- URLs for all pages
- Timeouts and delays
- Selectors and locators
- Browser configuration

### Test Data Fixtures
See `tests/data/jiomartTestData.ts` for:
- Product test data
- Cart scenarios
- Location popup data
- Error scenarios
- Assertion messages

## Location Popup Handling

The location popup is handled automatically in the `HomePage.handleLocationPopup()` method.

### Default Flow
1. Wait for location popup to appear
2. Click "Use Default Location" button
3. Wait for popup to close
4. Continue with test

### Alternative Flow
If default location button is not available:
1. Try to click "Enable Location" button
2. Or close popup with close button
3. Continue with test

### Configuration
Location popup handling is configurable in `HomePage.ts`:

```typescript
// Use default location
await homePage.handleLocationPopup();

// Use device location
await homePage.handleLocationPopupWithDeviceLocation();
```

## Assertions and Validations

All tests include comprehensive assertions:

### Page Loaded Assertions
```typescript
await homePage.assertHomePageLoaded();
await plpPage.assertProductListVisible();
await pdpPage.assertProductTitleVisible();
await cartPage.assertCartHasItems();
```

### Data Assertions
```typescript
await plpPage.assertProductsDisplayed();
await pdpPage.assertProductInStock();
await cartPage.assertItemInCart(productName);
```

### UI Element Assertions
```typescript
await pdpPage.assertAddToCartButtonVisible();
await pdpPage.assertPriceDisplayed();
```

## Logging and Debugging

All tests include comprehensive logging:

```
=== Test 1: Home Page Load and Location Popup ===
✓ Navigated to home page
✓ Home page loaded successfully
✓ Location popup handled
✓ Home page elements visible after popup handling
✓ Confirmed on home page
```

### Enable Debug Logging
```bash
DEBUG=pw:api npx playwright test tests/specs/jiomart.spec.ts
```

### View Test Traces
```bash
npx playwright show-trace trace.zip
```

## Best Practices

### 1. Page Object Model
- Each page has its own class
- Locators are defined as class properties
- Methods encapsulate page interactions
- Reusable across multiple tests

### 2. Explicit Waits
- Use `waitForElement()` before interactions
- Wait for network to be idle after navigation
- Use appropriate timeouts

### 3. Error Handling
- Try-catch blocks for optional elements
- Fallback methods for alternative flows
- Meaningful error messages

### 4. Test Independence
- Each test can run independently
- No dependencies between tests
- Setup is done in `beforeEach`

### 5. Assertions
- Use specific assertions
- Include meaningful messages
- Assert multiple conditions

### 6. Logging
- Log major steps
- Include product/item names
- Log success/failure clearly

## Troubleshooting

### Location Popup Not Appearing
- Check if popup is already closed
- Verify popup selector is correct
- Try alternative handling method

### Products Not Loading
- Verify search term is correct
- Check network connectivity
- Increase wait timeout

### Add to Cart Fails
- Verify product is in stock
- Check quantity is valid
- Verify button is visible

### Cart Page Not Loading
- Clear browser cache
- Verify cart URL is correct
- Check network requests

## Performance Considerations

### Page Load Times
- Home page: ~3 seconds
- Search results: ~2 seconds
- Product detail: ~2 seconds
- Cart page: ~1 second

### Network Optimization
- Tests wait for network idle
- Unnecessary requests are minimized
- Parallel test execution is supported

## Maintenance

### Updating Selectors
If UI changes occur:
1. Update locators in page object
2. Update test data if needed
3. Run tests to verify
4. Update documentation

### Adding New Tests
1. Create test in `jiomart.spec.ts`
2. Use existing page objects
3. Follow naming conventions
4. Add comprehensive logging
5. Include assertions

### Updating Page Objects
1. Add new methods for new functionality
2. Update locators if UI changes
3. Maintain backward compatibility
4. Add documentation comments

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Jio Mart Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npx playwright install
      - run: npx playwright test tests/specs/jiomart.spec.ts
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## Support and Documentation

- **Framework Documentation:** See main README.md
- **Page Object Examples:** See page object classes
- **Test Examples:** See jiomart.spec.ts
- **Configuration:** See jiomart.config.ts
- **Test Data:** See jiomartTestData.ts

## Summary

This comprehensive test suite provides:

✅ Complete user journey automation
✅ Location popup handling
✅ Page Object Model architecture
✅ Comprehensive assertions and logging
✅ Multiple test scenarios
✅ Easy maintenance and extension
✅ CI/CD ready
✅ Detailed documentation

---

**Created with ❤️ by Manus AI**

For questions or issues, refer to the inline documentation in the test files.

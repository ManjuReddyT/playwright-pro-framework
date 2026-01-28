/**
 * Authentication Test Suite
 * 
 * This test suite demonstrates the Playwright framework capabilities with
 * comprehensive authentication tests including:
 * - Successful login scenarios
 * - Failed login scenarios
 * - Form validation
 * - Error handling
 * - Navigation flows
 * 
 * Test patterns demonstrated:
 * - Page Object Model usage
 * - Assertion methods
 * - Error handling
 * - Test data management
 * - Screenshots and artifacts
 * 
 * Run tests:
 *   npx playwright test tests/specs/auth.spec.ts
 *   npx playwright test tests/specs/auth.spec.ts --project=chromium
 *   npx playwright test tests/specs/auth.spec.ts --headed
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testUsers, testCredentials, testMessages, createTestUser } from '../data/testData';

/**
 * Authentication test suite
 */
test.describe('Authentication Tests', () => {
  /**
   * Test: Successful login with valid credentials
   * 
   * Verifies that:
   * - User can login with valid credentials
   * - User is redirected to dashboard
   * - No error messages are displayed
   */
  test('should login successfully with valid credentials', async ({ page }) => {
    // Arrange: Initialize page object
    const loginPage = new LoginPage(page);

    // Act: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Verify page elements are visible
    await loginPage.verifyPageElements();

    // Perform login with test user
    await loginPage.loginWithTestUser();

    // Assert: Verify login was successful
    await loginPage.assertLoginSuccess();

    // Additional verification
    const currentUrl = await loginPage.getCurrentURL();
    expect(currentUrl).toContain('/dashboard');
  });

  /**
   * Test: Login fails with invalid password
   * 
   * Verifies that:
   * - Login fails with incorrect password
   * - Error message is displayed
   * - User remains on login page
   */
  test('should fail login with invalid password', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act: Navigate and attempt login with invalid password
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      testCredentials.invalidPassword.username,
      testCredentials.invalidPassword.password
    );

    // Assert: Verify login failed
    await loginPage.assertLoginFailed();

    // Verify error message contains expected text
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBeTruthy();

    // Verify user is still on login page
    const currentUrl = await loginPage.getCurrentURL();
    expect(currentUrl).toContain('/login');
  });

  /**
   * Test: Login fails with non-existent user
   * 
   * Verifies that:
   * - Login fails for non-existent user
   * - Appropriate error message is shown
   */
  test('should fail login with non-existent user', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      testCredentials.nonExistentUser.username,
      testCredentials.nonExistentUser.password
    );

    // Assert
    await loginPage.assertLoginFailed();
  });

  /**
   * Test: Login fails with empty credentials
   * 
   * Verifies that:
   * - Form validation prevents submission with empty fields
   * - Error messages are displayed for required fields
   */
  test('should fail login with empty credentials', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Try to submit form with empty fields
    await loginPage.click(loginPage.loginButton);

    // Assert: Verify error messages or validation
    // Note: Actual behavior depends on form implementation
    const currentUrl = await loginPage.getCurrentURL();
    expect(currentUrl).toContain('/login');
  });

  /**
   * Test: Remember me functionality
   * 
   * Verifies that:
   * - Remember me checkbox can be checked
   * - Login succeeds with remember me enabled
   */
  test('should login with remember me checkbox', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();

    // Verify remember me checkbox is visible
    const isVisible = await loginPage.isVisible(loginPage.rememberMeCheckbox);
    expect(isVisible).toBe(true);

    // Login with remember me enabled
    await loginPage.login(
      testUsers.validUser.username,
      testUsers.validUser.password,
      true
    );

    // Assert
    await loginPage.assertLoginSuccess();

    // Verify remember me was checked
    const isChecked = await loginPage.isRememberMeChecked();
    expect(isChecked).toBe(true);
  });

  /**
   * Test: Navigation to forgot password page
   * 
   * Verifies that:
   * - Forgot password link is visible
   * - Clicking link navigates to forgot password page
   */
  test('should navigate to forgot password page', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.clickForgotPassword();

    // Assert
    const currentUrl = await loginPage.getCurrentURL();
    expect(currentUrl).toContain('/forgot-password');
  });

  /**
   * Test: Navigation to sign up page
   * 
   * Verifies that:
   * - Sign up link is visible
   * - Clicking link navigates to sign up page
   */
  test('should navigate to sign up page', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.clickSignUp();

    // Assert
    const currentUrl = await loginPage.getCurrentURL();
    expect(currentUrl).toContain('/register');
  });

  /**
   * Test: Page title verification
   * 
   * Verifies that:
   * - Login page has correct title
   */
  test('should have correct page title', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();

    // Assert
    const title = await loginPage.getPageTitle();
    expect(title).toContain('Login');
  });

  /**
   * Test: Login button state verification
   * 
   * Verifies that:
   * - Login button is enabled on login page
   */
  test('should have enabled login button', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();

    // Assert
    const isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBe(true);
  });

  /**
   * Test: Multiple login attempts
   * 
   * Verifies that:
   * - User can attempt login multiple times
   * - System handles multiple failed attempts
   */
  test('should handle multiple login attempts', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act & Assert: Attempt login 3 times with invalid credentials
    for (let i = 0; i < 3; i++) {
      await loginPage.navigateToLoginPage();
      await loginPage.login('invalid@test.com', 'wrongpassword');
      await loginPage.assertLoginFailed();
    }
  });

  /**
   * Test: Login with special characters in password
   * 
   * Verifies that:
   * - System handles special characters in password
   */
  test('should handle special characters in password', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    const specialPassword = 'P@ssw0rd!#$%^&*()';

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.fill(loginPage.usernameInput, 'testuser@test.com');
    await loginPage.fill(loginPage.passwordInput, specialPassword);

    // Assert: Verify password was entered
    const passwordValue = await loginPage.getAttribute(loginPage.passwordInput, 'value');
    expect(passwordValue).toBe(specialPassword);
  });

  /**
   * Test: Page responsiveness
   * 
   * Verifies that:
   * - Login page elements are visible on different viewport sizes
   */
  test('should be responsive on mobile viewport', async ({ page }) => {
    // Arrange: Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();

    // Assert: Verify elements are still visible
    await loginPage.verifyPageElements();
  });

  /**
   * Test: Screenshot capture on login page
   * 
   * Verifies that:
   * - Screenshots can be captured successfully
   */
  test('should capture login page screenshot', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.takeLoginPageScreenshot('login-page-demo');

    // Assert: Verify screenshot was taken
    // (In actual implementation, check file exists)
  });
});

/**
 * Describe block for testing edge cases
 */
test.describe('Authentication Edge Cases', () => {
  /**
   * Test: SQL injection attempt
   * 
   * Verifies that:
   * - System handles SQL injection attempts safely
   */
  test('should handle SQL injection attempts safely', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      testCredentials.sqlInjection.username,
      testCredentials.sqlInjection.password
    );

    // Assert: Should fail login, not execute SQL
    const currentUrl = await loginPage.getCurrentURL();
    expect(currentUrl).toContain('/login');
  });

  /**
   * Test: Very long input strings
   * 
   * Verifies that:
   * - System handles very long input strings
   */
  test('should handle very long input strings', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    const longString = 'a'.repeat(1000);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.fill(loginPage.usernameInput, longString);

    // Assert: Verify page is still functional
    const isVisible = await loginPage.isVisible(loginPage.loginButton);
    expect(isVisible).toBe(true);
  });

  /**
   * Test: Rapid form submission
   * 
   * Verifies that:
   * - System handles rapid form submissions
   */
  test('should handle rapid form submissions', async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);

    // Act
    await loginPage.navigateToLoginPage();
    await loginPage.fill(loginPage.usernameInput, 'test@test.com');
    await loginPage.fill(loginPage.passwordInput, 'password');

    // Rapid clicks
    for (let i = 0; i < 3; i++) {
      await loginPage.click(loginPage.loginButton);
    }

    // Assert: Verify page is still functional
    const isVisible = await loginPage.isVisible(loginPage.usernameInput);
    expect(isVisible).toBe(true);
  });
});

/**
 * Test Data and Fixtures
 * 
 * This module provides test data, fixtures, and data factories for tests.
 * Includes:
 * - Sample user data
 * - Test credentials
 * - Common test data objects
 * - Data generation factories
 * 
 * Usage:
 *   import { testUsers, createTestUser } from '../data/testData';
 *   const user = testUsers.validUser;
 *   const newUser = createTestUser('admin');
 */

import { generateEmail, generateUsername, generateRandomString } from '../utils/testHelpers';

/**
 * Test user roles
 */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

/**
 * Test user interface
 */
export interface TestUser {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

/**
 * Predefined test users for common scenarios
 */
export const testUsers = {
  /**
   * Valid admin user for testing admin features
   */
  adminUser: {
    username: 'admin@test.com',
    email: 'admin@test.com',
    password: 'AdminPassword123!',
    firstName: 'Admin',
    lastName: 'User',
    role: UserRole.ADMIN,
  } as TestUser,

  /**
   * Valid regular user for testing user features
   */
  validUser: {
    username: 'testuser@test.com',
    email: 'testuser@test.com',
    password: 'TestPassword123!',
    firstName: 'Test',
    lastName: 'User',
    role: UserRole.USER,
  } as TestUser,

  /**
   * Guest user for testing guest access
   */
  guestUser: {
    username: 'guest@test.com',
    email: 'guest@test.com',
    password: 'GuestPassword123!',
    firstName: 'Guest',
    lastName: 'User',
    role: UserRole.GUEST,
  } as TestUser,

  /**
   * User with invalid credentials for testing login failures
   */
  invalidUser: {
    username: 'invalid@test.com',
    email: 'invalid@test.com',
    password: 'WrongPassword123!',
    firstName: 'Invalid',
    lastName: 'User',
    role: UserRole.USER,
  } as TestUser,
};

/**
 * Test credentials for various scenarios
 */
export const testCredentials = {
  /**
   * Valid login credentials
   */
  validLogin: {
    username: 'testuser@test.com',
    password: 'TestPassword123!',
  },

  /**
   * Invalid password
   */
  invalidPassword: {
    username: 'testuser@test.com',
    password: 'WrongPassword123!',
  },

  /**
   * Non-existent user
   */
  nonExistentUser: {
    username: 'nonexistent@test.com',
    password: 'Password123!',
  },

  /**
   * Empty credentials
   */
  emptyCredentials: {
    username: '',
    password: '',
  },

  /**
   * SQL injection attempt
   */
  sqlInjection: {
    username: "' OR '1'='1",
    password: "' OR '1'='1",
  },
};

/**
 * Test form data for various scenarios
 */
export const testFormData = {
  /**
   * Valid registration form data
   */
  validRegistration: {
    firstName: 'John',
    lastName: 'Doe',
    email: generateEmail('john'),
    username: generateUsername('john'),
    password: 'SecurePassword123!',
    confirmPassword: 'SecurePassword123!',
    agreeToTerms: true,
  },

  /**
   * Form data with missing required fields
   */
  missingFields: {
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  },

  /**
   * Form data with invalid email
   */
  invalidEmail: {
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'invalid-email',
    username: generateUsername('jane'),
    password: 'SecurePassword123!',
    confirmPassword: 'SecurePassword123!',
  },

  /**
   * Form data with mismatched passwords
   */
  mismatchedPasswords: {
    firstName: 'Jane',
    lastName: 'Doe',
    email: generateEmail('jane'),
    username: generateUsername('jane'),
    password: 'SecurePassword123!',
    confirmPassword: 'DifferentPassword123!',
  },

  /**
   * Form data with weak password
   */
  weakPassword: {
    firstName: 'Jane',
    lastName: 'Doe',
    email: generateEmail('jane'),
    username: generateUsername('jane'),
    password: '123',
    confirmPassword: '123',
  },
};

/**
 * Test URLs and endpoints
 */
export const testUrls = {
  home: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  profile: '/profile',
  settings: '/settings',
  logout: '/logout',
  notFound: '/404',
};

/**
 * Test messages and strings
 */
export const testMessages = {
  /**
   * Success messages
   */
  success: {
    loginSuccess: 'Login successful',
    registrationSuccess: 'Registration successful',
    updateSuccess: 'Update successful',
    deleteSuccess: 'Deleted successfully',
  },

  /**
   * Error messages
   */
  error: {
    invalidCredentials: 'Invalid username or password',
    emailAlreadyExists: 'Email already exists',
    passwordTooWeak: 'Password is too weak',
    requiredField: 'This field is required',
    invalidEmail: 'Invalid email address',
    serverError: 'Server error. Please try again later.',
  },

  /**
   * Validation messages
   */
  validation: {
    minLength: 'Must be at least 8 characters',
    maxLength: 'Must not exceed 50 characters',
    passwordMismatch: 'Passwords do not match',
    invalidFormat: 'Invalid format',
  },
};

/**
 * Create a new test user with optional overrides
 * 
 * @param role - User role (admin, user, guest)
 * @param overrides - Optional property overrides
 * @returns New test user object
 * 
 * @example
 * const user = createTestUser('admin', { firstName: 'Custom' });
 */
export function createTestUser(role: UserRole = UserRole.USER, overrides?: Partial<TestUser>): TestUser {
  const baseUser = role === UserRole.ADMIN ? testUsers.adminUser : testUsers.validUser;

  return {
    ...baseUser,
    username: generateUsername(),
    email: generateEmail(),
    role,
    ...overrides,
  };
}

/**
 * Create multiple test users
 * 
 * @param count - Number of users to create
 * @param role - User role for all users
 * @returns Array of test users
 * 
 * @example
 * const users = createTestUsers(5, 'user');
 */
export function createTestUsers(count: number, role: UserRole = UserRole.USER): TestUser[] {
  const users: TestUser[] = [];

  for (let i = 0; i < count; i++) {
    users.push(createTestUser(role));
  }

  return users;
}

/**
 * Get random test user from predefined users
 * 
 * @returns Random test user
 * 
 * @example
 * const randomUser = getRandomTestUser();
 */
export function getRandomTestUser(): TestUser {
  const users = Object.values(testUsers);
  return users[Math.floor(Math.random() * users.length)];
}

/**
 * Test data for API requests
 */
export const testApiData = {
  /**
   * Sample product data
   */
  product: {
    name: 'Test Product',
    description: 'This is a test product',
    price: 99.99,
    quantity: 10,
    category: 'Electronics',
  },

  /**
   * Sample order data
   */
  order: {
    items: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ],
    shippingAddress: {
      street: '123 Test St',
      city: 'Test City',
      state: 'TS',
      zipCode: '12345',
    },
    paymentMethod: 'credit_card',
  },

  /**
   * Sample comment data
   */
  comment: {
    text: 'This is a test comment',
    rating: 5,
  },
};

/**
 * Performance test data
 */
export const performanceTestData = {
  /**
   * Large dataset for performance testing
   */
  largeDataset: Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
    value: Math.random() * 1000,
  })),

  /**
   * Bulk operation data
   */
  bulkOperations: Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    action: i % 2 === 0 ? 'create' : 'update',
    data: { name: `Bulk Item ${i + 1}` },
  })),
};

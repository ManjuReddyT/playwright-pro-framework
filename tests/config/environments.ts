/**
 * Environment Configuration
 * 
 * This module defines environment-specific configurations for test execution.
 * Supports multiple environments (local, staging, production) with different
 * base URLs, credentials, and test data.
 * 
 * Usage:
 *   const config = getEnvironmentConfig('staging');
 *   const baseUrl = config.baseUrl;
 */

/**
 * Environment configuration interface
 * Defines the structure of environment-specific settings
 */
export interface EnvironmentConfig {
  /** Environment name */
  name: string;
  /** Base URL for the application */
  baseUrl: string;
  /** API base URL */
  apiUrl: string;
  /** Test user credentials */
  credentials: {
    username: string;
    password: string;
    email: string;
  };
  /** Timeout settings (in milliseconds) */
  timeouts: {
    short: number;
    medium: number;
    long: number;
  };
  /** Feature flags for this environment */
  features: {
    [key: string]: boolean;
  };
}

/**
 * Local environment configuration
 * Used for development and local testing
 */
const LOCAL_CONFIG: EnvironmentConfig = {
  name: 'local',
  baseUrl: 'http://localhost:3000',
  apiUrl: 'http://localhost:3000/api',
  credentials: {
    username: 'testuser@local.com',
    password: 'TestPassword123!',
    email: 'testuser@local.com',
  },
  timeouts: {
    short: 3000,
    medium: 10000,
    long: 30000,
  },
  features: {
    analytics: true,
    notifications: true,
    darkMode: true,
  },
};

/**
 * Staging environment configuration
 * Used for pre-production testing
 */
const STAGING_CONFIG: EnvironmentConfig = {
  name: 'staging',
  baseUrl: 'https://staging.example.com',
  apiUrl: 'https://staging.example.com/api',
  credentials: {
    username: 'testuser@staging.com',
    password: 'StagingPassword123!',
    email: 'testuser@staging.com',
  },
  timeouts: {
    short: 5000,
    medium: 15000,
    long: 45000,
  },
  features: {
    analytics: true,
    notifications: true,
    darkMode: true,
  },
};

/**
 * Production environment configuration
 * Used for production testing (use with caution)
 */
const PRODUCTION_CONFIG: EnvironmentConfig = {
  name: 'production',
  baseUrl: 'https://example.com',
  apiUrl: 'https://example.com/api',
  credentials: {
    username: 'testuser@production.com',
    password: 'ProductionPassword123!',
    email: 'testuser@production.com',
  },
  timeouts: {
    short: 5000,
    medium: 15000,
    long: 45000,
  },
  features: {
    analytics: true,
    notifications: true,
    darkMode: true,
  },
};

/**
 * Map of all available environments
 */
const ENVIRONMENTS: Record<string, EnvironmentConfig> = {
  local: LOCAL_CONFIG,
  staging: STAGING_CONFIG,
  production: PRODUCTION_CONFIG,
};

/**
 * Get environment configuration by name
 * 
 * @param environmentName - Name of the environment (local, staging, production)
 * @returns Environment configuration object
 * @throws Error if environment is not found
 * 
 * @example
 * const config = getEnvironmentConfig('staging');
 * console.log(config.baseUrl); // https://staging.example.com
 */
export function getEnvironmentConfig(environmentName: string): EnvironmentConfig {
  const env = process.env.ENVIRONMENT || environmentName || 'staging';
  const config = ENVIRONMENTS[env.toLowerCase()];

  if (!config) {
    throw new Error(
      `Environment "${env}" not found. Available environments: ${Object.keys(ENVIRONMENTS).join(', ')}`
    );
  }

  return config;
}

/**
 * Get all available environment names
 * 
 * @returns Array of environment names
 * 
 * @example
 * const envs = getAvailableEnvironments();
 * console.log(envs); // ['local', 'staging', 'production']
 */
export function getAvailableEnvironments(): string[] {
  return Object.keys(ENVIRONMENTS);
}

/**
 * Validate environment configuration
 * Checks that all required fields are present and valid
 * 
 * @param config - Environment configuration to validate
 * @returns true if valid, throws error otherwise
 */
export function validateEnvironmentConfig(config: EnvironmentConfig): boolean {
  if (!config.name) throw new Error('Environment name is required');
  if (!config.baseUrl) throw new Error('Base URL is required');
  if (!config.apiUrl) throw new Error('API URL is required');
  if (!config.credentials.username) throw new Error('Username is required');
  if (!config.credentials.password) throw new Error('Password is required');

  return true;
}

/**
 * Database Schema
 * 
 * Defines the database tables for storing:
 * - Test run history
 * - Test results and metrics
 * - Test artifacts (screenshots, videos, traces)
 * - Test execution logs
 * 
 * All timestamps are stored in UTC.
 */

import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  json,
  boolean,
} from 'drizzle-orm/mysql-core';

/**
 * Core user table (from template)
 */
export const users = mysqlTable('users', {
  id: int('id').autoincrement().primaryKey(),
  openId: varchar('openId', { length: 64 }).notNull().unique(),
  name: text('name'),
  email: varchar('email', { length: 320 }),
  loginMethod: varchar('loginMethod', { length: 64 }),
  role: mysqlEnum('role', ['user', 'admin']).default('user').notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp('lastSignedIn').defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Test Runs Table
 * 
 * Stores information about each test execution run.
 * A run contains multiple test results.
 */
export const testRuns = mysqlTable('test_runs', {
  /** Unique run ID */
  id: int('id').autoincrement().primaryKey(),

  /** Reference to the user who triggered the run */
  userId: int('user_id').notNull(),

  /** Run name/title */
  name: varchar('name', { length: 255 }).notNull(),

  /** Test suite that was executed */
  suite: varchar('suite', { length: 255 }).notNull(),

  /** Browser used for testing */
  browser: mysqlEnum('browser', ['chromium', 'firefox', 'webkit', 'mobile-chrome', 'mobile-safari'])
    .notNull()
    .default('chromium'),

  /** Environment where tests ran */
  environment: varchar('environment', { length: 50 }).notNull().default('staging'),

  /** Overall status of the run */
  status: mysqlEnum('status', ['passed', 'failed', 'in-progress', 'cancelled']).notNull(),

  /** Total number of tests in the run */
  totalTests: int('total_tests').notNull().default(0),

  /** Number of passed tests */
  passedTests: int('passed_tests').notNull().default(0),

  /** Number of failed tests */
  failedTests: int('failed_tests').notNull().default(0),

  /** Number of skipped tests */
  skippedTests: int('skipped_tests').notNull().default(0),

  /** Total duration in milliseconds */
  duration: int('duration').notNull().default(0),

  /** Execution start time */
  startTime: timestamp('start_time').notNull(),

  /** Execution end time */
  endTime: timestamp('end_time'),

  /** Pass rate percentage */
  passRate: decimal('pass_rate', { precision: 5, scale: 2 }).default('0.00'),

  /** Additional metadata as JSON */
  metadata: json('metadata'),

  /** Record creation timestamp */
  createdAt: timestamp('created_at').defaultNow().notNull(),

  /** Record last update timestamp */
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export type TestRun = typeof testRuns.$inferSelect;
export type InsertTestRun = typeof testRuns.$inferInsert;

/**
 * Test Results Table
 * 
 * Stores detailed results for each individual test.
 * Multiple results belong to a single test run.
 */
export const testResults = mysqlTable('test_results', {
  /** Unique result ID */
  id: int('id').autoincrement().primaryKey(),

  /** Reference to the test run */
  runId: int('run_id').notNull(),

  /** Test name/title */
  testName: varchar('test_name', { length: 255 }).notNull(),

  /** Test suite/file */
  testFile: varchar('test_file', { length: 255 }).notNull(),

  /** Test status */
  status: mysqlEnum('status', ['passed', 'failed', 'skipped', 'timeout']).notNull(),

  /** Test execution duration in milliseconds */
  duration: int('duration').notNull().default(0),

  /** Error message if test failed */
  errorMessage: text('error_message'),

  /** Error stack trace */
  errorStack: text('error_stack'),

  /** Number of retries */
  retries: int('retries').notNull().default(0),

  /** Test tags/labels */
  tags: varchar('tags', { length: 255 }),

  /** Record creation timestamp */
  createdAt: timestamp('created_at').defaultNow().notNull(),

  /** Record last update timestamp */
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export type TestResult = typeof testResults.$inferSelect;
export type InsertTestResult = typeof testResults.$inferInsert;

/**
 * Test Artifacts Table
 * 
 * Stores references to test artifacts like screenshots, videos, and trace files.
 * Artifacts are stored in cloud storage (S3) with references in the database.
 */
export const testArtifacts = mysqlTable('test_artifacts', {
  /** Unique artifact ID */
  id: int('id').autoincrement().primaryKey(),

  /** Reference to the test result */
  resultId: int('result_id').notNull(),

  /** Artifact type */
  type: mysqlEnum('type', ['screenshot', 'video', 'trace', 'log', 'html']).notNull(),

  /** Artifact file name */
  fileName: varchar('file_name', { length: 255 }).notNull(),

  /** S3 file key/path */
  fileKey: varchar('file_key', { length: 512 }).notNull(),

  /** Public URL to access the artifact */
  url: text('url').notNull(),

  /** File size in bytes */
  fileSize: int('file_size').notNull().default(0),

  /** MIME type */
  mimeType: varchar('mime_type', { length: 100 }),

  /** Record creation timestamp */
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type TestArtifact = typeof testArtifacts.$inferSelect;
export type InsertTestArtifact = typeof testArtifacts.$inferInsert;

/**
 * Test Logs Table
 * 
 * Stores detailed execution logs for tests.
 * Includes console output, network requests, and custom log messages.
 */
export const testLogs = mysqlTable('test_logs', {
  /** Unique log ID */
  id: int('id').autoincrement().primaryKey(),

  /** Reference to the test result */
  resultId: int('result_id').notNull(),

  /** Log level */
  level: mysqlEnum('level', ['debug', 'info', 'warn', 'error']).notNull().default('info'),

  /** Log message */
  message: text('message').notNull(),

  /** Log timestamp */
  timestamp: timestamp('timestamp').defaultNow().notNull(),

  /** Additional context as JSON */
  context: json('context'),
});

export type TestLog = typeof testLogs.$inferSelect;
export type InsertTestLog = typeof testLogs.$inferInsert;

/**
 * Test Statistics Table
 * 
 * Stores aggregated statistics for trend analysis and reporting.
 * Updated periodically to track test performance over time.
 */
export const testStatistics = mysqlTable('test_statistics', {
  /** Unique statistic ID */
  id: int('id').autoincrement().primaryKey(),

  /** Reference to the user */
  userId: int('user_id').notNull(),

  /** Date for the statistic */
  date: timestamp('date').notNull(),

  /** Total test runs on this date */
  totalRuns: int('total_runs').notNull().default(0),

  /** Total tests executed */
  totalTests: int('total_tests').notNull().default(0),

  /** Total passed tests */
  passedTests: int('passed_tests').notNull().default(0),

  /** Total failed tests */
  failedTests: int('failed_tests').notNull().default(0),

  /** Average pass rate */
  avgPassRate: decimal('avg_pass_rate', { precision: 5, scale: 2 }).default('0.00'),

  /** Average execution time in milliseconds */
  avgDuration: int('avg_duration').notNull().default(0),

  /** Record creation timestamp */
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type TestStatistic = typeof testStatistics.$inferSelect;
export type InsertTestStatistic = typeof testStatistics.$inferInsert;

/**
 * Test Configurations Table
 * 
 * Stores saved test configurations for quick execution.
 * Users can create and reuse test execution profiles.
 */
export const testConfigurations = mysqlTable('test_configurations', {
  /** Unique configuration ID */
  id: int('id').autoincrement().primaryKey(),

  /** Reference to the user */
  userId: int('user_id').notNull(),

  /** Configuration name */
  name: varchar('name', { length: 255 }).notNull(),

  /** Configuration description */
  description: text('description'),

  /** Test suite to run */
  suite: varchar('suite', { length: 255 }).notNull(),

  /** Browser(s) to use */
  browsers: varchar('browsers', { length: 255 }).notNull(),

  /** Environment to test */
  environment: varchar('environment', { length: 50 }).notNull(),

  /** Number of parallel workers */
  workers: int('workers').notNull().default(4),

  /** Retry count */
  retries: int('retries').notNull().default(1),

  /** Timeout in milliseconds */
  timeout: int('timeout').notNull().default(30000),

  /** Whether to run in headless mode */
  headless: boolean('headless').notNull().default(true),

  /** Additional configuration as JSON */
  config: json('config'),

  /** Is this the default configuration */
  isDefault: boolean('is_default').notNull().default(false),

  /** Record creation timestamp */
  createdAt: timestamp('created_at').defaultNow().notNull(),

  /** Record last update timestamp */
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export type TestConfiguration = typeof testConfigurations.$inferSelect;
export type InsertTestConfiguration = typeof testConfigurations.$inferInsert;

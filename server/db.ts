/**
 * Database Helpers
 * 
 * This module provides helper functions for database operations.
 * Includes functions for:
 * - User management
 * - Test run tracking
 * - Test result storage
 * - Artifact management
 * - Statistics and reporting
 * 
 * All database operations are performed through these helpers
 * to maintain consistency and enable easy testing.
 */

import { eq, desc, and, gte, lte } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/mysql2';
import {
  InsertUser,
  users,
  testRuns,
  testResults,
  testArtifacts,
  testLogs,
  testStatistics,
  testConfigurations,
  InsertTestRun,
  InsertTestResult,
  InsertTestArtifact,
  InsertTestLog,
  InsertTestConfiguration,
} from '../drizzle/schema';
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

/**
 * Get or create database connection
 * 
 * @returns Drizzle database instance
 */
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn('[Database] Failed to connect:', error);
      _db = null;
    }
  }
  return _db;
}

/**
 * Upsert a user in the database
 * 
 * @param user - User data to upsert
 * @throws Error if database is unavailable
 */
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error('User openId is required for upsert');
  }

  const db = await getDb();
  if (!db) {
    console.warn('[Database] Cannot upsert user: database not available');
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ['name', 'email', 'loginMethod'] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error('[Database] Failed to upsert user:', error);
    throw error;
  }
}

/**
 * Get user by OpenID
 * 
 * @param openId - User's OpenID
 * @returns User object or undefined
 */
export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn('[Database] Cannot get user: database not available');
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Create a new test run
 * 
 * @param data - Test run data
 * @returns Created test run ID
 */
export async function createTestRun(data: InsertTestRun): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const result = await db.insert(testRuns).values(data);
  return (result as any).insertId || 0;
}

/**
 * Get test run by ID
 * 
 * @param runId - Test run ID
 * @returns Test run object or undefined
 */
export async function getTestRun(runId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(testRuns).where(eq(testRuns.id, runId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Get all test runs for a user
 * 
 * @param userId - User ID
 * @param limit - Maximum number of runs to return
 * @returns Array of test runs
 */
export async function getUserTestRuns(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(testRuns)
    .where(eq(testRuns.userId, userId))
    .orderBy(desc(testRuns.createdAt))
    .limit(limit);
}

/**
 * Update test run status
 * 
 * @param runId - Test run ID
 * @param status - New status
 * @param updates - Additional fields to update
 */
export async function updateTestRun(
  runId: number,
  status: string,
  updates?: Partial<InsertTestRun>
): Promise<void> {
  const db = await getDb();
  if (!db) return;

  await db
    .update(testRuns)
    .set({
      status: status as any,
      ...updates,
      updatedAt: new Date(),
    })
    .where(eq(testRuns.id, runId));
}

/**
 * Create a test result
 * 
 * @param data - Test result data
 * @returns Created result ID
 */
export async function createTestResult(data: InsertTestResult): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const result = await db.insert(testResults).values(data);
  return (result as any).insertId || 0;
}

/**
 * Get test results for a run
 * 
 * @param runId - Test run ID
 * @returns Array of test results
 */
export async function getTestResults(runId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(testResults).where(eq(testResults.runId, runId));
}

/**
 * Create a test artifact
 * 
 * @param data - Artifact data
 * @returns Created artifact ID
 */
export async function createTestArtifact(data: InsertTestArtifact): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const result = await db.insert(testArtifacts).values(data);
  return (result as any).insertId || 0;
}

/**
 * Get artifacts for a test result
 * 
 * @param resultId - Test result ID
 * @returns Array of artifacts
 */
export async function getTestArtifacts(resultId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(testArtifacts).where(eq(testArtifacts.resultId, resultId));
}

/**
 * Create a test log entry
 * 
 * @param data - Log data
 * @returns Created log ID
 */
export async function createTestLog(data: InsertTestLog): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const result = await db.insert(testLogs).values(data);
  return (result as any).insertId || 0;
}

/**
 * Get logs for a test result
 * 
 * @param resultId - Test result ID
 * @returns Array of logs
 */
export async function getTestLogs(resultId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(testLogs).where(eq(testLogs.resultId, resultId));
}

/**
 * Create or update test statistics
 * 
 * @param data - Statistics data
 */
export async function upsertTestStatistics(data: any): Promise<void> {
  const db = await getDb();
  if (!db) return;

  await db
    .insert(testStatistics)
    .values(data)
    .onDuplicateKeyUpdate({
      set: data,
    });
}

/**
 * Get test statistics for a user
 * 
 * @param userId - User ID
 * @param days - Number of days to look back
 * @returns Array of statistics
 */
export async function getUserTestStatistics(userId: number, days: number = 30) {
  const db = await getDb();
  if (!db) return [];

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return await db
    .select()
    .from(testStatistics)
    .where(
      and(eq(testStatistics.userId, userId), gte(testStatistics.date, startDate))
    )
    .orderBy(desc(testStatistics.date));
}

/**
 * Create a test configuration
 * 
 * @param data - Configuration data
 * @returns Created configuration ID
 */
export async function createTestConfiguration(data: InsertTestConfiguration): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const result = await db.insert(testConfigurations).values(data);
  return (result as any).insertId || 0;
}

/**
 * Get test configurations for a user
 * 
 * @param userId - User ID
 * @returns Array of configurations
 */
export async function getUserTestConfigurations(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(testConfigurations)
    .where(eq(testConfigurations.userId, userId))
    .orderBy(desc(testConfigurations.createdAt));
}

/**
 * Get test configuration by ID
 * 
 * @param configId - Configuration ID
 * @returns Configuration object or undefined
 */
export async function getTestConfiguration(configId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(testConfigurations)
    .where(eq(testConfigurations.id, configId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Update test configuration
 * 
 * @param configId - Configuration ID
 * @param data - Updated configuration data
 */
export async function updateTestConfiguration(
  configId: number,
  data: Partial<InsertTestConfiguration>
): Promise<void> {
  const db = await getDb();
  if (!db) return;

  await db
    .update(testConfigurations)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(testConfigurations.id, configId));
}

/**
 * Delete test configuration
 * 
 * @param configId - Configuration ID
 */
export async function deleteTestConfiguration(configId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;

  await db.delete(testConfigurations).where(eq(testConfigurations.id, configId));
}

/**
 * Get test run statistics summary
 * 
 * @param runId - Test run ID
 * @returns Statistics summary
 */
export async function getTestRunSummary(runId: number) {
  const db = await getDb();
  if (!db) return null;

  const run = await getTestRun(runId);
  if (!run) return null;

  const results = await getTestResults(runId);

  return {
    ...run,
    results,
    passPercentage: run.totalTests > 0 ? (run.passedTests / run.totalTests) * 100 : 0,
  };
}

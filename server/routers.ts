/**
 * tRPC Routers
 * 
 * Defines all tRPC procedures for the application.
 * Includes routers for:
 * - Authentication
 * - Test execution
 * - Test results and reporting
 * - Test configurations
 * - Statistics and analytics
 * 
 * All procedures are type-safe and automatically generate TypeScript types
 * for the frontend.
 */

import { COOKIE_NAME } from '@shared/const';
import { getSessionCookieOptions } from './_core/cookies';
import { systemRouter } from './_core/systemRouter';
import { publicProcedure, protectedProcedure, router } from './_core/trpc';
import {
  createTestRun,
  getTestRun,
  getUserTestRuns,
  updateTestRun,
  createTestResult,
  getTestResults,
  getUserTestConfigurations,
  createTestConfiguration,
  getTestConfiguration,
  updateTestConfiguration,
  deleteTestConfiguration,
  getUserTestStatistics,
  getTestRunSummary,
} from './db';
import { z } from 'zod';
import { notifyOwner } from './_core/notification';

/**
 * Test execution router
 * Handles test execution and result tracking
 */
const testExecutionRouter = router({
  /**
   * Start a new test run
   * Creates a test run record and returns the run ID
   */
  startRun: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        suite: z.string(),
        browser: z.enum(['chromium', 'firefox', 'webkit', 'mobile-chrome', 'mobile-safari']),
        environment: z.string(),
        totalTests: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const runId = await createTestRun({
        userId: ctx.user.id,
        name: input.name,
        suite: input.suite,
        browser: input.browser,
        environment: input.environment,
        totalTests: input.totalTests,
        status: 'in-progress',
        startTime: new Date(),
      });

      return { runId };
    }),

  /**
   * Get test run details
   */
  getRun: protectedProcedure
    .input(z.object({ runId: z.number() }))
    .query(async ({ input }) => {
      return await getTestRun(input.runId);
    }),

  /**
   * Get all test runs for current user
   */
  getUserRuns: protectedProcedure
    .input(z.object({ limit: z.number().optional() }))
    .query(async ({ ctx, input }) => {
      return await getUserTestRuns(ctx.user.id, input.limit || 50);
    }),

  /**
   * Update test run with results
   */
  completeRun: protectedProcedure
    .input(
      z.object({
        runId: z.number(),
        status: z.enum(['passed', 'failed', 'cancelled']),
        passedTests: z.number(),
        failedTests: z.number(),
        skippedTests: z.number(),
        duration: z.number(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const totalTests = input.passedTests + input.failedTests + input.skippedTests;
      const passRate = totalTests > 0 ? (input.passedTests / totalTests) * 100 : 0;

      await updateTestRun(input.runId, input.status, {
        passedTests: input.passedTests,
        failedTests: input.failedTests,
        skippedTests: input.skippedTests,
        duration: input.duration,
        passRate: passRate as any,
        endTime: new Date(),
      });

      // Notify owner of test completion
      const run = await getTestRun(input.runId);
      if (run) {
        const summary =
          input.status === 'passed'
            ? `✅ Test run "${run.name}" completed successfully! All ${input.passedTests} tests passed.`
            : `❌ Test run "${run.name}" completed with failures. ${input.failedTests} test(s) failed.`;

        await notifyOwner({
          title: `Test Execution ${input.status === 'passed' ? 'Success' : 'Failed'}`,
          content: summary,
        });
      }

      return { success: true };
    }),

  /**
   * Add test result to a run
   */
  addTestResult: protectedProcedure
    .input(
      z.object({
        runId: z.number(),
        testName: z.string(),
        testFile: z.string(),
        status: z.enum(['passed', 'failed', 'skipped', 'timeout']),
        duration: z.number(),
        errorMessage: z.string().optional(),
        errorStack: z.string().optional(),
        retries: z.number().optional(),
        tags: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const resultId = await createTestResult({
        runId: input.runId,
        testName: input.testName,
        testFile: input.testFile,
        status: input.status,
        duration: input.duration,
        errorMessage: input.errorMessage,
        errorStack: input.errorStack,
        retries: input.retries || 0,
        tags: input.tags,
      });

      return { resultId };
    }),

  /**
   * Get test results for a run
   */
  getRunResults: protectedProcedure
    .input(z.object({ runId: z.number() }))
    .query(async ({ input }) => {
      return await getTestResults(input.runId);
    }),

  /**
   * Get test run summary with all details
   */
  getRunSummary: protectedProcedure
    .input(z.object({ runId: z.number() }))
    .query(async ({ input }) => {
      return await getTestRunSummary(input.runId);
    }),
});

/**
 * Test configuration router
 * Handles saved test configurations
 */
const testConfigRouter = router({
  /**
   * Create a new test configuration
   */
  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        description: z.string().optional(),
        suite: z.string(),
        browsers: z.string(),
        environment: z.string(),
        workers: z.number().optional(),
        retries: z.number().optional(),
        timeout: z.number().optional(),
        headless: z.boolean().optional(),
        isDefault: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const configId = await createTestConfiguration({
        userId: ctx.user.id,
        name: input.name,
        description: input.description,
        suite: input.suite,
        browsers: input.browsers,
        environment: input.environment,
        workers: input.workers || 4,
        retries: input.retries || 1,
        timeout: input.timeout || 30000,
        headless: input.headless !== false,
        isDefault: input.isDefault || false,
      });

      return { configId };
    }),

  /**
   * Get all configurations for current user
   */
  getUserConfigs: protectedProcedure.query(async ({ ctx }) => {
    return await getUserTestConfigurations(ctx.user.id);
  }),

  /**
   * Get configuration by ID
   */
  getConfig: protectedProcedure
    .input(z.object({ configId: z.number() }))
    .query(async ({ input }) => {
      return await getTestConfiguration(input.configId);
    }),

  /**
   * Update configuration
   */
  update: protectedProcedure
    .input(
      z.object({
        configId: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        suite: z.string().optional(),
        browsers: z.string().optional(),
        environment: z.string().optional(),
        workers: z.number().optional(),
        retries: z.number().optional(),
        timeout: z.number().optional(),
        headless: z.boolean().optional(),
        isDefault: z.boolean().optional(),
      })
    )
    .mutation(async ({ input }) => {
      await updateTestConfiguration(input.configId, input);
      return { success: true };
    }),

  /**
   * Delete configuration
   */
  delete: protectedProcedure
    .input(z.object({ configId: z.number() }))
    .mutation(async ({ input }) => {
      await deleteTestConfiguration(input.configId);
      return { success: true };
    }),
});

/**
 * Statistics router
 * Handles test statistics and analytics
 */
const statisticsRouter = router({
  /**
   * Get test statistics for current user
   */
  getUserStats: protectedProcedure
    .input(z.object({ days: z.number().optional() }))
    .query(async ({ ctx, input }) => {
      return await getUserTestStatistics(ctx.user.id, input.days || 30);
    }),
});

/**
 * Main application router
 * Combines all subrouters
 */
export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Test execution procedures
  test: testExecutionRouter,

  // Test configuration procedures
  config: testConfigRouter,

  // Statistics procedures
  stats: statisticsRouter,
});

export type AppRouter = typeof appRouter;

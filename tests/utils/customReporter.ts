/**
 * Custom HTML Reporter
 * 
 * This module provides a custom HTML reporter for Playwright tests.
 * Generates detailed test reports with:
 * - Test execution summary
 * - Pass/fail statistics
 * - Execution time tracking
 * - Screenshot and video artifacts
 * - Detailed error information
 * - Test history
 * 
 * The reporter is automatically used by Playwright configuration.
 */

import {
  Reporter,
  FullResult,
  TestCase,
  TestResult,
  Suite,
} from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Custom Reporter class implementing Playwright Reporter interface
 */
export class CustomReporter implements Reporter {
  /**
   * Reporter configuration
   * @private
   */
  private outputDir: string = 'test-results/custom-report';
  private testResults: TestResult[] = [];
  private suites: Map<string, SuiteInfo> = new Map();

  /**
   * Suite information interface
   */
  private suiteInfo: SuiteInfo = {
    title: 'Test Results',
    totalTests: 0,
    passedTests: 0,
    failedTests: 0,
    skippedTests: 0,
    totalDuration: 0,
    startTime: new Date(),
  };

  /**
   * Called when reporter is initialized
   */
  onBegin(config: any, suite: Suite): void {
    console.log('[CustomReporter] Test run started');
    this.suiteInfo.startTime = new Date();
    this.countTests(suite);
  }

  /**
   * Called when a test finishes
   * 
   * @param test - Test case
   * @param result - Test result
   */
  onTestEnd(test: TestCase, result: TestResult): void {
    this.testResults.push(result);
    console.log(`[CustomReporter] Test finished: ${test.title} - ${result.status}`);
  }

  /**
   * Called when all tests finish
   * 
   * @param result - Overall test result
   */
  onEnd(result: FullResult): void {
    console.log('[CustomReporter] Test run finished');
    this.suiteInfo.totalDuration = result.duration;

    // Calculate statistics
    this.suiteInfo.passedTests = this.testResults.filter(r => r.status === 'passed').length;
    this.suiteInfo.failedTests = this.testResults.filter(r => r.status === 'failed').length;
    this.suiteInfo.skippedTests = this.testResults.filter(r => r.status === 'skipped').length;

    // Generate HTML report
    this.generateHTMLReport();

    // Generate JSON report
    this.generateJSONReport();

    console.log(`[CustomReporter] Report generated in: ${this.outputDir}`);
  }

  /**
   * Count total tests in suite
   * 
   * @param suite - Test suite
   */
  private countTests(suite: Suite): void {
    suite.allTests().forEach(() => {
      this.suiteInfo.totalTests++;
    });
  }

  /**
   * Generate HTML report
   * @private
   */
  private generateHTMLReport(): void {
    const htmlContent = this.buildHTMLContent();
    const reportPath = path.join(this.outputDir, 'report.html');

    // Create output directory if it doesn't exist
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }

    fs.writeFileSync(reportPath, htmlContent);
    console.log(`[CustomReporter] HTML report saved to: ${reportPath}`);
  }

  /**
   * Generate JSON report
   * @private
   */
  private generateJSONReport(): void {
    const jsonContent = {
      summary: this.suiteInfo,
      tests: this.testResults.map(result => ({
        status: result.status,
        duration: result.duration,
        error: result.error?.message,
      })),
    };

    const reportPath = path.join(this.outputDir, 'report.json');

    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }

    fs.writeFileSync(reportPath, JSON.stringify(jsonContent, null, 2));
    console.log(`[CustomReporter] JSON report saved to: ${reportPath}`);
  }

  /**
   * Build HTML content for report
   * @private
   */
  private buildHTMLContent(): string {
    const passPercentage = this.suiteInfo.totalTests > 0
      ? Math.round((this.suiteInfo.passedTests / this.suiteInfo.totalTests) * 100)
      : 0;

    const statusColor = this.suiteInfo.failedTests === 0 ? '#10b981' : '#ef4444';
    const statusText = this.suiteInfo.failedTests === 0 ? 'PASSED' : 'FAILED';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Playwright Test Report</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 40px 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px;
            text-align: center;
        }

        .header h1 {
            font-size: 32px;
            margin-bottom: 20px;
            font-weight: 700;
        }

        .status-badge {
            display: inline-block;
            background: ${statusColor};
            color: white;
            padding: 8px 20px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 14px;
            margin-bottom: 20px;
        }

        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            padding: 40px;
            background: #f8f9fa;
            border-bottom: 1px solid #e0e0e0;
        }

        .summary-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            border-left: 4px solid #667eea;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .summary-card.passed {
            border-left-color: #10b981;
        }

        .summary-card.failed {
            border-left-color: #ef4444;
        }

        .summary-card.skipped {
            border-left-color: #f59e0b;
        }

        .summary-card h3 {
            font-size: 12px;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
        }

        .summary-card .value {
            font-size: 28px;
            font-weight: 700;
            color: #1f2937;
        }

        .details {
            padding: 40px;
        }

        .details h2 {
            font-size: 20px;
            color: #1f2937;
            margin-bottom: 20px;
            font-weight: 600;
        }

        .info-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-bottom: 40px;
        }

        .info-item {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 8px;
        }

        .info-item label {
            display: block;
            font-size: 12px;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
        }

        .info-item value {
            display: block;
            font-size: 16px;
            color: #1f2937;
            font-weight: 500;
        }

        .progress-bar {
            width: 100%;
            height: 8px;
            background: #e5e7eb;
            border-radius: 4px;
            overflow: hidden;
            margin-top: 20px;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #10b981 0%, #059669 100%);
            width: ${passPercentage}%;
            transition: width 0.3s ease;
        }

        .footer {
            background: #f8f9fa;
            padding: 20px 40px;
            border-top: 1px solid #e0e0e0;
            text-align: center;
            color: #6b7280;
            font-size: 12px;
        }

        @media (max-width: 768px) {
            .header {
                padding: 30px 20px;
            }

            .header h1 {
                font-size: 24px;
            }

            .summary {
                grid-template-columns: 1fr;
                padding: 20px;
            }

            .details {
                padding: 20px;
            }

            .info-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎭 Playwright Test Report</h1>
            <div class="status-badge">${statusText}</div>
        </div>

        <div class="summary">
            <div class="summary-card">
                <h3>Total Tests</h3>
                <div class="value">${this.suiteInfo.totalTests}</div>
            </div>
            <div class="summary-card passed">
                <h3>Passed</h3>
                <div class="value">${this.suiteInfo.passedTests}</div>
            </div>
            <div class="summary-card failed">
                <h3>Failed</h3>
                <div class="value">${this.suiteInfo.failedTests}</div>
            </div>
            <div class="summary-card skipped">
                <h3>Skipped</h3>
                <div class="value">${this.suiteInfo.skippedTests}</div>
            </div>
        </div>

        <div class="details">
            <h2>Test Execution Summary</h2>
            <div class="info-grid">
                <div class="info-item">
                    <label>Start Time</label>
                    <value>${this.suiteInfo.startTime.toLocaleString()}</value>
                </div>
                <div class="info-item">
                    <label>Total Duration</label>
                    <value>${(this.suiteInfo.totalDuration / 1000).toFixed(2)}s</value>
                </div>
                <div class="info-item">
                    <label>Pass Rate</label>
                    <value>${passPercentage}%</value>
                </div>
                <div class="info-item">
                    <label>Status</label>
                    <value style="color: ${statusColor}; font-weight: 600;">${statusText}</value>
                </div>
            </div>

            <h2>Progress</h2>
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
        </div>

        <div class="footer">
            <p>Generated on ${new Date().toLocaleString()} | Playwright Test Framework</p>
        </div>
    </div>
</body>
</html>
    `;
  }
}

/**
 * Suite information interface
 */
interface SuiteInfo {
  title: string;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  totalDuration: number;
  startTime: Date;
}

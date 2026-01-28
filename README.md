# Playwright Pro Framework

A professional, production-ready test automation framework built with Playwright, featuring an elegant web dashboard for test execution and comprehensive reporting capabilities.

## Overview

The Playwright Pro Framework provides a complete solution for automated testing with:

- **Page Object Model (POM) Architecture**: Maintainable test code with reusable page objects and base classes
- **Multi-browser Support**: Test across Chromium, Firefox, WebKit, and mobile browsers
- **Environment Configuration**: Support for multiple environments (local, staging, production)
- **Custom HTML Reporter**: Beautiful reports with screenshots, videos, and trace files
- **Web Dashboard**: Elegant interface for test execution, monitoring, and reporting
- **Real-time Status Monitoring**: Live progress updates during test execution
- **Test History Tracking**: Database storage of all test runs and results
- **Cloud Storage Integration**: S3 integration for artifact management
- **Owner Notifications**: Automated alerts on test completion
- **Comprehensive Documentation**: Inline code comments and JSDoc standards

## Project Structure

```
playwright-pro-framework/
├── tests/
│   ├── pages/              # Page Object Model classes
│   │   ├── BasePage.ts     # Base page with common utilities
│   │   └── LoginPage.ts    # Example page object
│   ├── specs/              # Test specifications
│   │   └── auth.spec.ts    # Authentication tests
│   ├── utils/              # Utility functions and helpers
│   │   ├── testHelpers.ts  # Common test utilities
│   │   └── customReporter.ts # Custom HTML reporter
│   ├── data/               # Test data and fixtures
│   │   └── testData.ts     # Test data factories
│   ├── fixtures/           # Test fixtures
│   ├── config/             # Configuration files
│   │   ├── environments.ts # Environment configs
│   │   ├── globalSetup.ts  # Global setup
│   │   └── globalTeardown.ts # Global teardown
│   └── reports/            # Generated test reports
├── server/
│   ├── db.ts               # Database helpers
│   ├── routers.ts          # tRPC procedures
│   └── _core/              # Core framework files
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx    # Landing page
│   │   │   └── Dashboard.tsx # Test dashboard
│   │   ├── components/     # Reusable components
│   │   ├── lib/            # Client libraries
│   │   └── App.tsx         # Main router
│   └── public/             # Static assets
├── drizzle/
│   ├── schema.ts           # Database schema
│   └── migrations/         # Database migrations
├── playwright.config.ts    # Playwright configuration
├── package.json            # Dependencies
└── README.md              # This file
```

## Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- MySQL database
- Manus account (for web dashboard)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd playwright-pro-framework
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Setup environment variables**

```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Setup database**

```bash
pnpm db:push
```

5. **Start the development server**

```bash
pnpm dev
```

The web dashboard will be available at `http://localhost:3000`.

## Configuration

### Environment Setup

Edit `.env` file to configure:

```env
# Application
BASE_URL=https://example.com
ENVIRONMENT=staging

# Browser
BROWSER=chromium
HEADLESS=true
WORKERS=4

# Timeouts (milliseconds)
TIMEOUT=30000
RETRY=1
```

### Supported Environments

The framework supports three pre-configured environments:

| Environment | Base URL | Purpose |
|---|---|---|
| local | http://localhost:3000 | Local development |
| staging | https://staging.example.com | Pre-production testing |
| production | https://example.com | Production testing |

### Supported Browsers

- **chromium**: Chromium-based browsers
- **firefox**: Firefox browser
- **webkit**: Safari/WebKit browser
- **mobile-chrome**: Mobile Chrome
- **mobile-safari**: Mobile Safari

## Running Tests

### From Command Line

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/specs/auth.spec.ts

# Run tests in specific browser
npx playwright test --project=chromium

# Run tests in headed mode (visible browser)
npx playwright test --headed

# Run tests with specific environment
ENVIRONMENT=staging npx playwright test

# Run tests in debug mode
npx playwright test --debug
```

### From Web Dashboard

1. Navigate to the test dashboard at `http://localhost:3000/dashboard`
2. Select browser, environment, and test suite
3. Click "Start Test Execution"
4. Monitor real-time progress
5. View detailed reports after completion

## Page Object Model

### Creating a Page Object

```typescript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  // Define locators
  readonly myButton = this.page.locator('button.my-button');
  readonly myInput = this.page.locator('input[name="myInput"]');

  // Define page-specific methods
  async clickMyButton() {
    await this.click(this.myButton);
  }

  async fillMyInput(text: string) {
    await this.fill(this.myInput, text);
  }
}
```

### Using Page Objects in Tests

```typescript
import { test } from '@playwright/test';
import { MyPage } from '../pages/MyPage';

test('should interact with page', async ({ page }) => {
  const myPage = new MyPage(page);
  
  await myPage.goto('/mypage');
  await myPage.fillMyInput('test');
  await myPage.clickMyButton();
  await myPage.assertVisible(myPage.myButton);
});
```

## BasePage Utilities

The `BasePage` class provides common methods for all page objects:

### Navigation

- `goto(url, waitUntil?)` - Navigate to a URL
- `getCurrentURL()` - Get current page URL
- `getPageTitle()` - Get page title
- `reload(waitUntil?)` - Reload the page
- `goBack()` - Go back in history
- `goForward()` - Go forward in history

### Element Interactions

- `click(locator, options?)` - Click an element
- `fill(locator, text, options?)` - Fill input field
- `type(locator, text, options?)` - Type text character by character
- `getText(locator)` - Get element text
- `getAttribute(locator, name)` - Get attribute value
- `isVisible(locator)` - Check if element is visible
- `isEnabled(locator)` - Check if element is enabled
- `isChecked(locator)` - Check if checkbox is checked

### Waiting

- `waitForElement(locator, timeout?)` - Wait for element to be visible
- `waitForElementToDisappear(locator, timeout?)` - Wait for element to disappear
- `waitForURL(pattern, timeout?)` - Wait for URL to match
- `waitForPageLoad(timeout?)` - Wait for page to load

### Assertions

- `assertVisible(locator, message?)` - Assert element is visible
- `assertHidden(locator, message?)` - Assert element is hidden
- `assertText(locator, text)` - Assert element contains text
- `assertAttribute(locator, name, value)` - Assert attribute value

### Utilities

- `takeScreenshot(filename, path?)` - Take screenshot
- `scrollToElement(locator)` - Scroll to element
- `scrollToTop()` - Scroll to top
- `scrollToBottom()` - Scroll to bottom
- `getElementCount(locator)` - Get count of matching elements
- `hasText(text)` - Check if page contains text

## Test Helpers

The framework provides utility functions for common testing tasks:

### Data Generation

```typescript
import { generateEmail, generateUsername, generateRandomString } from '../utils/testHelpers';

const email = generateEmail('user');        // user-1234567890@test.com
const username = generateUsername('admin'); // admin-1234567890
const random = generateRandomString(10);    // aBc3DeF9gH
```

### Retry Logic

```typescript
import { retryAsync, delay } from '../utils/testHelpers';

// Retry with exponential backoff
const result = await retryAsync(
  () => page.click(button),
  3,      // max retries
  1000    // initial delay in ms
);

// Simple delay
await delay(1000); // Wait 1 second
```

### Conditional Waiting

```typescript
import { waitForCondition } from '../utils/testHelpers';

// Wait for condition to be true
await waitForCondition(
  () => page.url().includes('/dashboard'),
  5000  // timeout
);
```

### Table Data Extraction

```typescript
import { extractTableData } from '../utils/testHelpers';

const rows = await extractTableData(page, 'table.users');
// Returns: [{ name: 'John', email: 'john@example.com' }, ...]
```

## Test Data

The framework includes comprehensive test data fixtures:

### Predefined Users

```typescript
import { testUsers, testCredentials } from '../data/testData';

// Use predefined users
const admin = testUsers.adminUser;
const regularUser = testUsers.validUser;

// Use predefined credentials
const validLogin = testCredentials.validLogin;
const invalidPassword = testCredentials.invalidPassword;
```

### Creating Test Data

```typescript
import { createTestUser, createTestUsers } from '../data/testData';

// Create single user
const user = createTestUser('admin', { firstName: 'Custom' });

// Create multiple users
const users = createTestUsers(5, 'user');
```

### Test Messages

```typescript
import { testMessages } from '../data/testData';

// Success messages
const loginSuccess = testMessages.success.loginSuccess;

// Error messages
const invalidCredentials = testMessages.error.invalidCredentials;

// Validation messages
const minLength = testMessages.validation.minLength;
```

## Database Schema

The framework includes a comprehensive database schema for test tracking:

| Table | Purpose |
|---|---|
| `test_runs` | Test execution runs |
| `test_results` | Individual test results |
| `test_artifacts` | Screenshots, videos, traces |
| `test_logs` | Execution logs |
| `test_statistics` | Aggregated statistics |
| `test_configurations` | Saved test profiles |

## API Reference

### Test Execution

**Start a test run**

```typescript
trpc.test.startRun.mutate({
  name: 'Test Run - 2026-01-28',
  suite: 'auth',
  browser: 'chromium',
  environment: 'staging',
  totalTests: 15,
})
```

**Complete a test run**

```typescript
trpc.test.completeRun.mutate({
  runId: 1,
  status: 'passed',
  passedTests: 15,
  failedTests: 0,
  skippedTests: 0,
  duration: 5000,
})
```

**Get test results**

```typescript
const results = await trpc.test.getRunResults.query({ runId: 1 });
```

### Configurations

**Create configuration**

```typescript
trpc.config.create.mutate({
  name: 'Smoke Tests',
  suite: 'smoke',
  browsers: 'chromium',
  environment: 'staging',
  workers: 4,
  retries: 1,
})
```

**Get user configurations**

```typescript
const configs = await trpc.config.getUserConfigs.query();
```

### Statistics

**Get statistics**

```typescript
const stats = await trpc.stats.getUserStats.query({ days: 30 });
```

## Reporting

### HTML Reports

The framework generates beautiful HTML reports with:

- Test execution summary
- Pass/fail statistics
- Execution time tracking
- Pass rate percentage
- Status visualization

Reports are automatically generated in `test-results/html/report.html`.

### JSON Reports

Machine-readable JSON reports are available at `test-results/results.json` for integration with other tools.

## Best Practices

### Test Organization

1. **Group related tests** - Use `describe` blocks to organize tests by feature
2. **Use meaningful names** - Test names should clearly describe what is being tested
3. **Keep tests independent** - Each test should be able to run in isolation
4. **Use fixtures** - Leverage Playwright fixtures for setup and teardown

### Page Objects

1. **One page per file** - Keep page objects focused and maintainable
2. **Reuse locators** - Define locators as class properties
3. **Encapsulate interactions** - Hide implementation details behind methods
4. **Use base class** - Extend `BasePage` to inherit common utilities

### Test Data

1. **Use factories** - Generate test data with factory functions
2. **Avoid hardcoding** - Use test data from `testData.ts`
3. **Clean up** - Remove test data after tests complete
4. **Isolate data** - Use unique identifiers to avoid conflicts

### Assertions

1. **Be specific** - Use specific assertions instead of generic checks
2. **Provide context** - Include messages in assertions
3. **Wait before asserting** - Ensure elements are ready before asserting
4. **Check multiple conditions** - Verify all relevant aspects

## Troubleshooting

### Tests timing out

- Increase timeout in `playwright.config.ts`
- Check if elements are loading properly
- Use `--headed` mode to debug visually

### Tests failing intermittently

- Add explicit waits for elements
- Use `retryAsync` helper for flaky operations
- Check for race conditions in test code

### Database connection errors

- Verify `DATABASE_URL` is set correctly
- Check database is running and accessible
- Run `pnpm db:push` to ensure migrations are applied

### Dashboard not loading

- Verify dev server is running (`pnpm dev`)
- Check browser console for errors
- Clear browser cache and reload

## Contributing

When contributing to the framework:

1. Follow the existing code style and patterns
2. Add inline comments for complex logic
3. Update documentation for new features
4. Write tests for new functionality
5. Ensure all tests pass before submitting

## Performance Optimization

### Parallel Execution

Configure parallel workers in `playwright.config.ts`:

```typescript
workers: process.env.CI ? 1 : 4
```

### Headless Mode

Run tests in headless mode for faster execution:

```bash
HEADLESS=true npx playwright test
```

### Selective Testing

Run only specific tests to reduce execution time:

```bash
npx playwright test --grep @smoke
```

## CI/CD Integration

The framework is ready for CI/CD integration:

```yaml
# Example GitHub Actions workflow
- name: Run Playwright tests
  run: npx playwright test
  env:
    BASE_URL: ${{ secrets.BASE_URL }}
    ENVIRONMENT: staging
```

## Support and Documentation

- **Framework Documentation**: See inline code comments and JSDoc
- **Playwright Docs**: https://playwright.dev
- **tRPC Docs**: https://trpc.io
- **Database Schema**: See `drizzle/schema.ts`

## License

This project is provided as-is for testing and automation purposes.

## Changelog

### Version 1.0.0 (2026-01-28)

- Initial release
- Page Object Model architecture
- Multi-browser support
- Web dashboard for test execution
- Custom HTML reporter
- Database integration
- Test history tracking
- Comprehensive documentation

---

**Created with ❤️ by Manus AI**

For questions or issues, please refer to the inline documentation and code comments throughout the framework.

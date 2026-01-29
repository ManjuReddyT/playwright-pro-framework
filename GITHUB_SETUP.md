# GitHub Repository Setup

This document provides instructions for setting up and managing the Playwright Pro Framework on GitHub.

## Repository Information

**Repository Name:** playwright-pro-framework  
**Owner:** ManjuReddyT  
**Visibility:** Public  
**URL:** https://github.com/ManjuReddyT/playwright-pro-framework

## Repository Structure

```
playwright-pro-framework/
├── .github/
│   └── workflows/
│       └── playwright.yml          # GitHub Actions CI/CD workflow
├── tests/
│   ├── pages/
│   │   ├── BasePage.ts             # Base page object class
│   │   ├── LoginPage.ts            # Sample login page
│   │   └── jiomart/                # Jio Mart page objects
│   │       ├── HomePage.ts
│   │       ├── ProductListPage.ts
│   │       ├── ProductDetailPage.ts
│   │       └── CartPage.ts
│   ├── specs/
│   │   ├── auth.spec.ts            # Authentication tests
│   │   └── jiomart.spec.ts         # Jio Mart e-commerce tests
│   ├── config/
│   │   ├── environments.ts         # Environment configuration
│   │   ├── globalSetup.ts          # Global setup
│   │   ├── globalTeardown.ts       # Global teardown
│   │   └── jiomart.config.ts       # Jio Mart specific config
│   ├── data/
│   │   ├── testData.ts             # General test data
│   │   └── jiomartTestData.ts      # Jio Mart test data
│   ├── utils/
│   │   ├── testHelpers.ts          # Test utilities
│   │   └── customReporter.ts       # Custom HTML reporter
│   └── fixtures/                   # Test fixtures
├── server/
│   ├── db.ts                       # Database helpers
│   ├── routers.ts                  # tRPC routers
│   └── _core/                      # Core framework
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Landing page
│   │   │   └── Dashboard.tsx       # Test dashboard
│   │   ├── components/             # React components
│   │   ├── lib/                    # Client libraries
│   │   └── App.tsx                 # Main router
│   └── public/                     # Static assets
├── drizzle/
│   ├── schema.ts                   # Database schema
│   └── migrations/                 # Database migrations
├── playwright.config.ts            # Playwright configuration
├── package.json                    # Dependencies
├── README.md                       # Main documentation
├── JIOMART_TESTS.md               # Jio Mart test documentation
└── GITHUB_SETUP.md                # This file
```

## GitHub Actions Workflows

### Playwright Tests Workflow

**File:** `.github/workflows/playwright.yml`

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop` branches

**Jobs:**

1. **test** - Multi-browser testing
   - Runs tests on Chromium, Firefox, and WebKit
   - Uploads test reports and videos
   - Retention: 30 days for reports, 7 days for videos

2. **jiomart-tests** - Jio Mart specific tests
   - Runs Jio Mart e-commerce test suite
   - Uploads detailed test report
   - Publishes test results as check

**Environment Variables:**
- `ENVIRONMENT=staging` - Tests run against staging environment

**Artifacts:**
- `playwright-report-{browser}` - HTML test reports
- `test-videos-{browser}` - Test execution videos
- `jiomart-playwright-report` - Jio Mart test report

## Setting Up Locally

### Prerequisites

- Node.js 18+
- pnpm 10+
- Git

### Clone Repository

```bash
git clone https://github.com/ManjuReddyT/playwright-pro-framework.git
cd playwright-pro-framework
```

### Install Dependencies

```bash
pnpm install
```

### Install Playwright Browsers

```bash
pnpm exec playwright install
```

### Setup Environment Variables

```bash
cp .env.example .env
# Edit .env with your configuration
```

### Setup Database

```bash
pnpm db:push
```

### Start Development Server

```bash
pnpm dev
```

## Running Tests

### Run All Tests

```bash
pnpm exec playwright test
```

### Run Specific Test Suite

```bash
# Jio Mart tests
pnpm exec playwright test tests/specs/jiomart.spec.ts

# Authentication tests
pnpm exec playwright test tests/specs/auth.spec.ts
```

### Run with Specific Browser

```bash
pnpm exec playwright test --project=chromium
pnpm exec playwright test --project=firefox
pnpm exec playwright test --project=webkit
```

### Run in Headed Mode

```bash
pnpm exec playwright test --headed
```

### Run in Debug Mode

```bash
pnpm exec playwright test --debug
```

### Generate HTML Report

```bash
pnpm exec playwright test
pnpm exec playwright show-report
```

## Contributing

### Branch Strategy

- **main** - Production-ready code
- **develop** - Development branch
- **feature/** - Feature branches
- **bugfix/** - Bug fix branches

### Creating a Pull Request

1. Create a feature branch from `develop`
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and commit
   ```bash
   git add .
   git commit -m "Add your feature description"
   ```

3. Push to GitHub
   ```bash
   git push origin feature/your-feature-name
   ```

4. Create Pull Request on GitHub
   - Title: Clear description of changes
   - Description: Detailed explanation
   - Link related issues

5. Wait for CI/CD checks to pass
   - All tests must pass
   - Code review required

6. Merge to `develop` after approval

### Commit Message Convention

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `test` - Test addition/modification
- `refactor` - Code refactoring
- `perf` - Performance improvement
- `ci` - CI/CD changes

**Examples:**
```
feat(jiomart): add location popup handling
fix(cart): resolve quantity update issue
docs(readme): update installation instructions
test(auth): add login test cases
```

## Releases

### Creating a Release

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create git tag
   ```bash
   git tag -a v1.0.0 -m "Release version 1.0.0"
   git push origin v1.0.0
   ```

4. Create GitHub Release
   - Go to Releases page
   - Click "Draft a new release"
   - Select tag
   - Add release notes
   - Publish release

## Maintenance

### Regular Tasks

- Review and merge pull requests
- Monitor CI/CD pipeline
- Update dependencies regularly
- Review test coverage
- Update documentation

### Updating Dependencies

```bash
pnpm update
pnpm exec playwright install
```

### Troubleshooting CI/CD

**Tests failing:**
1. Check test logs in GitHub Actions
2. Run tests locally to reproduce
3. Fix issues and push updates
4. Re-run workflow

**Dependency conflicts:**
1. Check error messages
2. Update lock file
3. Verify compatibility
4. Push changes

## Security

### Secrets Management

Do not commit sensitive information:
- API keys
- Database credentials
- OAuth tokens
- Private URLs

Use GitHub Secrets for CI/CD:
1. Go to Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Add secret name and value
4. Use in workflow: `${{ secrets.SECRET_NAME }}`

### Branch Protection

Enable branch protection for `main`:
1. Go to Settings → Branches
2. Add rule for `main`
3. Require pull request reviews
4. Require status checks to pass
5. Require branches to be up to date

## Documentation

### README.md
Main documentation covering:
- Framework overview
- Quick start guide
- Project structure
- API reference
- Best practices

### JIOMART_TESTS.md
Jio Mart specific documentation:
- Test suite overview
- Test cases
- Running tests
- Troubleshooting

### Inline Documentation
All code includes:
- JSDoc comments
- Type annotations
- Inline explanations
- Usage examples

## Resources

- **Playwright Docs:** https://playwright.dev
- **tRPC Docs:** https://trpc.io
- **GitHub Actions:** https://docs.github.com/en/actions
- **Drizzle ORM:** https://orm.drizzle.team

## Support

For issues or questions:
1. Check existing issues
2. Search documentation
3. Create new issue with details
4. Include error messages and logs

## License

This project is provided as-is for testing and automation purposes.

---

**Last Updated:** January 29, 2026  
**Maintained by:** Manus AI

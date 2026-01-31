# Tamil Transliteration Test Suite

Automated tests for validating Tamil transliteration on https://tamil.changathi.com

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Install Playwright browsers** (if not already installed)
   ```bash
   npx playwright install
   ```

## Running Tests

Run all tests:
```bash
npm test
```

View test report:
```bash
npx playwright show-report
```

## Project Structure

- `tests/sample.spec.js` - Test cases
- `playwright.config.js` - Test configuration
- `custom-reporter.js` - Custom reporter
- `playwright-report/` - Generated HTML reports
- `test-results/` - Test execution data

## Author

IT23760660

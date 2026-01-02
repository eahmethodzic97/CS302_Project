# CS302_Project
Installation Steps
## Clone the repository
git clone [your-repository-url]

## Navigate to project directory
cd [project-name]

## Install dependencies
npm install

## Install Playwright browsers
npx playwright install

## Run all tests
npm test

## Run specific test suite
npx playwright test tests/smoke.spec.js
npx playwright test tests/functional.spec.js

## Run tests in specific browser
npx playwright test --project=chromium

## Run tests in headed mode
npx playwright test --headed

## Generate HTML report
npx playwright show-report

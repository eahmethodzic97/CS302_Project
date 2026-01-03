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
npx playwright test
npx playwright test --ui (recomended)

## Run specific test suite
npx playwright test tests/smoke.spec.js
npx playwright test tests/functional.spec.js

## Run tests in specific browser
npx playwright test --project=chromium

## Note
Most likely some tests will have to be run multiple times to pass.
This is likely due to the fact that this web app was built around 10 years ago and has not been updated since. (Inside information. Used to work for the organization that developed this app. You can find this information on my LinkedIn)

## Run tests in headed mode
npx playwright test --headed

## Generate HTML report
npx playwright show-report

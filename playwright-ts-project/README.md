# Playwright TypeScript Project

This project is a boilerplate for using Playwright with TypeScript. It includes a basic structure for organizing tests, pages, fixtures, and utility functions.

## Project Structure

```
playwright-ts-project
├── node_modules         # Contains all the dependencies artifacts (add it to .gitignore)
├── playwright-report    # Contains the generated html reports (gets refreshed on every execution) (add it to .gitignore)
├── src
│   ├── tests            # Contains test files
│   │   └── amazon.spec.ts
│   ├── pages            # Contains page object files
│   │   └── AmazonHomePage.ts
|   |   └── CartPage.ts
|   |   └── ProductPage.ts
|   |   └── SearchResultsPage.ts
│   ├── fixtures         # Contains test fixtures
│   │   └── testFixtures.ts
│   └── utils            # Contains utility functions
│       └── helpers.ts
├── traces               # Contains the generated trace files, screenshots and logs (gets refreshed on every execution) (add it to .gitignore)
├── .env                 # Environment variables required for configurational purposes
├── package.json         # NPM configuration lock file
├── package.json         # NPM configuration file
├── playwright.config.ts # Playwright configuration file
├── tsconfig.json        # TypeScript configuration file
├── .gitignore           # Git ignore file
└── README.md            # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd playwright-ts-project
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Install Playwright browsers:**
   ```
   npx playwright install
   ```

3. **Run tests:**
   ```
   npx playwright test
   ```

## Usage

- Add your tests in the `src/tests` directory.
- Create page objects in the `src/pages` directory to encapsulate interactions with your application.
- Use fixtures from `src/fixtures` to manage setup and teardown for your tests.
- Utilize helper functions from `src/utils` to simplify your test code.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.
# Playwright BDD + Allure + CI + Teams Reporting Template

## Table of Contents
- [Features](#features)
- [Project Structure](#Project Structure)
- [Install](#install)
- [Usage](#usage)
  - [Features](#features)
  - [Commonly Used Commands](#commonly-used-commands)
  - [Test Scaffolding / Examples](#test-scaffolding--examples)
  - [GitHub Actions](#github-actions)
  - [Reporting](#reporting)
  - [Teams Alerting](#teams-alerts)
- [Contributing](#contributing)
- [External Documentation](#external-documentation)
- [What's Next?](#whats-next)

## Features

- BDD-style testing (`Given/When/Then`)
- Multi-browser & mobile test support
- Accessibility testing with axe-core
- Visual testing with snapshot diff
- API test samples
- Shared steps and hooks
- HTML and Allure test reports
- GitHub Actions CI with sharding
- Teams notification integration

## Project Structure

├── bdd/                  # BDD wrappers and step definitions
│   ├── steps.js
│   ├── authSteps.js
│   └── shared/sharedSteps.js
├── tests/
│   ├── ui/
│   ├── api/
│   ├── accessibility/
│   ├── visual/
│   └── hooks.js
├── results/              # Allure and Playwright reports
├── playwright.config.js
├── package.json
├── .env
├── README.md

## Install

1. Select the **Use this template** button.

2. Create a new repository.
   - Ensure new repo is within the burnsmcd GitHub organization
   - Add new repo name
   - Add description. This step is optional and you can add this later.
   - Select **Create repository**

3. View your remote repository within GitHub to verify your repository has been updated.


4. Within your terminal change your desired directory and run the following command with the URI you just copied:

   ```sh
   git clone https://github.com/burnsmcd/my-new-project
   cd my-new-project
   ```

5. Open repository in your IDE of choice.

6. Install dependencies

    ```bash
    npm install
    npx playwright install
    ```

7. Setup Allure Reporting
    7.1 Install
 ```bash
    npm install --save-dev allure-playwright
    ```

    7.2 Update playwright.config.js to include the Allure reporter

reporter: [
  ['html', { outputFolder: 'results/html-report', open: 'never' }],
  ['junit', { outputFile: 'results/results.xml' }],
  ['allure-playwright'] // Allure integration
],

7. Set up environment variables:
   - Create a `.env` file in the root directory of the project and add any necessary environment variables. For example:

   ```bash
    URL=projetc-URL
    USERNAME=your-username
    PASSWORD=your-password
    BAD_USERNAME=invalid-username
   ```

   **Note**: Using environment variables or GitHub secrets for passwords, API keys, etc is a best practice.

6. Run initial tests 

    To verify that everything is set up correctly, you can run the initial test examples.

    ```bash
    `npx playwright test`  : run all tests
    `npx playwright test login.spec.js`  : run a specific test
    `npx playwright test visual` : run test from a spefic folder
    ```
   
    See [Commonly Used Commands](#commonly-used-commands) for available test commands and reports.
         

## Reports 
This kit contains Playwright and Allure reporting.
Allure helps you see not just that a test failed, but why and where.
TO have a clean report, run `npm run test:clean` OR `rm -rf ./allure-results` first
Run tests and then get the report

```bash
`npm run allure:generate` OR `npx allure generate ./allure-results --clean -o ./allure-report`
`npm run allure:open` OR `npx allure open ./allure-report`
`npm run test:clean` OR 'rm -rf ./allure-results' : this removes results folder so when new test run is completed, report will be for new run
html report is avaialble in ./reports/playwright-report
```

#### UI/Functional Testing 
Tests can be found in **tests > ui > login.spec.js**

#### API Testing
Tests can be found in **tests > api > api.spec.js**

The Swag Labs demo does not have an open API available for testing but, I used andi and mocked a simple example for the scaffolding.

#### Visual Testing
Tests can be found in **tests > visual > visual.spec.js**

The first visual test example is of the login page for Swag Labs. The second is an intentional failing test for weather.com to view a the visual section of the Playwright report, if you uncomment to last section, it gives the example to show how you can add some margines to allow some pixel differeces. If visual testing passes you cannot see the slider and reference image in the Playwright report.

#### Accessibiliity Testing
Tests can be found in **tests > accessibility > accessibility.spec.js**

The accessibility test is validating against AA WCAG 2.0 standards for the [andi](https://andi.burnsmcd.ai). Currently, accessibility tests are single page audits and allowing upto 2 violations, ideally it should be 0. I would reccommend auditing at least the first and second tier pages in your site map for starters.

**Note:** More info on testing capabilities can be found listed in the [documentation](#external-documentation) section below.

#### Mobile Test
This is in progress

### GitHub Actions

Using BMCD Actions we have streamlined any CI/CT support for our test suites including any necessary dependencies.

This action uses a Docker image containing Playwright and preinstalled browsers (Chromium, Firefox, WebKit), ensuring that your Playwright tests can be run without manual setup on the runner. It is designed to use the qa-testing folder in your repository for configuration, with an option to override this path.

For more info or maintanence/updates head to the [Playwright Action](https://github.com/burnsmcd/bmcd-actions/tree/main/QA/playwright-action) in bmcd-actions.


## Add New Tests

- Use `tests/ui/` for web UI
- Use `tests/api/` for REST 
- Use `tests/visual/` for screenshot-based diff
- Use `tests/accessibility/` for a11y

## Commonly Used Commands

| Action                        | Command                                               |
|------------------------------|--------------------------------------------------------|
| Run all tests                | `npx playwright test`                                 |
| Run test in headed mode      | `npx playwright test --headed`   
| Debug a test                 | `npx playwright test --debug`                         |
| Open HTML report             | `npx playwright show-report`                          |
| Generate Allure report       | `npx allure generate ./allure-results`               |
| Open Allure report           | `npx allure open ./allure-report`                    |
| Run in specific browser      | `npx playwright test --project="firefox"`            |


## Hooks

Central setup/teardown logic lives in `tests/hooks.js` and can be reused.


## Contributing to qa-playwright-bdd_kit

1. Clone the repository: `git clone <reponame>`
2. Create a new branch: `git checkout -b feature/new_feature`
3. Make changes and commit: `git commit -m "Added new feature`
4. Push changes to remote: `git push origin feature/new_feature`
5. Submit a pull request.


## External Documentation

### Playwright

Playwright's own documentation is very extensive and easy to digest. Lots of information on test configuration, capabilities, and guides.

- [Playwright Documentation](https://playwright.dev/docs/intro)

### Playwright Test for VSCode

If your IDE of choice is VSCode, I highly recommend installing this extension. It makes ease of use for Playwright even better plus introduces some low-code solutions if needed.

- [Playwright Test for VSCode](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)
- [Playwright - Getting Started with VSCode](https://playwright.dev/docs/getting-started-vscode)


## What's Next?
- Hosting report via GitHub Pages
- ADO reports
- Teams Altering Setup
   1. Go to your Microsoft Teams channel.
   2. Add a new "Incoming Webhook" connector.
   3. Copy the webhook URL and paste it in `.env`:

   ```env
   TEAMS_WEBHOOK_URL=https://your-teams-webhook-url
   ```
   4. Make sure `playwright-teams-reporter` is installed.

   Reports and alerts will post on every run.

   5. Mobile Test is in progress


---

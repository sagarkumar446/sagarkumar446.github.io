// Blog posts. Content uses light Markdown: "## " headings, "- " bullet lists, blank lines between paragraphs.

export const BLOG_POSTS = [
  {
    _id: 'blog-4',
    title: 'From Java Full Stack Developer to QA Automation Engineer: My Journey',
    slug: 'java-full-stack-developer-to-qa-automation-engineer',
    excerpt:
      'How building Java, Spring Boot and React applications made me a better QA Automation Engineer, and why developers who test (and testers who code) are valuable to any team.',
    content: `I'm Sagar Kumar, a QA Automation Engineer at Webkul Software in Noida. Before I wrote my first Playwright test, I was a Java Full Stack Developer building applications with Spring Boot, React and PostgreSQL. This post is about how those two roles connect, and why I keep doing both.

## Starting as a Java Full Stack Developer

My career began at QSpiders (July 2023 to August 2024), where I built full-stack applications with Java, Spring Boot, Hibernate/JPA, PostgreSQL and MySQL on the backend and HTML, CSS, JavaScript and React on the frontend. Projects like an Employee Management System (Servlet, JSP, JDBC) and a Restaurant Management System (Spring Boot 3, Java 17, React 18, Redux Toolkit) taught me how real applications are layered: controllers, services, repositories, database schemas and the UI that sits on top.

At Trayistats AI Technologies (August to November 2024) I worked as a Software Developer intern, building web features in JavaScript and writing and testing APIs and database operations.

## Moving into QA Automation at Webkul

In January 2025 I joined Webkul Software as an Associate Quality Analyst, and I now work as a QA Automation Engineer on Krayin CRM (an open-source Laravel CRM with 23k+ GitHub stars) and Bagisto. My day-to-day work includes:

- Writing Playwright end-to-end tests with the Page Object Model for leads, contacts, quotes, mail, products, automation, webhooks and campaigns
- REST API testing with Postman and PHPUnit: authentication, request/response schemas, status codes and data integrity
- Maintaining GitHub Actions CI/CD pipelines that run Playwright suites on every pull request
- Functional, regression, smoke and sanity testing in an Agile/Scrum team
- Contributing 24+ merged pull requests to the Krayin CRM open-source repository

## Why a developer background makes a better QA Automation Engineer

Knowing how an application is built tells you where it is likely to break. When I test an API, I think about the validation layer, the database constraints and the transaction boundaries, because I have written them myself. When a Playwright test is flaky, I can read the frontend code and fix the selector or the wait condition instead of adding a sleep.

It also works the other way: testing every day has made me a more careful developer. I now design APIs with clear status codes, write code that is easy to test, and think about edge cases before writing the happy path.

## What I bring to a team

If you are hiring a QA Automation Engineer, SDET or Java Full Stack Developer, I can own test automation (Playwright, Selenium, Postman, PHPUnit), set up CI/CD with GitHub Actions and Docker, and also build and fix features in Java, Spring Boot and React. You can see my work on the projects page, read my experience, or contact me directly at sagarkumar020599@gmail.com.`,
    tags: ['career', 'qa automation', 'java full stack', 'sdet'],
    coverImage: '',
    isPublished: true,
    publishedAt: '2026-12-19T00:00:00.000Z',
    createdAt: '2026-12-19T00:00:00.000Z',
    updatedAt: '2026-12-19T00:00:00.000Z'
  },
  {
    _id: 'blog-5',
    title: 'Building a Restaurant Management System with Spring Boot and React',
    slug: 'spring-boot-react-restaurant-management-system',
    excerpt:
      'A Java full-stack project walkthrough: a Spring Boot 3 REST API with JPA and MySQL, a React 18 + Redux Toolkit frontend, OTP login, Razorpay payments, and how I tested it.',
    content: `This is a walkthrough of one of my Java full-stack projects: a Restaurant Management System with a Spring Boot backend and a React frontend. It covers authentication, orders, reservations, the menu and a loyalty module. The source code is on GitHub (restorent_management_system for the backend and restorent_management_front_end for the frontend).

## Backend: Spring Boot 3, Java 17, JPA and MySQL

The backend is a Spring Boot 3.3 application on Java 17. It exposes 24 REST endpoints, organised in the usual layers:

- Controllers that accept and validate requests (Bean Validation on DTOs) and return consistent status codes
- Services that hold the business rules, such as order totals, reservation slots and loyalty points
- Spring Data JPA repositories with Hibernate mapping to a MySQL schema
- Pagination and sorting on list endpoints so the frontend never loads whole tables

## Frontend: React 18, Redux Toolkit, MUI and Tailwind CSS

The frontend is a React 18 single-page application. Redux Toolkit manages the cart, the logged-in user and the order state, and the UI is built with MUI components and Tailwind CSS. Two features needed extra care:

- OTP login by email, so customers can sign in without a password
- Razorpay payment integration, where the order is only confirmed after the payment is verified on the server

## How I tested it

Because I work as a QA Automation Engineer, testing was part of the build, not an afterthought:

- Every endpoint was tested with Postman and cURL: valid input, missing fields, wrong types, unauthorised calls and boundary values
- Database operations were checked directly with SQL to confirm that orders, payments and loyalty points were written correctly
- End-to-end UI flows (sign in, add to cart, pay, see the order) were tested in the browser

## What I learned

Building the whole stack myself showed me how a small change in an API contract ripples into the UI, and why clear status codes and validation messages matter. It is the same thinking I now use when I design Playwright and API test suites at Webkul.

If you are looking for a Java Full Stack Developer with strong testing skills, have a look at my other projects or get in touch.`,
    tags: ['java', 'spring boot', 'react', 'full stack'],
    coverImage: '',
    isPublished: true,
    publishedAt: '2026-12-19T00:00:00.000Z',
    createdAt: '2026-12-19T00:00:00.000Z',
    updatedAt: '2026-12-19T00:00:00.000Z'
  },
  {
    _id: 'blog-2',
    title: 'End-to-End Testing With Playwright: What I Learned',
    slug: 'e2e-testing-with-playwright',
    excerpt:
      'Lessons from building 18+ Playwright E2E suites with the Page Object Model for Krayin CRM: selectors, fixtures, test isolation, retries and running Playwright in GitHub Actions.',
    content: `As a QA Automation Engineer at Webkul, I have written 18+ Playwright end-to-end test suites for Krayin CRM, covering admin modules such as leads, contacts, quotes, mail, products, automation, webhooks and campaigns. Here is what made those suites reliable.

## Use the Page Object Model from day one

Each screen gets a page class that holds its locators and actions (for example createLead or openQuote). Tests then read like user stories, and when the UI changes I fix one page object instead of twenty tests.

## Pick selectors users would recognise

Playwright's role and label locators (getByRole, getByLabel, getByText) are far more stable than CSS chains. If an element has no good accessible name, I ask for a data-testid instead of relying on the DOM structure.

## Never use fixed sleeps

Playwright's web-first assertions (expect(locator).toBeVisible(), toHaveText()) wait automatically. Replacing waitForTimeout calls with proper assertions removed most of our flakiness.

## Keep tests independent

- Log in once with a setup project and reuse the saved storageState
- Create the data each test needs (through the UI or the API) instead of depending on another test
- Give each test unique names so tests can run in parallel

## Run Playwright in CI

Our Playwright suite runs in GitHub Actions on every pull request. I updated the workflow and added database-prefix support so parallel CI jobs do not collide. HTML reports and traces are uploaded as artifacts, so a failing test can be debugged from the trace viewer without re-running it locally.

## Takeaway

Good E2E automation is mostly about design: page objects, stable selectors, independent tests and a fast CI loop. Playwright makes each of those easy, which is why it is my first choice for UI test automation.`,
    tags: ['playwright', 'test automation', 'e2e', 'qa automation'],
    coverImage: '',
    isPublished: true,
    publishedAt: '2026-03-10T00:00:00.000Z',
    createdAt: '2026-03-10T00:00:00.000Z',
    updatedAt: '2026-12-19T00:00:00.000Z'
  },
  {
    _id: 'blog-3',
    title: 'REST API Testing With Postman and PHPUnit',
    slug: 'rest-api-testing-postman-phpunit',
    excerpt:
      'How I test REST APIs with Postman collections and PHPUnit: authentication, request/response schemas, status codes, negative cases and data integrity.',
    content: `API testing catches bugs earlier and faster than UI testing. For the Krayin REST API I wrote PHPUnit unit, feature and integration tests covering authentication, leads, pipelines, activities, contacts and the Swagger documentation endpoints. This is the checklist I follow for every endpoint.

## 1. Authentication and authorisation

- A request without a token returns 401
- A token without the right permission returns 403
- An expired or revoked token (Laravel Sanctum in Krayin's case) is rejected

## 2. Status codes and response schema

Every success path is checked for the exact status code (200, 201, 204) and the shape of the JSON body: required fields, types and no unexpected nulls. In Postman this is done with test scripts on each request; in PHPUnit with assertJsonStructure.

## 3. Negative and boundary cases

- Missing required fields, wrong types and values that are too long return 422 with a clear message
- Unknown IDs return 404, not 500
- Pagination limits and empty lists behave correctly

## 4. Data integrity

After a create or update call, I read the record back through the API (and, where useful, check the database) to confirm that what was stored matches what was sent, and that related records such as a lead's pipeline stage were updated too.

## 5. Make it repeatable

Postman collections use environment variables for the base URL and tokens, so the same collection runs against local, staging and CI. PHPUnit tests run in GitHub Actions on every pull request, so API regressions are caught before merge.

You can see the test cases in my krayin-rest-api-test-cases repository on GitHub.`,
    tags: ['api testing', 'postman', 'phpunit', 'rest api'],
    coverImage: '',
    isPublished: true,
    publishedAt: '2026-03-15T00:00:00.000Z',
    createdAt: '2026-03-15T00:00:00.000Z',
    updatedAt: '2026-12-19T00:00:00.000Z'
  },
  {
    _id: 'blog-1',
    title: 'Building A Portfolio That Is Easy To Update',
    slug: 'building-a-portfolio-that-is-easy-to-update',
    excerpt:
      'How this React + Vite portfolio stays easy to update, is deployed with GitHub Actions, and is pre-rendered to static HTML so search engines can read every page.',
    content: `This portfolio is a React and Vite single-page application hosted on GitHub Pages and deployed by a GitHub Actions workflow on every push.

## Content in one place

Projects, experience, skills and blog posts live in plain JavaScript data files, so updating the site means editing one file and pushing. An admin panel lets me preview changes in the browser before committing them.

## Making a single-page app searchable

A plain React app sends an empty page to crawlers and, on GitHub Pages, every route except the home page is served by 404.html. To fix that, a small Node script runs after vite build and writes a real HTML file for every route and blog post, with its own title, description, canonical URL, structured data (schema.org Person and BlogPosting) and readable content. It also generates the sitemap.xml.

The result: every page returns 200, and Google, LinkedIn previews and AI assistants can read the content without running JavaScript.`,
    tags: ['portfolio', 'react', 'seo', 'github actions'],
    coverImage: '',
    isPublished: true,
    publishedAt: '2026-03-04T00:00:00.000Z',
    createdAt: '2026-03-04T00:00:00.000Z',
    updatedAt: '2026-12-19T00:00:00.000Z'
  }
];

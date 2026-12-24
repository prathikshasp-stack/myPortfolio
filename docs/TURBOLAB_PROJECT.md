# TurboLab Portal --- Project Documentation

## 1. Project Overview and Business Purpose

**TurboLab Portal** (frontend package: `turbo-app`) is an internal
Applied Materials web application that enables business units (BUs) to
request lab and tool-readiness work and track each request through a
multi-stage workflow.

The workflow represented in the repository includes:

-   **Project Readiness Assessment (PRA):** request intake.
-   **SOW:** Statement of Work.
-   **ROM:** Rough Order of Magnitude estimates.
-   **CAR:** BU-side information entry.
-   **FSR:** submission.
-   **FDS:** generation and approval.
-   **Scheduling and slotting**, followed by **Ops-Ready** checks.
-   **Administration:** keywords, email configuration, document
    templates, access permissions, and master-data enrichment.
-   **Analytics**, embedded API documentation, and an AI chat assistant
    on the home page.

### User roles and capabilities

The repository documents or implements the following roles: Admin,
Support, BU Requestor, BU Manager, GWI Project Manager, and GWI Manager.
A read-only stakeholder capability is also present. Route guards enforce
role- and capability-based access.

### Repository scale

  Measure                                                    Value
  -------------------------------------- -------------------------
  Commits on default-branch history                          1,639
  First / latest commit dates              2025-10-12 / 2026-12-04
  Non-test JavaScript/JSX source files           Approximately 447
  Test files                                     Approximately 632

The repository contains many feature and bug-fix branches associated
with Jira-style keys such as `TURL-nnnn`.

**Repository caveat:** the root `README.md` remains a generic AMAT
React/Redux template. The root `CLAUDE.md` describes an AI-assisted
development workflow, not the product itself.

## 2. Technology Stack

  -----------------------------------------------------------------------
  Layer                               Technologies
  ----------------------------------- -----------------------------------
  Framework                           React 18, React Router v6
                                      (data-router-style route
                                      configuration)

  Build tooling                       Create React App (`react-scripts`
                                      5), CRACO, esbuild; 8 GB Node heap
                                      flag for builds;
                                      environment-specific builds

  State management                    Redux Toolkit, React-Redux,
                                      redux-persist

  HTTP and realtime                   Axios with custom
                                      instance/interceptors; native
                                      WebSocket service for AI chat

  Authentication                      `@amat/sso-oauth-react`; in-memory
                                      token manager

  UI libraries                        KendoReact 9,
                                      `@amat/web-design-components`,
                                      `@amat/data-grid`, Bootstrap 5 /
                                      Reactstrap, react-select,
                                      react-icons, `@amat/icons`

  Styling                             SCSS modules, Sass

  Visualization and export            D3, exceljs, xlsx, jspdf,
                                      html2canvas, canvg, file-saver,
                                      `@amat/export-kit`

  API documentation                   swagger-ui-react

  Quality                             ESLint (Airbnb), Prettier,
                                      Stylelint, Husky, pretty-quick,
                                      Jest, React Testing Library,
                                      `@amat/testing-library`, SonarQube
                                      configuration

  Observability                       `@amat/usage-tracking`, react-ga,
                                      web-vitals

  Delivery                            Jenkins shared-library pipeline,
                                      Docker, Helm, nginx

  Runtime references                  Node 20 / RHEL 9 Dockerfile
                                      reference; architecture
                                      documentation names Azure Red Hat
                                      OpenShift (ARO) and Ping Identity
  -----------------------------------------------------------------------

**Deployment qualification:** the repository contains container and Helm
deployment configuration. The actual production topology and production
deployment status were not independently verified.

## 3. Application Architecture

The frontend is organized into application/state/API concerns and
view/UI concerns.

``` text
Browser (Single-Page Application)
├── index.jsx / app.jsx
│   └── Redux store + persistence, SSO provider, router
├── view/routes/routes.jsx
│   └── Approximately 40 routes and ProtectedRoute guards
├── view/pages/
│   ├── add-new-request
│   ├── my-requests / bu-requests
│   ├── ROM / CAR / FSR / FDS
│   ├── schedule-and-slot / ops-ready
│   ├── analytics
│   ├── keywords / admin
│   └── api-docs
├── view/components/
│   └── Shared navigation, dashboard widgets, AI chat,
│       FDS, people picker, access request, session overlay, etc.
├── hooks/
│   └── Permissions, access requests, cancellation, AI chat,
│       dashboard stats and session-related hooks
├── application/
│   ├── store and reducers
│   ├── services (Axios API modules)
│   ├── services/api.js (shared Axios instance)
│   ├── services/websocket (AI chat client)
│   ├── session (expiry and draft save/restore)
│   └── fds-rules (equipment-level rules)
├── config/
│   └── JSON/JS form, grid, menu and template definitions
└── utils/
    └── Validation, version check, lazy-load retry and cache policy
```

### Key architectural patterns

-   **Config-driven UI:** question sets, forms, grids, FDS templates,
    and navigation are defined in JSON/JavaScript configuration and
    rendered by reusable components such as `QuestionRenderer`.
-   **Layered separation:** `application/` contains state and API
    services, while `view/` contains pages and UI components.
-   **Protected routing:** `ProtectedRoute` applies role- and
    capability-based access checks, including stakeholder restrictions.
-   **Centralized API access:** a shared Axios instance applies
    authentication and session-related behavior.

## 4. Major Features

  -----------------------------------------------------------------------
  Feature                             Description / repository evidence
  ----------------------------------- -----------------------------------
  Home dashboard                      Welcome content, dashboard
                                      statistics, recent activity, "new
                                      to TurboLab" content, and smart
                                      search

  AI chat assistant                   WebSocket-backed chat with
                                      connection status and reconnect
                                      behavior

  Readiness Assessment                Dynamic request-intake form with
                                      conditional questions

  SOW form                            Required-field and conditional
                                      validation

  My Requests / BU Requests           Request grids with actions and
                                      status badges

  ROM / CAR / FSR                     Request-specific estimation, BU
                                      information, and submission stages

  FDS                                 Spreadsheet-style generation and
                                      approval, including equipment-level
                                      rules

  Scheduling / Ops-Ready              Request scheduling, slotting, and
                                      readiness checks

  Admin tooling                       Keywords, email configuration,
                                      document templates, access
                                      permissions, and master-data
                                      enrichment

  Analytics                           Charts and reporting; some chart
                                      tabs are placeholders

  API documentation                   Embedded Swagger UI

  Session management                  Session-expiry handling, draft
                                      save/restore, and request blocking
                                      after expiry

  Deployment update handling          Version checks and reload
                                      banner/toast for stale frontend
                                      bundles
  -----------------------------------------------------------------------

## 5. Important Technical Implementations

### 5.1 Authentication and token handling

-   The shared Axios request interceptor attaches the SSO access token
    obtained from the in-memory token manager.
-   It can fall back to the SSO package after a page reload.
-   A shared refresh flag and subscriber queue coordinate concurrent
    requests so that multiple calls do not independently trigger token
    refresh.
-   After session expiry, subsequent requests are blocked or cancelled.
    A code comment references ticket `TURL-1696`.

### 5.2 Secure state persistence

The Redux persistence configuration uses a transform to exclude
`authToken` and `user` from the persisted authentication slice. This
prevents those credentials from being written to local storage through
redux-persist.

### 5.3 AI chat WebSocket client

The chat client manages connection lifecycle, SSO-token authentication,
connection status, and bounded automatic reconnection. The observed
reconnect policy uses up to five attempts, starts at approximately three
seconds, caps at approximately 30 seconds, and uses a lock to avoid
concurrent reconnect operations.

### 5.4 Config-driven forms and validation

Dynamic questions and form behavior are driven by configuration. ROM
conditional logic and validation utilities handle conditional fields and
form rules. The SOW form also applies required-field,
third-party-material, and per-chamber validation before enabling
submission.

### 5.5 Resilience and performance utilities

The repository includes lazy-loading retry behavior, lazy CSS loading,
resource hints, service-worker cache policy, and performance
documentation such as `PERFORMANCE_OPTIMIZATIONS.md` and
`FINAL_PERFORMANCE_SUMMARY.md`.

**Measurement caveat:** performance improvements are not quantified here
because the reported gains were not independently reproduced.

### 5.6 Automated testing

The repository contains approximately 632 test files using Jest and
React Testing Library, including ticket-specific regression tests. This
is a repository file count, not a verified test pass rate or coverage
result.

## 6. API and External Integrations

Backend endpoint hosts and paths are intentionally omitted.

-   **REST APIs via Axios:** request and readiness-assessment services,
    BU requests, dashboard statistics, recent activity, keywords, email
    configuration, authorization and permissions, request access,
    analytics, and assessment create/read operations.
-   **SSO/OAuth:** integrated through `@amat/sso-oauth-react`.
-   **AI chat:** authenticated WebSocket connection using the SSO token.
-   **OpenAPI:** the repository includes an OpenAPI specification
    (`openapi_qa.json`) rendered through Swagger UI.
-   **Environment configuration:** environment-specific `REACT_APP_*`
    variables.
-   **Local development:** proxy configuration through `setupProxy.js`.

## 7. Technical Challenges and Solutions

  -----------------------------------------------------------------------
  Challenge                           Implementation observed in the
                                      repository
  ----------------------------------- -----------------------------------
  Token expiry during long form       Token refresh coordination,
  sessions                            session-expiry manager, draft
                                      save/restore, and request blocking
                                      after expiry

  Concurrent API calls during token   One in-flight refresh operation
  refresh                             with a subscriber callback queue

  Credentials being persisted in      redux-persist transform excludes
  browser storage                     the token and user from persisted
                                      auth state

  Unreliable WebSocket connections    Bounded automatic reconnect with
                                      backoff and a reconnect lock

  Stale frontend bundles after        Version checking and reload
  deployment                          banner/toast, with cache-management
                                      utilities

  Maintaining consistency across a    Config-driven forms/grids and
  large UI                            shared components

  Heavy frontend builds               Increased Node heap setting and
                                      lazy-loading utilities
  -----------------------------------------------------------------------

## 8. Author Contributions

### Attribution method

Commit attribution was based only on Git author names/emails matching
the user's known identities: `Prathiksha`, `Prathiksha SP --CNTR`, and
the matching contractor email. Commits under other or generic identities
were not assumed to belong to the author.

  Metric                                            Value
  ---------------------------- --------------------------
  Authored non-merge commits                           17
  Authored merge commits                                9
  Total matching commits                 Approximately 26
  Active period                  2026-01-30 to 2026-02-13
  Files touched                                        16
  Non-merge line changes                      +359 / −169
  Repository history                        1,639 commits

The nine merge commits include merges associated with pull requests #14,
#18, #19, and #37, as well as branch synchronization from `release/dev`.

**Accurate characterization:** the attributable work is primarily
frontend UI polish, responsive styling, defect fixes, and
form-validation improvements. It should not be presented as ownership of
the overall architecture or end-to-end product features.

### Contribution details

**Home page and dashboard** - Fixed responsive layout and spacing
issues. - Improved dashboard-statistics spacing and Recent Activities
styling. - Updated AI chat box layout, including its input wrapper and
related styling. - Files included home/dashboard SCSS modules, recent
activity UI, AI chat UI/styles, and button styles.

**My Requests** - Updated button styling and spacing in
`my-requests.module.scss`.

**Readiness and SOW forms** - Added a memoized `isFormValid` validator
in `sow-form.jsx`. - Covered required fields, conditional
third-party-material fields, and per-chamber product/support-type
checks. - Disabled the Submit button until the form passed validation
and updated the label to "Submit SOW". - Refined info/warning icon
rendering in `question-renderer.jsx`; an attempted external-SVG change
was subsequently reverted to inline SVGs. - Made text, color, and layout
corrections in readiness and SOW form stylesheets.

**Question and configuration content** - Updated
`addRequestQuestions.json` and `sowFormConfig.json` for wording,
structure, and question-related fixes.

**Collaboration** - Worked through feature branches, synchronized with
`release/dev`, and delivered changes through Bitbucket pull requests.

### Attribution limitations

-   Commits under other local identities may or may not belong to the
    author; they were excluded.
-   Jira ticket IDs cannot be reliably assigned where commit messages do
    not include ticket keys.
-   Code history does not reveal reviews, design discussions, or testing
    performed outside Git.

## 9. CI/CD and Deployment

The repository includes a Jenkins pipeline definition that loads an
Applied Materials shared Jenkins library and invokes a local
`PipelineTemplateUI.groovy`.

Observed configuration includes:

-   Service name: `turbolab-ui`.
-   Technology: UI.
-   Build output directory: `build`.
-   Node 20 / RHEL 9 Dockerfile reference.
-   SonarQube project configuration.
-   Environment variable files for dev, QA, UAT, and production.
-   Docker image packaging and Helm chart deployment configuration.
-   Helm defaults for a ClusterIP service on port 8080, rolling updates,
    and autoscaling from one to five replicas at configured CPU/memory
    targets.
-   nginx configuration for HTTP-to-HTTPS redirect, HTTP/2, TLS 1.2/1.3,
    gzip, and SPA fallback routing.
-   Husky pre-commit checks, Prettier/ESLint, Jest, and SonarQube
    configuration.

The default branch is `master`; `release/dev` appears as an integration
branch in merge history.

**Limitations:** the exact environment-promotion process and actual
production topology were not verified. No CI/CD implementation or
pipeline ownership is attributable to the author from the examined Git
history.

## 10. Completed and Unfinished Areas

### Present in the repository

-   Home dashboard and request intake.
-   SOW workflow and request grids.
-   ROM, CAR, FSR, FDS, scheduling, and Ops-Ready routes.
-   Admin pages and analytics area.
-   AI chat frontend client.
-   Authentication, token refresh, session expiry, and draft handling.
-   Jenkins, Docker, nginx, and Helm configuration.

### Placeholder, planned, or not fully verified

-   Some analytics chart tabs render a coming-soon placeholder.
-   A general coming-soon page exists.
-   `ROM_PAGE_REQUIREMENTS.md` and
    `docs/MOVE_IN_SHEET_UI_WIRING_PLAN.md` are requirement/plan
    documents; implementation completeness was not established.
-   `docs/Architecture/TurboLab_Portal_Microservice_Architecture.md` is
    a design proposal describing a 12+3 microservice architecture, an
    estimated 297-day effort, and ARO. It is not evidence that those
    backend services were implemented in this frontend repository.
-   TODO markers remain in some admin and FDS components.
-   The root README is still a generic template.

## 11. Skills Demonstrated by Attributable Work

-   React component maintenance and debugging in a large enterprise
    codebase.
-   Responsive UI development and SCSS module styling.
-   Client-side form validation using memoized logic and
    conditional/nested rules.
-   Working with config-driven forms and JSON question definitions.
-   Git feature-branch workflow, integration-branch synchronization, and
    Bitbucket pull requests.
-   Frontend development within a React 18, Redux Toolkit, KendoReact,
    and enterprise SSO environment.
-   UI defect resolution and refinement based on design/functional
    feedback.

The repository contains WebSocket architecture, authentication
infrastructure, and CI/CD configuration, but those areas are **not
attributed to the author** based on the available commit evidence.

## 12. Resume Bullet Points

-   Resolved responsive UI and layout defects across the home dashboard,
    dashboard statistics, Recent Activities, AI chat widget, and My
    Requests pages in an enterprise React application using SCSS
    modules.
-   Implemented client-side SOW form validation in React, covering
    required fields, conditional third-party-material inputs, and
    per-chamber checks, and disabled submission until the form was
    valid.
-   Refined a config-driven readiness-assessment question renderer and
    its JSON configuration, improving icon rendering, content, and
    styling.
-   Collaborated in a multi-developer Git workflow using feature
    branches, integration-branch merges, and reviewed Bitbucket pull
    requests.
-   Contributed frontend fixes within a React 18, Redux Toolkit,
    KendoReact, and enterprise SSO-secured application supported by
    ESLint, Prettier, and Jest tooling.

## 13. Portfolio-Ready Project Description

### TurboLab Portal --- Enterprise Lab-Readiness Request Platform

TurboLab Portal is an internal enterprise single-page application that
enables business-unit users to submit lab and tool-readiness assessments
and track requests through estimation, information capture, document
approval, scheduling, and operational-readiness stages. The frontend
uses React 18, Redux Toolkit, and KendoReact, integrates with enterprise
SSO and REST services, and includes role-based access, configurable
forms, administrative tools, analytics, and an AI chat interface.

**My role --- Frontend Developer (contract):** contributed UI fixes and
responsive styling across the home dashboard and request pages;
implemented client-side validation for the Statement of Work form; and
refined the dynamic readiness-assessment question renderer and its
configuration. Work was delivered through feature branches and Bitbucket
pull requests as part of a multi-developer team.

## 14. Verification Notes and Caveats

-   Analysis covered repository documentation, package configuration,
    routes, API layer, Redux store, WebSocket service, Jenkins pipeline,
    Helm configuration, nginx configuration, and the author's matching
    Git diffs.
-   Not every one of the approximately 447 source files was reviewed
    line by line.
-   Backend repositories, deployed environments, Jira records, and
    pull-request review comments were not accessed.
-   Endpoint hosts, API paths, `.env` values, license files, and
    deployed-environment data were intentionally excluded.
-   No performance, user-count, productivity, or time-saved metrics were
    invented.
-   Repository-level test-file counts do not establish test coverage,
    passing status, or production quality.
-   Design-document estimates and target-user claims are not presented
    as delivered achievements.
-   Confirm company policy before publishing internal Applied Materials
    product details or repository-specific information in a public
    portfolio.

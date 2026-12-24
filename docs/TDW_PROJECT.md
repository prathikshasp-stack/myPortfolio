# TDW UI Next Gen --- Recipe Search

## 1. Project overview

**What it is:** TDW UI Next Gen is a React/TypeScript single-page
application that modernizes an existing Angular 7 enterprise application
(TDW UI) used for semiconductor-manufacturing test and metrology data.

The functionality implemented and routed in this repository is primarily
the **Recipe Search** experience. Users can search recipes across
business units, chamber types, tools, date ranges, and recipe
parameters, then view, filter, and export the results.

**Business purpose:** Provide engineers with a responsive, SSO-secured
way to find process recipes and download recipe XML or tabular exports,
with access restricted to users in authorized directory groups.

**Project status:** The repository contains development, QA, UAT, and
production configuration and a multi-environment deployment pipeline.
Whether the application is currently live in production cannot be
verified from the repository.

### Repository facts

  Item                                                        Value
  ----------------------- -----------------------------------------
  Total commits                                                 216
  Commit history period            17 March 2026 -- 30 October 2026
  Distinct contributors                                           5
  Tracked test files                                             64
  Largest source file       `src/pages/Recipes.tsx` (\~1,900 lines)

## 2. Technology stack

  -----------------------------------------------------------------------
  Layer                               Technologies
  ----------------------------------- -----------------------------------
  Language                            TypeScript

  Frontend                            React 18

  Build/dev server                    Vite with development, QA, and
                                      production modes

  Routing                             `react-router-dom` v7

  UI components                       Progress KendoReact Grid, Forms,
                                      Dropdowns, DateInputs, Dialogs,
                                      Notification, TreeView, Upload,
                                      Layout, Conversational UI

  Styling                             Kendo default theme, CSS,
                                      responsive layout utilities

  Also installed                      AG Grid for React (the primary
                                      results grid uses KendoReact)

  Data fetching                       Axios; TanStack React Query is
                                      installed, but its use in the
                                      recipe flow is not fully
                                      established

  Authentication                      Ping Identity via OIDC,
                                      `oidc-client-ts`,
                                      `react-oidc-context`, Authorization
                                      Code + PKCE

  State management                    React Context and component state

  Testing                             Jest, React Testing Library,
                                      babel-jest, jsdom

  Lint/format                         ESLint, Stylelint, Prettier

  CI/CD                               Jenkins shared pipeline library,
                                      Docker, JFrog, Helm, OpenShift,
                                      SonarQube configuration

  AI-assisted development             Claude Code project instructions
                                      and agentic-SDLC tracking/skill
                                      files
  -----------------------------------------------------------------------

**Implementation note:** Some project documentation describes a Next.js,
Tailwind, shadcn, Zustand, and Plotly stack. The implementation
described in this document is based on the actual repository
configuration and code: Vite, React, KendoReact, and React Context.

## 3. Application architecture

The application is a Vite-built React SPA. Static assets are served from
a container deployed to OpenShift.

``` text
Browser
  |
  +-- main.tsx
  |     +-- OIDC configuration bootstrap
  |     +-- Discovery/JWKS initialization and retries
  |     +-- AuthProvider
  |
  +-- App.tsx
  |     +-- LoadingProvider
  |     +-- Public routes
  |     |     +-- /login
  |     |     +-- /callback
  |     |     +-- /silent-renew
  |     |     +-- /access-denied
  |     |
  |     +-- Protected routes
  |           +-- /recipes
  |           +-- /help
  |           +-- ProtectedRoute and group check
  |
  +-- components/
  |     +-- NavigationBar
  |     +-- Kendo filter menus and searchable inputs
  |     +-- ParameterSection
  |     +-- GlobalTimeoutNotification
  |     +-- Footer
  |     +-- Bug-report widget loader
  |
  +-- hooks/
  |     +-- useRecipeData
  |     +-- useRecipeSearch
  |     +-- useApiCall
  |     +-- useUserProfile
  |
  +-- api/
  |     +-- Axios instances and interceptors
  |     +-- recipeApi / toolsApi / metrologyApi / services
  |
  +-- auth/
        +-- authConfig
        +-- PrefixedStorage
        +-- oidcConfigService
        +-- groupUtils
        +-- ProtectedRoute
        +-- AuthCallback
              |
              v
       Backend REST microservices
       +-- Recipe search
       +-- Tools and business-unit data
       +-- Export services
       +-- Metrology-related services
```

### Key architectural choices

-   Separate Axios instances are used for backend services, with base
    URLs supplied through `VITE_*` environment variables.
-   Authentication tokens are stored through `PrefixedStorage`, which
    namespaces local storage keys to reduce collisions between
    applications or environments on the same domain.
-   UI authorization is derived from a groups claim in the JWT. The code
    explicitly notes that client-side claim decoding is not a substitute
    for backend signature verification or authorization.
-   Vite build configuration validates required OIDC environment
    variables before building.
-   OIDC initialization occurs before the application is rendered,
    allowing authentication configuration to be prepared before
    protected routes are used.

## 4. Major features

  -----------------------------------------------------------------------
  Feature                             Implementation status
  ----------------------------------- -----------------------------------
  Ping Identity SSO using             Implemented
  Authorization Code + PKCE           

  Silent token renewal and callback   Implemented
  handling                            

  Stale OIDC state recovery           Implemented

  Group-based access control and      Implemented
  Access Denied page                  

  Responsive navigation, profile      Implemented
  menu, and mobile sidebar            

  Cascading BU → chamber type → tool  Implemented
  → recipe filters                    

  Async/wildcard searchable dropdowns Implemented
  with virtual scrolling and a        
  five-minute client cache            

  Recipe parameter/activity search    Implemented

  Date-range filtering                Implemented

  Kendo results grid with sorting,    Implemented
  row selection, and custom column    
  filters                             

  Server-side pagination with grid    Implemented in code
  virtual scrolling                   

  Single- and multi-select recipe XML Implemented
  download                            

  CSV/table export through export     Implemented
  APIs                                

  Global slow-request notification    Implemented
  across Axios instances              

  Feature-flagged embedded Bug Report Implemented
  Widget                              

  Help page                           Minimal implementation

  Metrology/folder views              Components, hooks, and API services
                                      exist, but are not routed in
                                      `App.tsx`

  Search Run, Defect Analysis, EPR,   Not implemented in this repository
  Documents, and other migration-plan 
  screens                             
  -----------------------------------------------------------------------

### Recipe Search user flow

1.  The user signs in through Ping Identity SSO.
2.  The application checks the user's directory-group claim and grants
    or denies access to protected routes.
3.  The user selects a business unit.
4.  Available chamber types are filtered based on the selected business
    unit.
5.  Tool and recipe choices depend on the selected chamber type and
    other search criteria.
6.  The user can add recipe parameters and date-range criteria.
7.  The application requests matching recipes and displays them in the
    KendoReact grid.
8.  The user can filter, sort, select rows, and export recipe XML or
    tabular data.

## 5. Important technical implementations

### 5.1 OIDC bootstrap and resilient configuration

`oidcConfigService.ts` initializes OIDC configuration by retrieving
discovery and JWKS information, with retry behavior and a CORS-fallback
path. Configuration is initialized before the first application render.

The authentication implementation uses Ping Identity as the identity
provider and the Authorization Code flow with PKCE.

### 5.2 Namespaced token storage

`PrefixedStorage` implements the browser `Storage` interface while
adding a namespace to stored keys. This reduces the risk of
token/storage-key collisions when multiple applications or environments
share a domain.

### 5.3 JWT group-based authorization

The application decodes the groups claim from the user's JWT and uses it
to control access to protected UI routes and filter the available
business units.

The frontend group check is a UI access-control mechanism only. Backend
services remain responsible for validating tokens and enforcing
authorization.

### 5.4 Global request instrumentation

`httpInterceptors.ts` applies a shared slow-request notification helper
to the Axios instances.

-   Requests taking longer than approximately 10 seconds can trigger a
    slow-request notification.
-   The notification is applied across configured service clients.
-   Long-running downloads can opt out of the notification behavior.
-   The helper does not cancel the underlying request.

### 5.5 Server-driven pagination and virtual scrolling

The KendoReact grid uses virtual scrolling with backend page fetching.

-   The frontend requests pages using a page parameter.
-   The API supports up to 1,000 rows per page.
-   Fetched pages are cached by the client-side implementation.
-   Filtering and sorting are recomputed over the loaded rows as
    implemented in the recipe page.

The repository contains this implementation even though an older
infinite-scroll design document describes it as future work.

### 5.6 Cascading searchable dropdowns

The recipe search filters depend on each other:

-   Chamber types depend on selected business units.
-   Tool and recipe choices depend on the selected chamber types.
-   Searchable dropdowns support asynchronous and wildcard search.
-   Virtual scrolling and a five-minute client cache help manage larger
    option sets.
-   Cache-clear hooks support refreshing dependent values when
    selections change.

### 5.7 Environment-specific builds

Vite scripts support development, QA, and production build modes.
Required environment values are checked at build time, and
`verify-build.js` helps detect an incorrectly configured environment
bundle.

### 5.8 Responsive layout improvements

The project includes helper scripts for converting pixel-based
dimensions to viewport units and related CSS updates. Other responsive
techniques include text ellipsis for long values and Kendo splitter
layout adjustments.

### 5.9 Development API bypass and mock identity provider

-   `apiBypass.ts` provides a development mechanism to skip a specific
    endpoint.
-   `src/dev/mock-oidc-server.js` provides a mock OIDC server for local
    development.

## 6. API integrations

The following endpoint paths are referenced in the code. Hosts are
intentionally omitted.

  -----------------------------------------------------------------------------
  Area                                Endpoints
  ----------------------------------- -----------------------------------------
  Recipes                             `GET /v3/recipes/chambertypes`

  Recipes                             `GET /v3/recipes/params`

  Recipes                             `GET /v3/recipes/fpdata`

  Advanced recipe search              `POST /v3/recipes/advancesearch?page=N`

  Recipe export                       `/v3/recipes/advancesearch/export`

  Recipe search service               `POST /v3/demorecon/chambertypes`

  Tool mapping                        `GET /v3/toolmapping/getNames`,
                                      `/v3/toolmapping/dataSearch`

  Tools                               `GET /v3/tools/list`

  Business units                      `GET /v3/getactivebus`

  Data source                         `GET /v1/api/dataSource`

  Metrology (not routed)              `/v3/fileLoaderTypes`, `/v3/folders`,
                                      `/v3/metrologyTools/data/column`

  Export                              `/v3/data/export`
  -----------------------------------------------------------------------------

### API integration notes

-   Bearer tokens are injected through request interceptors.
-   Service base URLs are configured through environment variables.
-   The code contains development fallback URLs; internal hostnames and
    values are deliberately excluded here.
-   TanStack React Query is installed as a dependency, but the recipe
    workflow primarily uses direct Axios calls inside hooks/components
    in the reviewed implementation. The full extent of React Query usage
    has not been audited.

## 7. Technical challenges and solutions

  -----------------------------------------------------------------------
  Challenge                           Solution
  ----------------------------------- -----------------------------------
  Client ID and redirect URI          Added per-environment client
  mismatches across environments      configuration, namespaced storage,
  caused login issues or loops        and stale OIDC state recovery

  Users without the required          Added group-claim checks, BU/group
  authorization could reach protected mapping, and a dedicated Access
  UI paths                            Denied page

  Large recipe result sets needed     Implemented backend pagination and
  efficient loading                   Kendo virtual scrolling

  Dropdowns were slow with large      Added asynchronous search, wildcard
  option sets                         matching, virtual scrolling,
                                      caching, and loading feedback

  Wide data grids were difficult to   Improved responsive layout,
  use on smaller screens              viewport-based sizing, ellipsis,
                                      and splitter behavior

  Kendo filter menus needed           Built custom checkbox, select-all,
  application-specific behavior       date-range, and data-size filter
                                      components

  Environment-specific builds could   Added build-time environment
  be configured incorrectly           validation and a build verification
                                      script

  Backend API paths changed during    Updated API integrations and
  development                         removed unused legacy calls through
                                      iterative API migration work

  Broad UI behavior needed regression Added unit tests across components,
  coverage                            hooks, authentication, and API
                                      modules
  -----------------------------------------------------------------------

## 8. CI/CD and deployment

The repository contains a Jenkins pipeline that delegates to a shared
pipeline library template.

### Pipeline stages

1.  **Initialize:** Validate webhook information and map the branch to
    an environment.
2.  **CI checks:** Run configured checks for applicable non-release
    webhook builds.
3.  **Deployment ticket:** Create a deployment ticket for production
    releases.
4.  **Docker build and push:** Build the UI image and push it to the
    artifact registry.
5.  **Helm release:** Use the Helm chart and environment-specific
    values.
6.  **Deploy:** Deploy the application to OpenShift.
7.  **Git tag:** Tag the release as part of the pipeline.
8.  **Post-deployment initialization:** Run the configured
    post-deployment step.

### Deployment configuration

-   Jenkins uses a shared pipeline library
    (`PipelineTemplateUI.groovy`).
-   The UI Docker build uses Node.js 20.
-   The Docker image is pushed to a JFrog-style artifact registry.
-   A Helm chart defines Deployment, Service, Route, and Horizontal Pod
    Autoscaler resources.
-   The configured HPA range is one to five replicas.
-   Environment-specific Helm values are maintained under
    `pipeline/variables/`.
-   Branches map to development, QA, UAT, and production environments.

The repository history shows a feature-branch and pull-request workflow,
with release branches used for environment promotion.

**Contribution boundary:** I contributed to the application and worked
within this delivery process. Do not claim sole ownership of the shared
Jenkins pipeline or deployment platform unless separately confirmed.

Actual deployment frequency, success rate, and production URLs cannot be
verified from the repository.

## 9. Git contributions

The contribution figures below are based on the supplied repository
analysis. The author attribution assumes that commits under the names
`Prathiksha`, `Prathiksha S P`, and `Prathiksha SP --CNTR` belong to the
same contributor, consistent with the configured Git user. Confirm this
mapping before publishing the figures externally.

  Metric                                               Repository-derived value
  ------------------------------------------ ----------------------------------
  Total repository commits                                                  216
  Commits attributed to the contributor                                     205
  Approximate share of commits                                              95%
  Active period                                13 April 2026 -- 30 October 2026
  Raw line churn                                              +77,384 / −29,572
  File changes represented in churn metric                                  892
  Visible pull-request merge range                    Approximately PR #1--#112

Raw line churn includes lockfiles, generated files, and build-output
changes. It should not be presented as a measure of hand-written code or
project ownership.

### Work themes by period

  -----------------------------------------------------------------------
  Period                              Main work
  ----------------------------------- -----------------------------------
  April 2026                          Ping SSO login, mock-user flow,
                                      navigation layout, cookies, and
                                      project setup

  May 2026                            Tools/chamber/recipe/parameter API
                                      integration, Recipe Search UI,
                                      Kendo grid and filters, splitter
                                      layout, XML download, responsive
                                      design, and SSO client-ID fixes

  June 2026                           CI/CD and Helm integration, QA
                                      build fixes, BU access filtering,
                                      group authorization, responsive
                                      sizing,
                                      dropdown/checkbox/date-range fixes,
                                      and parameter API integration

  July 2026                           UI feedback iterations, dropdown
                                      and ordering behavior, ellipsis,
                                      font sizing, notifications,
                                      advanced-search API, and API
                                      cleanup

  August 2026                         Pagination, downloads, unit-test
                                      work, development environment
                                      fixes, Kendo grid fixes, and export
                                      API integration

  September--October 2026             Recipe Search modernization, API
                                      migration, base-URL updates,
                                      production configuration changes,
                                      and Bug Report Widget integration
  -----------------------------------------------------------------------

## 10. Skills demonstrated

-   **Frontend development:** React 18, TypeScript, hooks, React
    Context, React Router, KendoReact Grid, Forms, Dropdowns, and custom
    filter components.
-   **Authentication and authorization:** Ping Identity OIDC,
    Authorization Code + PKCE, silent renewal, discovery/JWKS
    initialization, JWT claims, and group-based UI access.
-   **API integration:** Axios instances, Bearer-token interceptors,
    async search, caching, cascading queries, pagination, and file
    exports.
-   **Data-grid engineering:** Kendo virtual scrolling, server-driven
    pagination, sorting, row selection, and custom column filters.
-   **Responsive UI:** Viewport-based sizing, mobile navigation,
    splitter layouts, and handling wide tabular content.
-   **Testing:** Jest and React Testing Library across components,
    hooks, authentication, and API modules.
-   **DevOps awareness:** Jenkins, Docker, JFrog, Helm, OpenShift, and
    multi-environment configuration.
-   **Modernization:** Incremental migration from a legacy Angular 7
    interface to a React-based implementation.

## 11. Resume bullet points

Use only statements you can explain and substantiate in an interview.

-   Developed the Recipe Search module of a React 18 and TypeScript
    modernization of a legacy Angular 7 enterprise application, using
    Vite and Progress KendoReact.
-   Implemented Ping Identity SSO using OIDC Authorization Code flow
    with PKCE, including silent renewal, callback handling, namespaced
    token storage, and group-based UI access control.
-   Built cascading, searchable business-unit, chamber-type, tool, and
    recipe filters with asynchronous wildcard search, virtual scrolling,
    and client-side caching.
-   Implemented server-driven pagination with KendoReact virtual
    scrolling, custom column filters, sorting, row selection, and
    XML/CSV export functionality.
-   Developed reusable Axios infrastructure with per-service instances,
    Bearer-token interceptors, and global slow-request notifications.
-   Contributed to a Jest and React Testing Library test suite covering
    components, hooks, authentication, and API modules; an 80% global
    coverage threshold is configured, but the achieved coverage was not
    verified.
-   Worked with multi-environment Vite builds and contributed to
    application delivery through Jenkins, Docker, Helm, and OpenShift.
-   Integrated a feature-flagged Bug Report Widget micro-frontend into
    the application shell.
-   Contributed 205 of 216 repository commits under the stated
    author-alias assumption, using a feature-branch and pull-request
    workflow.

## 12. Interview-ready project explanation

"TDW UI Next Gen is a React and TypeScript modernization of an existing
Angular 7 enterprise application used for semiconductor-manufacturing
recipe and metrology data.

The implemented module I mainly worked on is Recipe Search. It allows
engineers to search recipes using business unit, chamber type, tool
name, recipe name, date range, and recipe parameters. I developed the
search UI using React and KendoReact, integrated the backend APIs using
Axios, and implemented cascading searchable dropdowns with caching and
virtual scrolling.

I also worked on Ping Identity SSO using OIDC Authorization Code flow
with PKCE. The application handles login, callback, and silent renewal,
and checks the user's directory-group claim to control access to
protected pages.

For large result sets, I worked on server-side pagination with Kendo
grid virtual scrolling, custom filters, sorting, and row selection. I
also integrated recipe XML downloads and table exports.

The application uses Vite, React Context, Jest and React Testing
Library, and is delivered through a Jenkins, Docker, Helm, and OpenShift
pipeline across multiple environments."

## 13. Portfolio-ready project description

### TDW UI Next Gen --- Recipe Search

**Technologies:** React 18, TypeScript, Vite, React Router, Progress
KendoReact, Axios, Ping Identity OIDC, PKCE, Jest, React Testing
Library, Jenkins, Docker, Helm, OpenShift.

TDW UI Next Gen is a modern React-based interface replacing a legacy
Angular 7 application used for semiconductor-manufacturing recipe and
metrology data. The implemented Recipe Search experience provides
cascading searchable filters across business units, chamber types,
tools, and recipes; parameter and date-range search; a server-paginated
virtual-scroll results grid; and XML/CSV export.

Authentication is integrated with Ping Identity using OIDC Authorization
Code flow with PKCE, with group-based UI access control. The application
is configured for multiple environments and delivered through a Jenkins,
Docker, Helm, and OpenShift workflow.

**Role:** Primary contributor to the Recipe Search UI, authentication
flow, API integration layer, and related test suite, based on the
supplied repository contribution analysis.

## 14. Gaps and items to verify

  -----------------------------------------------------------------------
  Area                                Note
  ----------------------------------- -----------------------------------
  Migration scope                     Only `/recipes` and `/help` are
                                      routed. Metrology, defect analysis,
                                      EPR, documents, and other
                                      migration-plan areas are not
                                      implemented as routed pages in this
                                      repository.

  Documentation mismatch              Some project documentation
                                      describes Next.js/Tailwind/Zustand,
                                      which does not match the
                                      Vite/KendoReact/Context
                                      implementation.

  Infinite-scroll documentation       The older design document describes
                                      virtual/infinite scrolling as
                                      future work, but pagination and
                                      virtual scrolling are present in
                                      the code.

  Dependencies and partial code       AG Grid and TanStack React Query
                                      are installed; the primary grid is
                                      KendoReact, and React Query usage
                                      in the recipe flow is not fully
                                      audited. Metrology
                                      components/services exist but are
                                      not routed.

  Security review                     Environment files are tracked in
                                      Git, and `VITE_OAUTH_CLIENT_SECRET`
                                      is read by `authConfig.ts`.
                                      Vite-exposed `VITE_*` values are
                                      bundled into browser code. Confirm
                                      whether a real secret is present; a
                                      browser SPA should not contain a
                                      confidential client secret. Review
                                      history and rotate/remove any
                                      exposed credential as appropriate.

  Tests                               There are 64 tracked test files and
                                      an 80% global coverage threshold is
                                      configured. Actual pass rate and
                                      achieved coverage were not measured
                                      for this document.

  Production status                   Environment configuration exists,
                                      but live production status, user
                                      counts, performance gains, and
                                      uptime are not verified.

  Build output                        A `build/` directory is committed;
                                      confirm whether generated build
                                      output should be excluded from
                                      source control.

  Attribution                         Commit ownership is inferred from
                                      author-name variants and should be
                                      confirmed before external
                                      publication.
  -----------------------------------------------------------------------

## 15. Confidentiality and external sharing

Before sharing this document outside the company, confirm that employer
policy permits publishing project descriptions. Internal hostnames,
client IDs, credentials, and endpoint hosts have been omitted. However,
the semiconductor-manufacturing context and recipe-data details may
themselves be sensitive.

Do not publish secrets, environment-file values, internal URLs, or
confidential implementation details. In particular, verify the
client-secret concern before sharing any configuration-related material.

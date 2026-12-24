# Almanac UI --- Project Documentation

> **Purpose:** Project context document for development, onboarding,
> technical discussions, and interview preparation.\
> **Role context:** Front-End Developer\
> **Primary stack:** Angular 15, TypeScript, RxJS, Kendo UI, Plotly.js\
> **Confidentiality:** Internal engineering platform. Back-end
> endpoints, hostnames, proprietary data, and internal identifiers are
> intentionally omitted.

------------------------------------------------------------------------

## 1. Project Overview

**Almanac UI** is the main web front end of an internal engineering
data-analytics platform used by a semiconductor-equipment manufacturer.

The application helps process and metrology engineers:

-   Create and manage projects, also called **demos**, and browse the
    runs associated with them.
-   View run feeds, wafer and lot metadata, logbooks, and sensor data.
-   Browse metrology feeds from different metrology tool types and
    associate files with process runs.
-   Compare process runs and visualize metrology results, including
    wafer maps, CD-SEM, AFM, TME, defect, mercury-probe, IPD, and LIMS
    reports.
-   Export comparison results to Excel and PowerPoint.
-   Use administration dashboards and configuration pages.

The platform is a large, multi-team application. This document
distinguishes application-wide capabilities from work attributable to
the front-end contributor described below.

**Business purpose:** Based on the application structure and naming, the
platform appears intended to reduce the time engineers spend finding,
correlating, comparing, and reporting process-run and metrology data.
This is an inference from the codebase, not a verified
product-requirements statement.

## 2. Technology Stack

  ----------------------------------------------------------------------------
  Area                                Technologies
  ----------------------------------- ----------------------------------------
  Framework                           Angular 15.2

  Language                            TypeScript 4.9

  Reactive programming                RxJS 6.6

  UI components                       Kendo UI for Angular 13.5, ng-bootstrap,
                                      Bootstrap 4, ng-select,
                                      ng-multiselect-dropdown, Angular CDK

  Charts and visualization            Plotly.js 2.12, Highcharts 11,
                                      ApexCharts, Chart.js / ng2-charts, Kendo
                                      Charts

  Excel and PowerPoint export         ExcelJS, PptxGenJS, Kendo Excel/PDF
                                      export, file-saver, html-to-image

  Authentication and session          angular-auth-oidc-client (OIDC),
                                      bn-ng-idle

  Real-time notifications             @microsoft/signalr

  Micro-frontends                     Webpack Module Federation,
                                      @angular-architects/module-federation,
                                      ngx-build-plus

  Utilities                           lodash, underscore, luxon,
                                      moment-timezone, date-fns, ml-matrix,
                                      regression, compressed-json

  Unit testing                        Karma, Jasmine

  Code quality                        ESLint (angular-eslint), legacy TSLint,
                                      SonarQube

  Build and deployment                Angular CLI, Jenkins shared pipeline,
                                      Docker, JFrog, Helm, OpenShift

  Source control                      Self-hosted Bitbucket
  ----------------------------------------------------------------------------

### Environments

The Angular configuration includes environment variants for:

-   Development
-   Development beta
-   QA
-   QA beta
-   UAT
-   Production
-   Production beta

Environment-specific API configuration is maintained through Angular
environment files and build replacements.

## 3. High-Level Architecture

``` text
Browser
  |
  v
Angular 15 application shell
  |
  +-- OIDC authentication and idle-timeout handling
  |
  +-- Shared application UI
  |     +-- Header and footer
  |     +-- Alerts and SignalR notifications
  |
  +-- Lazy-loaded feature modules
  |     +-- mydemos
  |     +-- runfeed
  |     +-- runfeedpro
  |     +-- almanac-compare
  |     +-- plan / run / setup / measure / analyze / report
  |     +-- admin
  |     +-- other feature and support modules
  |
  +-- Shared components, pipes, and services
  |
  +-- Module Federation remote
        +-- Access management application

Angular application
  |
  +-- HTTP(S) REST APIs
  +-- SignalR notification hub
```

### Architectural patterns

-   **Lazy loading:** Feature modules are loaded through the central
    Angular routing configuration.
-   **Feature service layer:** Services wrap Angular `HttpClient` calls
    and separate API communication from component presentation.
-   **Reactive state sharing:** Services use RxJS `BehaviorSubject`
    streams to share state between related components.
-   **Environment configuration:** API base URLs and other settings are
    selected through Angular environment configurations.
-   **Micro-frontend integration:** The shell integrates a remote
    access-management application through Webpack Module Federation.

## 4. Main Feature Areas

  -----------------------------------------------------------------------
  Feature                             Purpose
  ----------------------------------- -----------------------------------
  Projects / My Demos                 View and create projects or demos,
                                      classify projects, and configure
                                      SDS groups

  Run Feed                            Browse runs, add or restore runs,
                                      manage run-related settings, and
                                      access related views

  Lot Details and Metadata            Search lots, apply date-range
                                      filters, and view lot metadata

  Wafer History                       Select lots and wafers, view wafer
                                      history, configure grid columns,
                                      and download data

  Metrology Feed                      Browse metrology files, filter by
                                      metadata, and link files to process
                                      runs

  Almanac Compare                     Compare multiple runs and visualize
                                      metrology reports

  Excel and PowerPoint Export         Export comparison data and
                                      visualizations for reporting

  Logbook                             View run logbook information; some
                                      UI behavior is
                                      configuration-controlled

  Admin Dashboards                    Access business-unit adoption
                                      dashboards and report configuration

  Access Management                   Integrate access-management
                                      functionality through a
                                      micro-frontend
  -----------------------------------------------------------------------

## 5. Important Technical Implementations

### 5.1 Wafer History

**Location:** `src/app/runfeed/feed/wafer-history/`

Wafer History provides selection and data views for wafer-related
information.

Implementation details:

-   The feature is organized into selection and data child components
    with a dedicated service.
-   `WaferHistoryService` exposes `BehaviorSubject`-backed observables
    for shared state such as visibility, selected lot, selected wafers,
    and searched wafer ID.
-   The service makes REST API calls to fetch wafers and wafer-history
    data.
-   User-specific grid-column preferences are loaded from and saved to a
    configuration API.
-   Column visibility is cached in `sessionStorage` and reconciled with
    the server-side preference.
-   The Kendo Grid displays tabular data and supports Excel export.
-   Downloads are asynchronous: the UI sends a download request with the
    user's SignalR notification connection ID. The result is delivered
    through the notification channel rather than keeping the initiating
    request open until the download is ready.
-   The download button state and tooltip reflect whether wafers have
    been selected.

**Technical concepts demonstrated:** Angular components and services,
RxJS `BehaviorSubject`, observables, REST API integration, session
storage, Kendo Grid, and SignalR-based asynchronous workflows.

### 5.2 Lot Details and Lot Metadata

Implementation includes:

-   Date-range presets such as Last 8 Hours, Today, Yesterday, and the
    last 2, 3, 7, or 30 days.
-   Lot search by lot ID, including wildcard-style search.
-   Search-type ordering and automatic selection behavior.
-   Time-zone display and date-handling corrections.
-   UI fixes involving tooltips, scrolling, and lot selection.

### 5.3 Metrology Feed

The Metrology Feed supports browsing files from different metrology tool
types and associating them with process runs.

Enhancements include:

-   A file-modified-date column and filter.
-   Updated naming using **Measured Time**.
-   Automatic lot-ID selection.
-   Conditional enablement of image and combined options based on file
    type, including META and MTC.

### 5.4 Almanac Compare and Reporting

Almanac Compare provides multi-run comparison and metrology
visualization.

Implementation includes:

-   Plotly-based wafer-map and CD-SEM visualizations.
-   Wafer-map decomposition and statistics display.
-   Export rendering paths that generate charts for PowerPoint reports.
-   Excel export corrections so exported values match the values
    displayed in the UI.
-   PowerPoint export enhancements for a specific business-unit report.

### 5.5 Projects / My Demos

The Projects area supports project creation and project listing.

Contributor work included:

-   Project creation flow updates.
-   An input-trimming directive: `trim-spaces.directive.ts`.
-   Project and Meta Demo identification in the demos grid.
-   Role-based message display.
-   UI label changes based on user feedback.

### 5.6 Sensor Download

A 10 ms sampling-rate option was added to the sensor download service.

## 6. API and External Integrations

  -----------------------------------------------------------------------
  Integration                         Usage
  ----------------------------------- -----------------------------------
  REST APIs                           Data retrieval and updates for
                                      wafer history, admin/configuration,
                                      run feed, metrology feed,
                                      comparison, and export features

  SignalR                             Real-time notification channel;
                                      connection ID is passed to
                                      asynchronous download APIs

  OIDC identity provider              User authentication through
                                      `angular-auth-oidc-client`

  Module Federation                   Integration with the
                                      access-management remote
                                      application

  Usage analytics                     Environment-specific usage-tracking
                                      scripts
  -----------------------------------------------------------------------

Specific API endpoints, hostnames, and proprietary data are
intentionally excluded.

## 7. State Management and Data Flow

A representative pattern in the Wafer History feature is:

1.  A user selects a lot or wafer in the selection component.
2.  The component communicates the selection through
    `WaferHistoryService`.
3.  The service updates its `BehaviorSubject` state.
4.  The data component subscribes to the corresponding observable.
5.  The data component responds to the updated selection and loads or
    displays the relevant history.
6.  User grid preferences are loaded from the configuration API and
    cached in session storage.

This approach allows sibling components to share state without tightly
coupling one component to another.

## 8. Testing and Code Quality

-   Unit testing uses **Karma and Jasmine**.
-   Tests were added or updated for selected areas, including Wafer
    History, search app, header components, admin charts, TME reports,
    CD-SEM reports, and Plotly chart components.
-   SonarQube is integrated into the CI pipeline.
-   Work included unit-test additions, SonarQube issue remediation, and
    build-failure fixes.

The repository analysis found relatively few spec files compared with
the overall TypeScript codebase. A measured overall coverage percentage
was not available, and tests were not run as part of the source
analysis. Do not claim a specific coverage percentage without fresh test
results.

## 9. CI/CD and Deployment

The observed delivery flow uses Jenkins, Docker, JFrog, Helm, and
OpenShift.

``` text
Initialize
   |
   v
Test Case Generation
   |
   v
CI Checks and SonarQube Analysis
   |
   v
Build Docker Image
   |
   v
Push Image to JFrog Artifact Registry
   |
   v
Helm Release to OpenShift
   |
   v
Deploy and Post-deployment Checks
   |
   v
Git Tag
```

Additional details:

-   Jenkins uses an organizational shared pipeline library.
-   Standard and beta pipelines are maintained separately.
-   Helm charts are used for the main UI and beta UI.
-   Environment-specific variables are provided for development, QA, and
    production.
-   Angular builds use Ahead-of-Time compilation and
    environment-specific configurations.
-   Module Federation and usage-tracking scripts are included in the
    build process.

The contributor's documented involvement is in environment
configuration, build-failure fixes, and SonarQube fixes. Ownership of
the overall pipeline is not established by the available Git evidence.

## 10. Contributor's Role and Work

**Role:** Front-End Developer working on a large Angular enterprise
application as part of a multi-contributor team.

The work attributable to the contributor includes:

1.  **Wafer History:** Delivered UI functionality for wafer selection
    and history views, shared state, grid-column preferences, and
    asynchronous downloads.
2.  **Lot Details:** Enhanced lot search, date filtering, time-zone
    handling, tooltips, and selection behavior.
3.  **Metrology Feed:** Updated file metadata display and filtering, lot
    auto-selection, and file-type-dependent UI options.
4.  **Almanac Compare:** Worked on Plotly wafer-map visualization, map
    decomposition, statistics, and related fixes.
5.  **Exports:** Fixed Excel export discrepancies and contributed
    PowerPoint export enhancements.
6.  **Projects / My Demos:** Worked on project creation, project
    identification, input trimming, and UI label changes.
7.  **Quality:** Added selected Jasmine/Karma tests, resolved SonarQube
    findings, and fixed build issues.
8.  **Environment maintenance:** Updated environment-specific
    configuration and supported QA/UAT feedback and defect resolution.

### Contribution figures from the repository analysis

These are approximate Git-history figures, not performance metrics:

-   Approximately 888 commits across author variants and branches,
    including merge, stash, and pull-request commits.
-   Approximately 454 non-merge commits.
-   Active period recorded as August 2024 to October 2026.
-   Approximately 78 distinct work-item IDs in commit messages.
-   Approximately 39.8k lines added and 10.5k removed in non-merge
    commits.

Use these figures only if they have been independently checked and are
appropriate to disclose. Commit counts do not by themselves measure
individual productivity or business impact.

## 11. Technical Challenges and Approaches

  -----------------------------------------------------------------------
  Challenge                           Approach
  ----------------------------------- -----------------------------------
  Large wafer-history downloads could Use an asynchronous download
  make the user wait for a            request and deliver completion
  long-running request                through SignalR notifications

  Selection and data panels need to   Share state through a service using
  stay synchronized                   RxJS `BehaviorSubject` streams

  Users need different grid-column    Persist preferences through a
  configurations                      configuration API and cache them in
                                      session storage

  Lot searches involve different time Provide date-range presets and
  ranges and time zones               correct time-zone handling

  Exported Excel values did not match Align the export data source with
  the UI                              the values displayed in the
                                      application

  Complex comparison charts need to   Use a dedicated
  be included in PowerPoint           chart-rendering/export path for
                                      report generation

  Metrology file types support        Enable or disable relevant UI
  different options                   options based on file type

  The application has multiple        Maintain environment-specific
  deployment environments             Angular configuration and build
                                      replacements
  -----------------------------------------------------------------------

## 12. Key Skills and Concepts

-   Angular 15 modules, routing, and lazy loading.
-   TypeScript, HTML, CSS, and Bootstrap.
-   RxJS observables, `BehaviorSubject`, and reactive state sharing.
-   Angular services and `HttpClient` API integration.
-   Kendo UI Grid and Charts.
-   Plotly.js and Highcharts data visualization.
-   Excel and PowerPoint export workflows.
-   SignalR notifications and asynchronous download flows.
-   OIDC authentication integration.
-   Karma/Jasmine unit testing.
-   SonarQube code-quality remediation.
-   Jenkins, Docker, Helm, and OpenShift delivery workflow.
-   Multi-environment configuration and Bitbucket pull-request workflow.
-   Collaboration with QA/UAT and work in a large enterprise codebase.

## 13. Interview-Ready Project Explanation

### Short introduction

"I worked on Almanac UI, an enterprise engineering analytics application
built using Angular 15 and TypeScript. It is used by process and
metrology engineers to manage projects, track process runs, view wafer
and lot history, browse metrology data, compare runs, and export
reports.

My work was mainly on the front end. I contributed to the Wafer History
feature, lot-details search, Metrology Feed enhancements, Plotly-based
wafer-map visualizations, and Excel/PowerPoint export improvements. I
also worked on API integration, RxJS-based state sharing, unit tests,
SonarQube fixes, and QA/UAT defect resolution."

### Detailed explanation of Wafer History

"One of the important areas I worked on was Wafer History. It contains
selection and data components. We used a shared Angular service with
RxJS `BehaviorSubject` to maintain selected lot and wafer information
and keep both components synchronized. The feature retrieves wafer and
history information through REST APIs and displays it in a Kendo Grid.
We also supported user-specific column preferences by loading and saving
them through a configuration API, with session storage used as a cache.

For large downloads, the UI sends an asynchronous request along with the
SignalR connection ID. The completion notification is delivered through
SignalR, so the user does not need to wait for a long-running HTTP
request to finish."

### Explaining RxJS state sharing

"We used a service to share state between sibling components. The
service exposes `BehaviorSubject` instances as observables. When a user
changes a selection, the service updates the subject. Other components
subscribe to the observable and react to the latest value. This keeps
the components synchronized while avoiding direct dependencies between
them."

### Explaining SignalR

"SignalR is used for real-time notifications. In the download flow, the
front end sends a download request with the user's notification
connection ID. Instead of keeping the request open while the file is
being prepared, the application receives the completion notification
through the SignalR channel. This supports a more responsive user
experience for long-running downloads."

### Explaining Plotly

"In the Almanac Compare area, I worked on Plotly-based visualizations,
including wafer maps and CD-SEM reports. The work included map
decomposition, displaying statistics, and addressing visualization and
download-related issues. We also had an export path to render charts for
PowerPoint reporting."

## 14. Resume-Ready Project Description

**Almanac UI --- Enterprise Engineering Analytics Platform \| Angular
15**

-   Contributed to a large Angular 15 and TypeScript enterprise
    analytics application used for semiconductor process and metrology
    data.
-   Delivered front-end functionality for Wafer History, including wafer
    selection, history views, configurable grid-column preferences, and
    asynchronous downloads using RxJS and SignalR.
-   Enhanced lot-details and metrology-feed search and filtering,
    including date-range presets, lot search behavior, metadata display,
    and time-zone fixes.
-   Worked on Plotly-based wafer-map visualization and map decomposition
    in the run-comparison module.
-   Fixed Excel export inconsistencies and contributed to PowerPoint
    reporting enhancements.
-   Added selected Jasmine/Karma unit tests and resolved SonarQube
    findings and build issues.
-   Supported environment-specific Angular configuration and QA/UAT
    defect resolution.

**Technologies:** Angular 15, TypeScript, RxJS, Kendo UI, Plotly.js,
Highcharts, ExcelJS, PptxGenJS, SignalR, OIDC, Karma, Jasmine, Jenkins,
Docker, Helm, OpenShift, SonarQube.

## 15. Accuracy and Confidentiality Notes

-   This document is based on repository analysis and the contributor
    information supplied with it.
-   Application-wide features should not automatically be described as
    individually delivered by the contributor.
-   The inferred business purpose is not a verified requirements
    statement.
-   Production release status for every listed change was not
    established.
-   Overall automated test coverage was not measured.
-   Pair-programming, design ownership, code reviews, and mentoring are
    not established by Git history alone.
-   Confirm employer and product naming permissions before using this
    document in a public portfolio or external application.
-   Keep internal API endpoints, hostnames, proprietary datasets, and
    internal work-item identifiers out of public copies.

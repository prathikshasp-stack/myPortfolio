# MyKB --- AI-Assisted Knowledge Management Portal

## 1. Project overview

MyKB is an internal enterprise single-page application used by
field/service and business-unit (BU) staff at a large manufacturing
company to search, view, and manage support escalations and Knowledge
Articles (KAs), along with related internal tools.

### Main product areas

-   Escalation search/board, escalation details, and ranking.
-   Knowledge Article search, PDF viewing, and like/unlike
    functionality.
-   Role-based home pages for BU and PSE users.
-   Access-request submission and approval workflows.
-   Links to internal tools such as SAP CRM, Process BKM, MyARK, MyDemo,
    and MyHourSPRM.
-   AI-assisted Knowledge Article generation through the **Upload KB**
    feature.

### Business purpose of my contribution

The Upload KB workflow helps shorten the path from a support escalation
or uploaded reference file to a reviewed knowledge article. Users can
trigger the AIKB backend to draft an article, review and edit the
generated content in the browser, and submit it into the ARK/ARC
approval workflow. Notifications help users return to long-running
generation tasks when they are complete.

> Business impact such as time saved, adoption, and user counts is not
> recorded in the repository, so no such metrics are claimed here.

## 2. Technology stack

  -----------------------------------------------------------------------
  Layer                               Technologies
  ----------------------------------- -----------------------------------
  Language                            TypeScript 4.9; some legacy
                                      JavaScript/JSX

  Frontend                            React 18.3, React Router 6

  UI and styling                      React-Bootstrap 2, Bootstrap 5,
                                      styled-components 5, CSS Modules

  Build tooling                       Create React App 5, CRACO

  Search                              `@appbaseio/reactivesearch` /
                                      ReactiveBase over an
                                      Elasticsearch-style search service

  Authentication                      OIDC using `oidc-client`,
                                      authorization-code flow,
                                      Bearer-token fetch wrappers,
                                      `jwt-decode`

  Document handling                   `@docx-editor.dev/core`,
                                      `@docx-editor.dev/react`,
                                      `docx-preview`, JSZip, `react-pdf`,
                                      `pdf-viewer-reactjs`

  HTTP/API                            Authenticated fetch wrappers; Axios
                                      is also a dependency

  Browser APIs                        Service Worker, Push API,
                                      Notifications API, Web Crypto
                                      (SHA-256), DOMParser,
                                      sessionStorage

  Testing                             Jest, React Testing Library

  Code quality                        ESLint, Prettier, Husky pre-commit
                                      lint hook

  Packaging                           Docker, nginx:alpine

  CI/CD                               Jenkins, internal Docker
                                      registry/JFrog-style registry,
                                      OpenShift deployment

  Source control                      Self-hosted Bitbucket
  -----------------------------------------------------------------------

CRACO is used to extend the webpack configuration, including
top-level-await support required by the DOCX editor library.

## 3. Application architecture

The application is a React single-page application served as static
content from an nginx container.

``` text
Browser
  |
  +-- React SPA
       |
       +-- index.tsx -> App
       |      |
       |      +-- OIDC authentication / callback / token check
       |      +-- Layout: header + sidebar + Router
       |             |
       |             +-- ReactiveBase
       |             |     +-- Search service URL
       |             |     +-- Bearer token header
       |             |
       |             +-- Application routes
       |                   /, /escalation, /ranking,
       |                   /escalationBoard, /admin,
       |                   /accessrequest, /dashboard,
       |                   /uploadKb, /sapcrm, /processBkm,
       |                   /MyHourSPRM, /MyARK, /MyDemo,
       |                   /escalation/ka, ...
       |
       +-- src/apis/index.ts
       |      +-- Central API facade
       |
       +-- src/auth/
       |      +-- OIDC UserManager
       |      +-- Authenticated fetch helpers
       |
       +-- src/webpush/
       |      +-- Push client and bootstrap component
       |      +-- public/web-push-sw.js
       |
       +-- src/store/
       |      +-- React context global state
       |
       +-- src/components/bug-widget/
              +-- External bug-report micro-frontend adapter
```

### Architectural characteristics

-   Environment-specific configuration is maintained in
    `.env.development`, `.env.qa`, and `.env.production`, and read
    through `src/app_config.tsx`.
-   API calls are centralized in `src/apis/index.ts`; components use
    authenticated fetch wrappers rather than constructing API URLs
    directly.
-   The SPA is hosted by nginx with a fallback to `index.html` for
    client-side routing.
-   Upload KB uses a snapshot store (`uploadKbSnapshotStore.ts`) to
    preserve in-progress work when users navigate away.
-   The heavy DOCX editor is lazy-loaded to keep it out of the initial
    application bundle.
-   Backend hosts and paths are configured through environment
    variables.

## 4. Major features

### Platform features

These are team-built platform capabilities and are not presented as
features personally authored by me: - OIDC login and role-based
navigation/home pages for BU and PSE users. - Access-request submission
and approval. - Escalation search board, filters, date range, ranking,
and escalation details. - Knowledge Article search, PDF viewer, and
like-status functionality. - Adobe Analytics integration.

### AI-assisted KB Article generation --- Upload KB

This was my main area of contribution.

**User workflow** 1. Select the originator/workflow type and business
unit. 2. Provide an escalation number and/or upload a reference file. 3.
Trigger AI article generation. 4. Track the asynchronous generation
status and progress. 5. Review the generated article fields and
extracted images. 6. Generate and preview the Word document. 7. Edit the
document inline or resume editing in Word. 8. Submit the content into
the ARC/ARK approval workflow.

**Key capabilities** - Supports escalation-number input and
reference-file upload. - Calls the AIKB generation API and handles its
asynchronous job response (`202`, `sessionId`/`jobId`). - Polls for
results and displays progress/status information. - Handles the
`awaiting_user` state, where the user must decide whether generation
should continue. - Handles the "article already exists" outcome and
provides a link to the existing article. - Displays editable fields
based on the article taxonomy and allows users to select extracted
images. - Generates a DOCX document through the document API. - Provides
an in-app DOCX preview and inline editing. - Synchronizes edits made in
the DOCX editor back into the form. - Supports a "Resume editing in
Word" action. - Submits the article to ARC/ARK and displays
approver/reviewer information. - Handles escalation-number validation
and duplicate-article messages. - Preserves draft session state and
supports notification-link landing using a `sessionId`.

### Web Push notifications

Web Push was implemented on the documented branch: - Registers and
communicates with a service worker. - Uses a VAPID public key to create
a push subscription. - Sends the subscription to the backend. - Supports
notification actions and a "View Details" navigation path. - Routes an
already-open tab client-side where possible, with a full-navigation
fallback. - Sanitizes notification URLs to allow only same-origin app
paths.

**Branch/release caveat:** Web Push is present on the documented branch.
A separate sibling branch contains a change removing it in favour of
email notifications. Whether Web Push is live in a deployed environment
is not confirmed by the repository.

### Email notifications

An email-notification interface was developed with: - Notification
history in a header menu. - An on/off preference toggle. - A
per-notification resend action. - Supporting API integration and tests.

**Branch caveat:** The UI/API work was merged to `release/dev-aro`
through PR #250, but the pieces were subsequently reverted on the
current feature branch. Do not describe the email UI as present on this
branch or claim a production release without confirming the deployed
version.

### Embedded bug-report widget

-   Integrates an externally hosted bug-report micro-frontend.
-   Initializes the widget with a Jira project key.
-   Exposes open/destroy behavior and an active-state subscription.
-   Controlled by the `REACT_APP_ENABLE_BUG_WIDGET` feature flag.
-   A commit indicates it was removed or disabled for production;
    production status should be confirmed.

## 5. Important technical implementations

### 5.1 Asynchronous AI job polling and race protection

The AIKB generation process is asynchronous. The frontend starts a job
and polls for the generated result.

To prevent stale responses from updating the UI: - A session ID is
stored and checked before and after asynchronous waits. - Results from
an earlier or cleared session are ignored. - Polling is cleaned up on
unmount, Clear, or a new Generate action. - The number of polling
attempts is capped, with an approximately five-minute attempt limit.

### 5.2 Resumable generation states

The `awaiting_user` and "article already exists" outcomes are handled as
user-decision states rather than ordinary failures. When appropriate,
the frontend can call the continue-generation endpoint using the held
session.

### 5.3 DOCX-to-form synchronization

The DOCX synchronization layer (`docxSync.ts` and `useDocxSync.ts`)
keeps the inline Word editor and the form data aligned.

The implementation: - Uses JSZip to unzip the DOCX file. - Parses
`document.xml` using DOMParser. - Maps document label paragraphs to form
fields. - Compares successive snapshots and applies only detected
differences. - Uses SHA-256 hashes for media comparison. - Debounces
synchronization by approximately 600 ms. - Pairs images by position
because the browser cannot fetch cross-origin image bytes in this
implementation.

The snapshot-diff approach helps avoid overwriting form data when the
document layout is interpreted imperfectly.

### 5.4 Notification deep-link landing

A notification link carries a `sessionId`. The application: - Looks up
the notification by session ID. - Restores the article JSON, handling
supported response wrappers. - Loads the article into the page. -
Requests document generation automatically.

### 5.5 Web Push client and service-worker navigation

The push client: - Decodes the VAPID key from base64url. - Creates and
submits a push subscription, including `expirationTime: null`
handling. - Tracks supported, configured, and blocked states. - Uses
`toAppPath()` to reject cross-origin URLs.

The service worker sends a navigation message to the open tab using a
`MessageChannel` acknowledgement. If the acknowledgement does not arrive
within approximately 400 ms, it falls back to full navigation.

### 5.6 API error handling

Authenticated fetch helpers reject with the raw `Response` in relevant
cases. Callers parse the response body to surface backend details, such
as an HTTP status and error message, to the user.

### 5.7 Lazy loading

The DOCX editor is lazy-loaded because it is a large dependency. CRACO
extends webpack configuration to support the library's top-level-await
requirement.

## 6. API integrations

Hosts and endpoint paths are intentionally omitted.

  -----------------------------------------------------------------------
  API group               Operations              Authentication
  ----------------------- ----------------------- -----------------------
  Users/access            List pending and        Bearer token
                          approved requests;      
                          update requests using   
                          PATCH                   

  Knowledge Article       Get PDF; get/set like   Bearer token
  service                 status                  

  Email service           Send access-request     Bearer token
                          email                   

  AIKB generation         Generate KB content     Bearer token
                          using multipart POST;   
                          poll results; continue  
                          generation              

  AIKB documents          Submit KB content;      Bearer token
                          preview document;       
                          download DOCX blob;     
                          submit to ARC           

  AIKB notifications      Notify article; get     Bearer token
                          notification by         
                          session; save/remove    
                          push subscription       

  AIKB email              List notifications;     Bearer token
  notifications           lookup by session;      
                          resend; get/set         
                          preference              
                          (branch-dependent)      

  Search                  Elasticsearch-style     Bearer token header
                          queries through         
                          ReactiveSearch          
  -----------------------------------------------------------------------

The AIKB backend contract was documented in `AIKB_INTEGRATION.md`, an
integration design document based on the API specification. Backend
implementation details are not available in this frontend repository.

## 7. Technical challenges and solutions

  -----------------------------------------------------------------------
  Challenge                           Solution
  ----------------------------------- -----------------------------------
  The backend generation contract was Documented the integration gap and
  asynchronous, while the initial UI  implemented polling, progress
  expected a synchronous response     updates, stale-state guards, and
                                      cleanup

  A slow poll from an earlier job     Added session-ID checks before and
  could overwrite a newer UI state    after asynchronous operations

  Users needed to pause and resume    Modelled `awaiting_user` and
  generation based on backend         existing-article outcomes as
  outcomes                            user-decision states

  Inline Word edits were not          Implemented DOCX snapshot parsing
  reflected in the form               and difference-based
                                      synchronization with unit tests

  A PDF-based editing approach did    Reverted the PDF editing approach
  not fit the workflow                and restored DOCX

  A notification needed to reopen the Added notification lookup by
  generated article in the SPA        session ID, deep-link handling, and
                                      document generation on landing

  Re-running generation could leave   Added reset logic for Clear, new
  old content or flags visible        Generate, and originator changes,
                                      with tests

  Submit controls could sit below the Adjusted the layout so key actions
  visible panel at some viewport      remain within the calculated-height
  sizes                               panel

  React 18 type changes caused a      Fixed the DateRangePicker children
  dependency typing issue             typing

  DOCX editor size affected the       Lazy-loaded the editor and
  initial bundle                      configured webpack through CRACO
  -----------------------------------------------------------------------

## 8. Git contributions and work history

The repository analysis attributes commits to two author-name variants
(`Prathiksha S P` and `Prathiksha SP --CNTR`), assumed to represent the
same contributor. Confirm this alias mapping before publishing the
statistics externally.

  Metric                                                                Repository-derived value
  --------------------------------------------------------- ------------------------------------
  Commits across all branches, including merge/PR commits                                    139
  Non-merge commits                                                                           96
  Active period                                                  1 July 2026 -- 18 December 2026
  Approximate line churn in non-merge commits                                   +21,800 / −5,100
  Most-touched file                                                  `uploadKb.tsx` (52 commits)
  Tests file                                                    `uploadKb.test.tsx` (25 commits)
  Styling file                                                `uploadKb.module.css` (20 commits)
  API facade                                                        `apis/index.ts` (10 commits)
  Approximate merged pull requests visible in history                                        20+

Line churn includes lockfile/environment changes and work that was later
reverted. Do not convert these figures into a percentage of total
project ownership.

### Work-item themes

-   `DIAUI-3145`: KB generation, ARC submission, Web Push, and
    bug-widget work.
-   `DIAUI-3819`: PDF-edit issue, Proceed ARK button, CSS, and tests.
-   `MYKBAI2-23`: DOCX restoration, inline editing, and resume-editing
    flow.
-   `MYKBAI2-26`: Email notification work and Web Push
    removal/reversion.

### Work chronology

-   **July 2026:** Upload KB layout, BU dropdown, search, file upload,
    generation API integration, and submit payload.
-   **August 2026:** Proceed ARK workflow and AIKB integration
    documentation.
-   **September 2026:** Web Push service worker and
    subscription/notification APIs; ARC submission; validation and
    duplicate-article handling.
-   **October 2026:** Notification deep-link landing, submit behavior,
    approver/reviewer display, and bug-report widget integration.
-   **November 2026:** PDF-edit iteration and related tests.
-   **December 2026:** DOCX restoration, inline editor synchronization,
    resume-editing flow, email notification work/reverts, and
    article-ready-link tests.

The repository history does not attribute the initial application
scaffold, authentication, search pages, CI/CD pipeline files, or
access-request workflow to this contributor.

## 9. CI/CD and deployment

The repository contains a Jenkins scripted pipeline with Preparation,
Build, and Deploy stages.

### Pipeline flow

1.  Select an environment based on the branch.
2.  Run `npm ci`.
3.  Run `npm run build`.
4.  Build a Docker image.
5.  Tag the image using the branch and timestamp.
6.  Push the image to the internal artifact registry.
7.  Update the deployment image tag in a separate Kubernetes
    configuration repository.
8.  Deploy to OpenShift.
9.  Perform node-online health checks with retries and send
    build/deployment email notifications.

### Branch-to-environment mapping

-   `dev` → development
-   `qa` → QA
-   `pilot` → UAT
-   `master` → production
-   Other branches are rejected by the pipeline mapping.

The runtime image uses nginx:alpine to serve the static build and
includes an SPA fallback. Runtime directories are configured to support
an OpenShift-style arbitrary UID.

**My role:** I worked within the feature-branch and pull-request
delivery process. The repository history does not show my commits
authoring the pipeline files, so I do not claim ownership of CI/CD
implementation.

The Jenkins pipeline does not show an automated test stage. Husky runs
the local pre-commit lint-fix hook.

## 10. Testing

Testing uses Jest and React Testing Library.

The repository analysis identifies tests across: - Upload KB component
behavior and workflows. - DOCX synchronization. - Web Push service
worker behavior. - Web Push bootstrap component. - Push client and
subscription handling. - Notification API calls. - Upload KB reset and
error handling.

The listed files contain hundreds of test declarations. However, project
notes recorded that approximately 50 tests in `uploadKb.test.tsx` were
stale or failing as of 11 December 2026. The suite was not re-run while
preparing the source analysis, so current pass/fail status is not
confirmed.

No verified code-coverage percentage is available.

## 11. Skills demonstrated

-   **React and TypeScript:** React hooks, stateful UI workflows, React
    Router, lazy loading, and CSS Modules.
-   **Asynchronous frontend design:** polling, cancellation and race
    protection, resumable states, and error handling.
-   **Browser APIs:** Service Workers, Push API, Notifications API,
    VAPID, Web Crypto, DOM/XML parsing, and MessageChannel.
-   **Document processing:** DOCX parsing, snapshot comparison, inline
    editor integration, and PDF/DOCX viewing.
-   **API integration:** Bearer-token authentication, multipart
    requests, blob downloads, JSON APIs, and contract-driven
    integration.
-   **Testing:** Jest and React Testing Library, including
    service-worker, hook, timer, fetch, and browser API mocks.
-   **Code quality:** ESLint, Prettier, Husky, and pull-request
    workflows.
-   **Technical documentation:** translating an API specification into
    an integration design and implementation plan.
-   **Engineering judgment:** reverting approaches that did not fit the
    product workflow and isolating layout-dependent logic.

## 12. Resume bullet points

Use only claims that you can explain and verify in an interview.

-   Built an AI-assisted Knowledge Article generation workflow using
    **React 18 and TypeScript**, enabling users to submit escalation
    details or reference files, track asynchronous AI generation, review
    and edit generated content, and submit articles into an approval
    workflow.
-   Implemented race-safe polling for long-running AI jobs using session
    guards, bounded retries, cleanup, and resumable user-decision
    states.
-   Developed synchronization between an inline DOCX editor and React
    form state using JSZip, DOMParser, snapshot comparison, and SHA-256
    media hashing.
-   Implemented client-side Web Push functionality using VAPID
    subscriptions, a service worker, notification actions, and
    same-origin deep-link validation on the documented branch.
-   Developed an email-notification history, preference, and resend
    interface with API integration and tests; this work was merged to an
    integration branch and later reverted on the current feature branch.
-   Integrated an externally hosted bug-report micro-frontend behind a
    feature flag.
-   Added and maintained Jest/React Testing Library tests across Upload
    KB, DOCX synchronization, notification, and Web Push modules;
    current suite pass status should be verified before quoting a test
    count.
-   Contributed to a multi-developer Bitbucket workflow using feature
    branches and pull requests, within a Jenkins, Docker, and OpenShift
    delivery process.

## 13. Interview-ready project explanation

"MyKB is an internal enterprise knowledge-management portal built using
React and TypeScript. It is used by support and business-unit teams to
search escalations and Knowledge Articles.

My main contribution was the Upload KB feature, which helps users
generate a Knowledge Article using an AI backend. A user can provide an
escalation number or upload a reference file. The frontend calls the
AIKB service, receives a job/session ID, and polls for the generated
result because the process is asynchronous.

I implemented safeguards so that responses from an older generation job
do not overwrite the latest UI state. I also handled cases where the
backend needs user input to continue or where an article already exists.

After generation, users can review the extracted content, edit the
fields, generate a Word document, and edit it inside the application.
One important technical part was synchronizing changes from the DOCX
editor back into the React form. I used JSZip and DOMParser to inspect
the document and a snapshot-diff approach to apply only the changes.

I also worked on notification functionality, including Web Push and
notification deep links, so users can return to a completed article. The
application uses OIDC authentication, centralized authenticated API
wrappers, Jest and React Testing Library, and a
Jenkins-to-Docker-to-OpenShift delivery pipeline."

## 14. Portfolio-ready project description

### MyKB --- AI-Assisted Knowledge Management Portal

**Technologies:** React 18, TypeScript, React Router, React-Bootstrap,
OIDC, Service Workers, Push API, JSZip, DOCX tooling, Jest, React
Testing Library, Docker, Jenkins, OpenShift.

MyKB is an internal enterprise web application for searching support
escalations and Knowledge Articles. My primary contribution was the
Upload KB experience, where users provide an escalation number or
reference file and the application coordinates with an asynchronous AI
service to generate a draft Knowledge Article. Users can review the
generated content, edit fields, preview and edit the Word document in
the browser, and submit the article into an approval workflow.

Key engineering work included race-safe polling for long-running jobs,
resumable generation states, browser-side DOCX parsing and form
synchronization, Web Push and notification deep-link functionality on
the documented branch, and automated tests for major workflows.

## 15. Items to verify before external use

1.  Confirm company policy before naming the employer or internal
    product publicly. Use generic wording if required.
2.  Confirm which notification implementation (Web Push or email) is
    present in the deployed environment.
3.  Re-run the relevant test suites before quoting current pass/fail or
    coverage figures.
4.  Confirm the Git author-name aliases before publishing contribution
    statistics.
5.  Avoid claiming user counts, time savings, adoption, production
    performance, or project-wide ownership; these are not established by
    the repository evidence.
6.  Confirm whether the bug-report widget is enabled in production.

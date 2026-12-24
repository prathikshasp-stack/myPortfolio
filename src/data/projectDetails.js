/**
 * Detailed, confidentiality-safe project documentation used by the reusable
 * dynamic ProjectDetailPage (/projects/:slug).
 *
 * All content clearly distinguishes application-wide/team-built capabilities
 * from personal contributions. Internal endpoints, hostnames, ticket IDs,
 * proprietary identifiers, and credentials are intentionally omitted.
 */
export const projectDetails = {
  almanac: {
    overview: [
      'Almanac UI is the primary web front end of an enterprise semiconductor engineering data-analytics platform. It serves as a unified workspace where process and metrology engineers manage projects (demos), inspect run feeds, review lot and wafer metadata, browse metrology files, and compare process runs with interactive visualizations.',
      'Because this is a large, multi-team Angular 15 application, the page below separates platform-wide capabilities from the specific front-end work I contributed.',
    ],
    businessPurpose:
      'Based on the platform structure and workflows, Almanac UI is designed to streamline how process and metrology engineers locate, correlate, compare, and report process-run and metrology data—reducing friction between browsing raw tool outputs and exporting engineering reports.',
    businessPurposeNote:
      'This summary reflects the application structure and engineering workflows rather than internal product-requirements statements.',
    techStack: [
      {
        group: 'Core Framework',
        items: ['Angular 15.2', 'TypeScript 4.9', 'RxJS 6.6'],
      },
      {
        group: 'UI & Styling',
        items: ['Kendo UI for Angular', 'Bootstrap 4', 'ng-bootstrap', 'Angular CDK'],
      },
      {
        group: 'Visualization & Exports',
        items: ['Plotly.js', 'Highcharts', 'ApexCharts', 'ExcelJS', 'PptxGenJS'],
      },
      {
        group: 'Auth & Real-Time',
        items: ['OIDC Authentication', 'Idle Timeout Handling', 'SignalR Notifications'],
      },
      {
        group: 'Architecture & Delivery',
        items: ['Webpack Module Federation', 'Karma & Jasmine', 'SonarQube', 'Jenkins', 'Docker', 'Helm', 'OpenShift'],
      },
    ],
    architectureSummary:
      'A modular Angular 15 single-page application using lazy-loaded feature modules, a service-based REST API layer, RxJS BehaviorSubject streams for sibling-component state sharing, SignalR for real-time notifications, and Webpack Module Federation to integrate a remote access-management app.',
    architectureLayers: [
      {
        label: 'Application Shell',
        items: ['OIDC Auth & Idle Timeout', 'Header / Footer', 'Alerts & SignalR Hub'],
      },
      {
        label: 'Lazy-Loaded Feature Modules',
        items: ['Projects / My Demos', 'Run Feed & Wafer History', 'Metrology Feed', 'Almanac Compare & Admin'],
      },
      {
        label: 'Shared & Remote Layer',
        items: ['Shared UI, Pipes & Services', 'RxJS BehaviorSubject State', 'Module Federation Remote'],
      },
      {
        label: 'Integration Layer',
        items: ['REST APIs (HttpClient)', 'Real-Time Notification Channel', 'Multi-Environment Config'],
      },
    ],
    architecturePatterns: [
      {
        title: 'Lazy-Loaded Routing',
        description:
          'Feature modules load on demand through the central Angular router to keep initial bundles manageable.',
      },
      {
        title: 'Reactive Service State',
        description:
          'Feature services wrap REST calls and expose BehaviorSubject-backed observables so sibling components stay synchronized without tight coupling.',
      },
      {
        title: 'Environment Configurations',
        description:
          'Development, QA, UAT, production, and beta variants are managed through Angular environment build replacements.',
      },
    ],
    platformFeatures: [
      {
        title: 'Projects / My Demos',
        description: 'Create and manage engineering projects/demos, classify entries, and browse associated runs.',
      },
      {
        title: 'Run Feed & Logbook',
        description: 'Browse, add, and restore process runs with configuration-controlled logbook views.',
      },
      {
        title: 'Lot Details & Metadata',
        description: 'Search lots with date-range presets and inspect lot-level metadata.',
      },
      {
        title: 'Wafer History',
        description: 'Select lots and wafers, configure grid columns, and trigger asynchronous downloads.',
      },
      {
        title: 'Metrology Feed',
        description: 'Browse metrology files across tool types, filter by metadata, and associate files with runs.',
      },
      {
        title: 'Almanac Compare & Exports',
        description: 'Compare process runs, visualize wafer maps and metrology charts, and export Excel/PowerPoint reports.',
      },
      {
        title: 'Admin & Access Management',
        description: 'Business-unit dashboards, report configuration, and access-management remote micro-frontend.',
      },
    ],
    contributions: [
      {
        area: 'Wafer History',
        detail:
          'Delivered UI functionality for wafer selection and history views, BehaviorSubject-based shared state, server-persisted grid-column preferences cached in session storage, and asynchronous SignalR-based download triggers.',
      },
      {
        area: 'Lot Details & Metadata',
        detail:
          'Enhanced lot search (including wildcard search), date-range presets, time-zone display handling, tooltips, scrolling behavior, and selection fixes.',
      },
      {
        area: 'Metrology Feed',
        detail:
          'Updated file metadata display and filtering, added a modified-date column/filter, standardized timing labels, enabled automatic lot selection, and adjusted options conditionally by file type.',
      },
      {
        area: 'Almanac Compare & Exports',
        detail:
          'Worked on Plotly wafer-map visualization, map decomposition, statistics display, Excel export alignment with displayed values, and PowerPoint report export enhancements.',
      },
      {
        area: 'Projects / My Demos',
        detail:
          'Updated project creation flows, added an input-trimming directive, refined grid identification/labels, and supported role-based messaging.',
      },
      {
        area: 'Quality & Environment Support',
        detail:
          'Added targeted Karma/Jasmine unit tests, remediated SonarQube findings, fixed build issues, maintained environment-specific configs, and resolved QA/UAT defects.',
      },
    ],
    contributionBoundary:
      'Almanac UI is a large multi-team platform. The CI/CD pipeline, overall platform architecture, authentication infrastructure, and unrelated feature modules were not individually owned or built by me; my work focused on front-end features, enhancements, exports, testing, and defect resolution.',
    challenges: [
      {
        challenge: 'Long-running wafer-history downloads blocking users',
        solution:
          'Used an asynchronous request pattern passing the SignalR connection ID so completion notifications arrive through the real-time channel without keeping HTTP requests open.',
      },
      {
        challenge: 'Keeping selection and data panels synchronized',
        solution:
          'Shared selected lot and wafer state through an Angular service backed by RxJS BehaviorSubject observables, avoiding direct coupling between sibling components.',
      },
      {
        challenge: 'User-specific grid preferences across sessions',
        solution:
          'Loaded and persisted column preferences via the configuration API and reconciled them with sessionStorage caching.',
      },
      {
        challenge: 'Excel export values diverging from on-screen values',
        solution:
          'Aligned the Excel export data source with the formatted values rendered in the UI.',
      },
      {
        challenge: 'Time-zone accuracy across lot search ranges',
        solution:
          'Implemented preset date ranges and corrected time-zone handling and display formatting.',
      },
      {
        challenge: 'Including interactive comparison charts in PowerPoint',
        solution:
          'Worked with a dedicated chart-rendering export path to embed visualization outputs cleanly inside generated slide decks.',
      },
    ],
    learnings: [
      'Structuring shared reactive state cleanly with RxJS BehaviorSubject streams inside feature-scoped Angular services.',
      'Designing asynchronous user workflows that pair REST requests with real-time SignalR completion notifications.',
      'Working safely inside a large, multi-contributor Angular 15 codebase with strict SonarQube checks and multi-environment builds.',
      'Handling subtle frontend data issues such as time-zone conversions, export parity, and file-type-dependent UI states.',
    ],
  },

  tdw: {
    overview: [
      'TDW UI Next Gen is a React and TypeScript single-page application modernizing an existing Angular 7 enterprise application used for semiconductor-manufacturing test and metrology data.',
      'Within the reviewed repository, the primary implemented and routed experience is Recipe Search—enabling engineers to search recipes across business units, chamber types, tools, date ranges, and recipe parameters, then inspect, filter, and export results.',
    ],
    businessPurpose:
      'Provide engineering teams with a responsive, SSO-secured web interface to discover process recipes across large datasets and download recipe XML or tabular exports, with UI access restricted to authorized directory groups.',
    businessPurposeNote:
      'Multi-environment deployment configuration exists for dev, QA, UAT, and production; live usage metrics and production traffic figures are not claimed.',
    techStack: [
      {
        group: 'Core Frontend',
        items: ['React 18', 'TypeScript', 'Vite', 'React Router v7', 'React Context'],
      },
      {
        group: 'UI Components',
        items: ['Progress KendoReact Grid', 'Forms & Dropdowns', 'DateInputs & Dialogs', 'Responsive CSS'],
      },
      {
        group: 'API & Auth',
        items: ['Axios Instances & Interceptors', 'Ping Identity OIDC', 'Authorization Code + PKCE'],
      },
      {
        group: 'Testing & Quality',
        items: ['Jest', 'React Testing Library', 'ESLint', 'Stylelint', 'Prettier'],
      },
      {
        group: 'Delivery',
        items: ['Jenkins Pipeline', 'Docker', 'Helm', 'OpenShift', 'SonarQube'],
      },
    ],
    architectureSummary:
      'A Vite-built React 18 SPA that bootstraps OIDC discovery and JWKS configuration before initial render, isolates backend services into dedicated Axios instances with shared interceptors, protects routes via JWT group checks, and renders the Recipe Search workspace with KendoReact virtual scrolling.',
    architectureLayers: [
      {
        label: 'Bootstrap & Auth Gate',
        items: ['OIDC Discovery / JWKS Init', 'AuthProvider & PKCE Flow', 'Namespaced Token Storage'],
      },
      {
        label: 'Routing & Protection',
        items: ['Public: Login / Callback / Denied', 'Protected: Recipe Search & Help', 'Group-Based Route Guard'],
      },
      {
        label: 'Feature & Hooks Layer',
        items: ['Cascading Search Filters', 'KendoReact Virtual Grid', 'Recipe Data & Search Hooks'],
      },
      {
        label: 'API Client Layer',
        items: ['Per-Service Axios Clients', 'Bearer-Token Interceptors', 'Slow-Request Notifications'],
      },
    ],
    architecturePatterns: [
      {
        title: 'Pre-Render OIDC Initialization',
        description:
          'OIDC configuration initializes with retry handling before the React tree mounts so protected routes have ready auth state.',
      },
      {
        title: 'Namespaced Token Storage',
        description:
          'A prefixed storage wrapper namespaces local-storage keys to reduce session collisions across apps sharing a domain.',
      },
      {
        title: 'Build-Time Config Validation',
        description:
          'Vite build checks validate required environment configuration per mode (dev, QA, production) to prevent misconfigured bundles.',
      },
    ],
    platformFeatures: [
      {
        title: 'Ping Identity SSO (OIDC + PKCE)',
        description: 'Implemented login, callback, silent token renewal, stale-state recovery, and group-based UI access control.',
      },
      {
        title: 'Cascading Searchable Filters',
        description: 'Dependent BU → chamber type → tool → recipe filters with async wildcard search, virtual scrolling, and a 5-minute client cache.',
      },
      {
        title: 'KendoReact Results Grid',
        description: 'Server-driven pagination (up to 1,000 rows/page), virtual scrolling, custom column filters, sorting, and row selection.',
      },
      {
        title: 'XML & Tabular Exports',
        description: 'Single- and multi-select recipe XML downloads alongside CSV/table export workflows.',
      },
      {
        title: 'Global Slow-Request Alerts',
        description: 'Shared Axios interceptor alerts users when requests run long without blocking or cancelling downloads.',
      },
      {
        title: 'Additional Modules (Scope Note)',
        description: 'Some metrology components/services exist in the repo without routes, and other legacy screens remain outside the current implementation.',
      },
    ],
    contributions: [
      {
        area: 'Recipe Search Module',
        detail:
          'Built the responsive Recipe Search UI using React, TypeScript, and KendoReact, including cascading searchable dropdowns, parameter filters, and date-range search.',
      },
      {
        area: 'Authentication & Authorization',
        detail:
          'Integrated Ping Identity SSO using OIDC Authorization Code flow with PKCE, silent renewal, callback handling, namespaced token storage, and JWT group-based route/BU access filtering.',
      },
      {
        area: 'API Layer & Exports',
        detail:
          'Implemented per-service Axios instances with Bearer-token interceptors, global slow-request notifications, recipe XML downloads, and tabular export integrations.',
      },
      {
        area: 'Grid & Responsive UI',
        detail:
          'Implemented server-driven pagination with KendoReact virtual scrolling, custom checkbox/date-range column filters, splitter layout refinements, and responsive viewport sizing.',
      },
      {
        area: 'Testing & Delivery Support',
        detail:
          'Contributed Jest and React Testing Library unit tests across components, hooks, auth, and API layers, and supported multi-environment build and QA fixes.',
      },
    ],
    contributionBoundary:
      'While I was the primary contributor to the Recipe Search UI, auth integration, API layer, and tests, the shared Jenkins/Helm/OpenShift delivery platform was maintained organizationally and is not claimed as solely built by me. Client-side JWT group decoding serves as UI access control only—backend authorization remains authoritative.',
    challenges: [
      {
        challenge: 'Cross-environment OIDC mismatches and stale login state',
        solution:
          'Configured environment-specific OIDC settings, namespaced token storage keys, and added stale-state recovery during login/callback flows.',
      },
      {
        challenge: 'Restricting protected views to authorized groups',
        solution:
          'Added JWT group-claim evaluation to filter available business units, guard protected routes, and route unauthorized users to an Access Denied view.',
      },
      {
        challenge: 'Large option sets and wide recipe result tables',
        solution:
          'Paired async wildcard search, virtual scrolling, and client caching in dropdowns with backend-paginated virtual scrolling in the KendoReact grid.',
      },
      {
        challenge: 'Making dense enterprise tables usable on smaller viewports',
        solution:
          'Applied responsive viewport sizing, text ellipsis, splitter adjustments, and mobile navigation patterns.',
      },
      {
        challenge: 'Preventing misconfigured multi-environment bundles',
        solution:
          'Added build-time environment variable validation and post-build verification checks across dev, QA, and production modes.',
      },
    ],
    learnings: [
      'Implementing OIDC Authorization Code + PKCE cleanly in a Vite React SPA, including silent renewal and safe storage namespacing.',
      'Balancing client-side responsiveness with backend-driven pagination and caching for large tabular datasets.',
      'Incrementally modernizing legacy Angular workflows into modular React + TypeScript experiences.',
      'Separating frontend UI gating cleanly from backend authorization responsibilities.',
    ],
  },

  mykb: {
    overview: [
      'MyKB is an internal enterprise Knowledge Management single-page application used by field/service and business-unit teams to search, review, and manage support escalations and Knowledge Articles alongside related internal tools.',
      'My main area of contribution was the AI-assisted Knowledge Article generation workflow (Upload KB), plus browser notification and editing iterations—not the original portal scaffold or unrelated search and access-request modules.',
    ],
    businessPurpose:
      'Shorten the workflow between a support escalation or reference document and a draft Knowledge Article. Through Upload KB, users trigger an asynchronous AI drafting service, review and edit the generated document directly in the browser, and submit it into an internal approval workflow.',
    businessPurposeNote:
      'Time-saved, adoption, and user-count metrics are not recorded in the project documentation and are intentionally not claimed here.',
    techStack: [
      {
        group: 'Core Frontend',
        items: ['React 18.3', 'TypeScript 4.9', 'React Router 6', 'CSS Modules'],
      },
      {
        group: 'UI & Build Tooling',
        items: ['React-Bootstrap', 'Bootstrap 5', 'styled-components', 'CRA 5 & CRACO'],
      },
      {
        group: 'Document & Search',
        items: ['DOCX Editor (Lazy-Loaded)', 'JSZip & DOMParser', 'PDF Viewer', 'ReactiveSearch'],
      },
      {
        group: 'Browser APIs & Auth',
        items: ['Service Workers', 'Push & Notifications API', 'Web Crypto (SHA-256)', 'OIDC'],
      },
      {
        group: 'Testing & Delivery',
        items: ['Jest', 'React Testing Library', 'ESLint / Prettier / Husky', 'Docker & nginx', 'Jenkins', 'OpenShift'],
      },
    ],
    architectureSummary:
      'A React SPA served via nginx with client-side fallback routing. The portal centralizes authenticated API calls in a single facade, wraps OIDC authentication around React Router views, preserves in-progress Upload KB drafts in a snapshot store, lazy-loads the heavy DOCX editor, and uses a dedicated service worker for web push navigation.',
    architectureLayers: [
      {
        label: 'Portal Shell',
        items: ['OIDC Auth & Callback', 'Header, Sidebar & Router', 'ReactiveSearch Context'],
      },
      {
        label: 'Upload KB Workflow',
        items: ['Input & Async Job Polling', 'Taxonomy Form & Draft Store', 'Lazy-Loaded DOCX Editor'],
      },
      {
        label: 'Notifications & Browser APIs',
        items: ['Web Push Client (VAPID)', 'Service Worker Handler', 'Same-Origin Deep Links'],
      },
      {
        label: 'Centralized API Facade',
        items: ['Authenticated Fetch Helpers', 'AI Drafting & Doc APIs', 'Notification Endpoints'],
      },
    ],
    architecturePatterns: [
      {
        title: 'Race-Safe Async Polling',
        description:
          'Session-ID guards run before and after every asynchronous wait so stale responses from earlier jobs cannot overwrite newer UI state.',
      },
      {
        title: 'Snapshot-Diff Document Sync',
        description:
          'JSZip and DOMParser inspect DOCX XML snapshots, hashing embedded media with SHA-256 and applying only detected deltas back to form state.',
      },
      {
        title: 'Bundle Optimization',
        description:
          'The heavy DOCX editor is lazy-loaded out of the main bundle, with CRACO extending webpack configuration for top-level await support.',
      },
    ],
    platformFeatures: [
      {
        title: 'Portal Capabilities (Team-Built)',
        description: 'OIDC login, role-based home pages, access-request workflows, escalation search/board, and Knowledge Article PDF viewing.',
      },
      {
        title: 'Upload KB — AI Drafting (My Primary Area)',
        description: 'Submit escalation details or reference files, poll asynchronous generation progress, handle user-decision states, and submit drafts for approval.',
      },
      {
        title: 'In-Browser DOCX Editing',
        description: 'Generate Word previews, edit inline with bidirectional form synchronization, or resume editing in Word.',
      },
      {
        title: 'Web Push Notifications (Branch-Dependent)',
        description: 'VAPID push subscriptions, service-worker notifications, and same-origin deep-link routing back to completed drafts.',
      },
      {
        title: 'Email Notification UI (Branch Caveat)',
        description: 'Notification history menu, preference toggle, and resend actions were implemented on an integration branch and later reverted on the feature branch.',
      },
    ],
    contributions: [
      {
        area: 'Upload KB Generation Workflow',
        detail:
          'Built UI and REST integration for escalation/reference-file input, asynchronous job polling with bounded retries, progress tracking, resumable awaiting-user states, duplicate-article detection, and approval submission payloads.',
      },
      {
        area: 'Document Editing & DOCX Synchronization',
        detail:
          'Worked on document editing iterations (evaluating PDF editing, then restoring DOCX) and built snapshot-diff synchronization between the inline DOCX editor and React form state using JSZip, DOMParser, debouncing, and SHA-256 media hashing.',
      },
      {
        area: 'Web Push & Deep-Link Handling',
        detail:
          'Implemented service-worker registration, VAPID push subscription handling, same-origin URL sanitization, MessageChannel tab navigation with fallback, and session-based deep-link draft restoration on the documented branch.',
      },
      {
        area: 'Validation, Testing & Iterations',
        detail:
          'Added validation, reviewer/approver display, draft reset guards, and Jest/React Testing Library tests across Upload KB, DOCX sync, and push-notification modules.',
      },
    ],
    contributionBoundary:
      'I did not build the initial MyKB scaffold, OIDC authentication layer, search pages, access-request module, or Jenkins/OpenShift CI/CD pipeline. Notification delivery (Web Push vs email UI) differs across branches, so no single notification option is claimed as live in production.',
    challenges: [
      {
        challenge: 'Async AI backend vs synchronous UI expectations',
        solution:
          'Implemented polling with progress states, cleanup on unmount/reset, capped retry durations, and explicit user-decision states for resumable or duplicate outcomes.',
      },
      {
        challenge: 'Stale responses overwriting newer generation sessions',
        solution:
          'Stored active session IDs and checked them before and after every async wait so outdated polls are safely discarded.',
      },
      {
        challenge: 'Keeping inline Word edits aligned with React form fields',
        solution:
          'Parsed DOCX XML using JSZip and DOMParser, diffed successive snapshots with debouncing and SHA-256 image hashing, and applied only changed fields.',
      },
      {
        challenge: 'PDF editing mismatch with user workflow',
        solution:
          'Iterated on user feedback, reverted the PDF-editing approach, and restored the DOCX editing workflow with automated tests.',
      },
      {
        challenge: 'Returning safely to completed drafts from notifications',
        solution:
          'Validated notification target paths as same-origin app routes and used session-ID lookup to restore article state and trigger document preview automatically.',
      },
    ],
    learnings: [
      'Handling asynchronous long-running frontend jobs safely against race conditions, unmount leaks, and partial states.',
      'Working deeply with browser APIs including Service Workers, Push API, Web Crypto, DOMParser, and MessageChannel.',
      'Using engineering judgment to revert approaches that fail to fit real user workflows instead of over-investing in them.',
      'Controlling bundle size by lazy-loading heavy document-editing dependencies.',
    ],
  },

  turbolab: {
    overview: [
      'TurboLab Portal is an internal enterprise lab-readiness request platform enabling business-unit teams to submit lab and tool-readiness requests and track them through multi-stage workflows including assessment, Statement of Work (SOW), estimates, approvals, scheduling, and operational readiness.',
      'My attributable work on this large, established React codebase was focused on frontend UI refinements, responsive styling, dynamic question-renderer polish, and client-side SOW form validation—not the core architecture, auth infrastructure, or backend workflow engine.',
    ],
    businessPurpose:
      'Centralize multi-stage lab and tool-readiness requests across requestor, manager, project-manager, and admin roles so teams can capture structured readiness details, review statements of work, track statuses, and manage operational readiness in one portal.',
    businessPurposeNote:
      'Described at a high level from repository workflows; internal organizational names, design estimates, and unverified metrics are excluded.',
    techStack: [
      {
        group: 'Core Frontend',
        items: ['React 18', 'React Router v6', 'Redux Toolkit', 'redux-persist'],
      },
      {
        group: 'UI & Styling',
        items: ['KendoReact 9', 'Bootstrap 5 / Reactstrap', 'SCSS Modules', 'Enterprise UI Library'],
      },
      {
        group: 'Integration & Realtime',
        items: ['Axios Interceptors', 'Enterprise SSO/OAuth', 'WebSocket (AI Chat)'],
      },
      {
        group: 'Quality & Delivery',
        items: ['Jest', 'React Testing Library', 'ESLint / Prettier / Stylelint', 'Jenkins', 'Docker', 'Helm', 'nginx'],
      },
    ],
    architectureSummary:
      'A layered React 18 SPA separating application concerns (Redux Toolkit store, Axios API services, WebSocket chat client, and session management) from view concerns (protected routes, workflow pages, shared widgets, and JSON-driven dynamic forms rendered through reusable components).',
    architectureLayers: [
      {
        label: 'App Entry & Providers',
        items: ['Redux Store & Transform', 'SSO Auth Provider', 'Role-Based Route Guards'],
      },
      {
        label: 'View & Config-Driven UI',
        items: ['Home Dashboard & Requests', 'Dynamic Question Renderer', 'SOW / ROM / FDS / Ops-Ready'],
      },
      {
        label: 'Application Layer',
        items: ['Redux Toolkit Slices', 'Shared Hooks & Validators', 'Session Expiry & Draft Handling'],
      },
      {
        label: 'Services Layer',
        items: ['Shared Axios Instance', 'Token Refresh Queue', 'WebSocket Chat Client'],
      },
    ],
    architecturePatterns: [
      {
        title: 'Config-Driven Forms',
        description:
          'Question sets, labels, and form structures are defined in JSON/JS configuration files rendered by reusable components.',
      },
      {
        title: 'Application vs View Separation',
        description:
          'State, API clients, and session logic live apart from page and UI components to keep a large portal maintainable.',
      },
      {
        title: 'Credential-Safe Persistence',
        description:
          'The portal uses persistence transforms to avoid storing auth tokens or sensitive user data inside local storage.',
      },
    ],
    platformFeatures: [
      {
        title: 'Multi-Stage Readiness Workflow',
        description: 'Request intake (PRA), Statement of Work (SOW), estimation (ROM), information capture (CAR), submission (FSR), approval (FDS), scheduling, and Ops-Ready stages.',
      },
      {
        title: 'Home Dashboard & AI Chat',
        description: 'Dashboard statistics, recent activities, quick search, and a WebSocket-backed assistant widget.',
      },
      {
        title: 'Request Management Grids',
        description: 'My Requests and BU Requests views with status badges, actions, and role-based access guards.',
      },
      {
        title: 'Admin, Analytics & API Docs',
        description: 'Administration pages, reporting views (with some placeholders still in progress), and embedded OpenAPI documentation.',
      },
      {
        title: 'Session & Update Resilience',
        description: 'Token-refresh coordination, draft save/restore on expiry, and stale-bundle reload notifications.',
      },
    ],
    contributions: [
      {
        area: 'Home Dashboard & Responsive UI',
        detail:
          'Fixed responsive layout, spacing, and styling issues across the home dashboard, dashboard statistics, recent-activity panels, AI chat layout wrapper, and request-page button styles using SCSS modules.',
      },
      {
        area: 'SOW Form Validation',
        detail:
          'Implemented memoized client-side validation on the Statement of Work form covering required fields, conditional third-party-material inputs, and per-chamber product/support-type checks—disabling submission until valid.',
      },
      {
        area: 'Dynamic Question Renderer',
        detail:
          'Refined info/warning icon rendering and aligned text, color, and layout styles within the shared readiness-assessment question renderer (reverting an external-SVG attempt back to reliable inline SVGs).',
      },
      {
        area: 'Form Configuration & Collaboration',
        detail:
          'Updated JSON-driven request and SOW configuration wording and structure, delivering fixes through feature branches, integration merges, and Bitbucket pull requests.',
      },
    ],
    contributionBoundary:
      'TurboLab is a large, multi-year repository with hundreds of source files. The authentication layer, token-refresh queue, WebSocket client, overall architecture, and CI/CD pipeline were built by the broader team and are NOT claimed as my contributions.',
    challenges: [
      {
        challenge: 'Validating nested conditional fields in the SOW form',
        solution:
          'Built memoized validation checking required fields, conditional inputs, and per-chamber combinations so the Submit action stays disabled until all rules pass.',
      },
      {
        challenge: 'Inconsistent responsive spacing across dashboard widgets',
        solution:
          'Targeted SCSS module refinements aligned dashboard statistics, recent activities, request buttons, and the AI chat input wrapper across screen sizes.',
      },
      {
        challenge: 'Icon rendering reliability in config-driven questions',
        solution:
          'Tested an external-SVG change and reverted to inline SVGs when inline rendering proved more reliable for styling and display.',
      },
      {
        challenge: 'Keeping changes safe inside a large shared codebase',
        solution:
          'Scoped edits tightly to relevant UI modules and configs, synced regularly with the integration branch, and delivered through reviewed pull requests.',
      },
    ],
    learnings: [
      'Making small, disciplined, high-signal UI and validation improvements inside an unfamiliar, large-scale enterprise codebase.',
      'Working effectively with JSON/config-driven dynamic forms and nested conditional validation logic.',
      'Recognizing when to revert an experiment (like external SVG loading) in favor of the simpler, more dependable implementation.',
      'Collaborating cleanly via scoped pull requests, SCSS modules, and shared design-system conventions.',
    ],
  },
};

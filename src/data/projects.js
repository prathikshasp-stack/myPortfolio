export const projectsData = [
  {
    id: 'almanac',
    index: '01',
    name: 'Almanac',
    category: 'Enterprise Analytics',
    stackLabel: 'Angular 15 · TypeScript',
    roleScope: 'Frontend Contributor',
    accent: 'cyan',
    visualType: 'analytics',
    summary:
      'Enterprise semiconductor engineering analytics application used to explore wafer history, metrology feeds, dashboards, and interactive visual reports.',
    contribution:
      'Contributed UI features and enhancements as part of a multi-contributor team across Wafer History, Metrology Feed, Plotly visualizations, REST API integration, responsive layouts, and export fixes.',
    highlights: [
      'Delivered UI updates for Wafer History views, selection flows, grid-column preferences, and asynchronous downloads.',
      'Enhanced Metrology Feed metadata display, filtering options, and file-type-dependent UI behavior.',
      'Worked on Plotly wafer-map visualizations, comparison views, and statistical summaries.',
      'Integrated REST APIs, supported responsive UI improvements, and contributed Excel and PowerPoint export fixes and enhancements.',
      'Added unit tests, resolved static-analysis findings, and supported QA/UAT defect resolution.',
    ],
    scopeNote:
      'Contributed features, enhancements, and maintenance within an existing multi-contributor Angular 15 enterprise codebase.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'Kendo UI', 'Plotly'],
  },
  {
    id: 'tdw',
    index: '02',
    name: 'TDW',
    category: 'App Modernization',
    stackLabel: 'React · TypeScript',
    roleScope: 'Primary Feature Contributor',
    accent: 'blue',
    visualType: 'grid',
    summary:
      'React and TypeScript modernization of a legacy Angular enterprise application, providing a Recipe Search experience for semiconductor manufacturing data.',
    contribution:
      'Contributed to the Recipe Search module, Ping Identity SSO authentication flow (OIDC), Axios API integration layer, KendoReact Grid filtering/pagination, and export workflows.',
    highlights: [
      'Built responsive Recipe Search UI using React, TypeScript, and KendoReact components.',
      'Integrated Ping Identity SSO using OIDC (Authorization Code flow with PKCE), callback handling, and group-based UI access checks.',
      'Implemented reusable Axios API integration with token interceptors and cascading searchable filter dropdowns.',
      'Worked on KendoReact Grid with server-driven pagination, sorting, custom filters, row selection, and file exports.',
      'Contributed unit tests using Jest and React Testing Library and supported multi-environment build fixes.',
    ],
    scopeNote:
      'Focused on the Recipe Search modernization module, authentication integration, API layer, and testing within an enterprise delivery workflow.',
    technologies: ['React', 'TypeScript', 'Axios', 'KendoReact', 'OIDC'],
  },
  {
    id: 'mykb',
    index: '03',
    name: 'MyKB',
    category: 'Knowledge Management',
    stackLabel: 'React · TypeScript',
    roleScope: 'Workflow Contributor',
    accent: 'purple',
    visualType: 'workflow',
    summary:
      'Enterprise Knowledge Base application enabling teams to search, review, and manage support escalations and knowledge articles.',
    contribution:
      'Contributed to the AI-assisted Knowledge Base upload workflow, REST API integration, document editing flows, validation checks, and service-worker web push notification work.',
    highlights: [
      'Implemented UI and integration updates for the AI-assisted Knowledge Base upload and article-generation workflow.',
      'Integrated REST APIs for business-unit selection, uploads, submission payloads, validation, and duplicate-article handling.',
      'Iterated on document editing experiences including PDF/DOCX editing flows and resume-editing behavior.',
      'Worked on service-worker-based web push notification subscriptions, notification handling, and deep-link landing flows.',
      'Added targeted component and workflow unit tests to support ongoing updates.',
    ],
    scopeNote:
      'Focused on the AI-assisted upload workflow, document editing iterations, and notification work rather than the initial application scaffold or unrelated portal modules.',
    technologies: ['React', 'TypeScript', 'REST APIs', 'Service Workers'],
  },
  {
    id: 'turbolab',
    index: '04',
    name: 'TurboLab',
    category: 'Workflow Portal',
    stackLabel: 'React · Redux Toolkit',
    roleScope: 'UI & Validation Contributor',
    accent: 'cyan',
    visualType: 'dashboard',
    summary:
      'Enterprise lab-readiness request portal allowing teams to submit lab and tool-readiness requests and track progress through multi-stage workflows.',
    contribution:
      'Contributed responsive UI refinements across the home dashboard, Statement of Work (SOW) form validation logic, and dynamic readiness question renderer updates.',
    highlights: [
      'Fixed responsive layout, spacing, and styling issues across the home dashboard and recent-activity UI.',
      'Added memoized SOW form validation covering required fields, conditional fields, and per-chamber checks before submission.',
      'Refined icon rendering and layout alignment in the dynamic readiness question renderer.',
      'Updated JSON-driven request and SOW configuration wording and structure, delivering changes via Bitbucket pull requests.',
    ],
    scopeNote:
      'Contributions focused on frontend UI polish, responsive styling, defect fixes, and form validation within a large, established multi-contributor portal.',
    technologies: ['React', 'Redux Toolkit', 'SCSS', 'KendoReact', 'Jest'],
  },
];

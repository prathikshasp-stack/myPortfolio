import { fireEvent, render, screen, within } from '@testing-library/react';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';

function renderApp(initialPath = '/') {
  window.history.replaceState({}, '', initialPath);
  return render(
    <ThemeProvider defaultTheme="dark">
      <App />
    </ThemeProvider>
  );
}

beforeEach(() => {
  window.scrollTo = jest.fn();
});

test('renders navbar links, resume action, and hero content', () => {
  renderApp();

  ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].forEach(
    (label) => {
      expect(
        screen.getAllByRole('link', { name: new RegExp(`^${label}$`, 'i') })
          .length
      ).toBeGreaterThanOrEqual(1);
    }
  );

  expect(screen.getByText("Hello, I'm Pratiksha.")).toBeInTheDocument();
  expect(
    screen.getByText('Frontend Developer | React | Angular | JavaScript | TypeScript')
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /view my projects/i })
  ).toHaveAttribute('href', '#projects');
  expect(
    screen.getAllByRole('link', { name: /download resume/i }).length
  ).toBeGreaterThanOrEqual(1);
  expect(
    screen.getAllByRole('link', { name: /github profile/i }).length
  ).toBeGreaterThanOrEqual(1);
  expect(
    screen.getAllByRole('link', { name: /linkedin profile/i }).length
  ).toBeGreaterThanOrEqual(1);
});

test('toggles mobile navigation menu and theme', () => {
  renderApp();

  const menuToggle = screen.getByRole('button', {
    name: /open navigation menu/i,
  });
  expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menuToggle);
  expect(menuToggle).toHaveAttribute('aria-expanded', 'true');

  const themeToggle = screen.getByRole('button', {
    name: /switch to light theme/i,
  });
  fireEvent.click(themeToggle);
  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
});

test('renders about section and categorized technical skills', () => {
  renderApp();

  expect(screen.getAllByText('Tech Mahindra').length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText('3 Years')).toBeInTheDocument();

  [
    'Frontend',
    'State Management',
    'UI Libraries',
    'API Integration',
    'Authentication',
    'Tools',
  ].forEach((category) => {
    expect(
      screen.getByRole('heading', { name: category })
    ).toBeInTheDocument();
  });

  [
    'Redux Toolkit',
    'RxJS',
    'KendoReact',
    'HTTP interceptors',
    'Ping Identity / PingFederate',
    'React Testing Library',
  ].forEach((skill) => {
    expect(screen.getAllByText(skill).length).toBeGreaterThanOrEqual(1);
  });
});

test('renders four enterprise project cards and navigates to detail pages', () => {
  renderApp('/');

  ['Almanac', 'TDW', 'MyKB', 'TurboLab'].forEach((name) => {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  });

  fireEvent.click(
    screen.getByRole('link', { name: /view details for tdw/i })
  );

  expect(window.location.pathname).toBe('/projects/tdw');
  expect(
    screen.getByRole('heading', { name: 'TDW', level: 1 })
  ).toBeInTheDocument();
  expect(screen.getByText('01 / Project Overview')).toBeInTheDocument();
  expect(screen.getByText('02 / Business Purpose')).toBeInTheDocument();
  expect(screen.getByText('03 / Technology Stack')).toBeInTheDocument();
  expect(screen.getByText('04 / Architecture Overview')).toBeInTheDocument();
  expect(screen.getByText('05 / Key Features')).toBeInTheDocument();
  expect(
    screen.getByText('06 / My Responsibilities & Contributions')
  ).toBeInTheDocument();
  expect(
    screen.getByText('07 / Technical Challenges & Solutions')
  ).toBeInTheDocument();
  expect(screen.getByText('08 / Key Learnings')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /next project/i }));
  expect(window.location.pathname).toBe('/projects/mykb');
  expect(
    screen.getByRole('heading', { name: 'MyKB', level: 1 })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /back to projects/i }));
  expect(window.location.pathname).toBe('/');
});

test('renders all four project routes directly', () => {
  [
    ['/projects/almanac', 'Almanac'],
    ['/projects/tdw', 'TDW'],
    ['/projects/mykb', 'MyKB'],
    ['/projects/turbolab', 'TurboLab'],
  ].forEach(([path, name]) => {
    const { unmount } = renderApp(path);
    expect(
      screen.getByRole('heading', { name, level: 1 })
    ).toBeInTheDocument();
    expect(screen.getByText(/scope & ownership note:/i)).toBeInTheDocument();
    unmount();
  });
});

test('renders experience timeline and resume actions', () => {
  renderApp('/');

  expect(
    screen.getByRole('heading', { name: /professional experience/i })
  ).toBeInTheDocument();
  expect(screen.getByText('December 2023 – Present')).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /view resume/i })
  ).toHaveAttribute('href', '/Prathiksha_SP_Resume.pdf');
  expect(
    screen.getAllByRole('link', { name: /download resume/i })[0]
  ).toHaveAttribute('href', '/Prathiksha_SP_Resume.pdf');
});

test('validates contact form honestly and renders footer details', () => {
  renderApp('/');

  expect(
    screen.getByRole('link', { name: 'prathikshasp15@gmail.com' })
  ).toHaveAttribute('href', 'mailto:prathikshasp15@gmail.com');

  expect(
    screen.getByRole('link', { name: '+91 9916181164' })
  ).toHaveAttribute('href', 'tel:+919916181164');

  expect(
    screen.getAllByRole('link', { name: /linkedin/i })[0]
  ).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/prathiksha-s-p-6870211b7/'
  );

  const form = screen.getByRole('form', { name: /contact form/i });

  // Submitting empty form triggers inline validation errors.
  fireEvent.click(within(form).getByRole('button', { name: /send message/i }));
  expect(within(form).getByText('Please enter your name.')).toBeInTheDocument();
  expect(
    within(form).getByText('Please enter your email address.')
  ).toBeInTheDocument();
  expect(within(form).getByText('Please enter a subject.')).toBeInTheDocument();
  expect(within(form).getByText('Please enter your message.')).toBeInTheDocument();

  // Valid submission without configured backend does NOT pretend it sent.
  fireEvent.change(within(form).getByLabelText(/name/i), {
    target: { value: 'Alex Doe' },
  });
  fireEvent.change(within(form).getByLabelText(/email/i), {
    target: { value: 'alex@example.com' },
  });
  fireEvent.change(within(form).getByLabelText(/subject/i), {
    target: { value: 'Frontend Role' },
  });
  fireEvent.change(within(form).getByLabelText(/message/i), {
    target: { value: 'We would love to connect regarding a frontend opportunity.' },
  });
  fireEvent.click(within(form).getByRole('button', { name: /send message/i }));

  expect(
    within(form).getByText(/no form backend is connected yet/i)
  ).toBeInTheDocument();
  expect(
    within(form).getByRole('link', { name: /open draft in email app/i })
  ).toBeInTheDocument();

  const currentYear = String(new Date().getFullYear());
  expect(screen.getByText(new RegExp(`© ${currentYear}`))).toBeInTheDocument();
  expect(
    screen.getByRole('navigation', { name: /footer navigation/i })
  ).toBeInTheDocument();
});

test('renders empty state for unknown project route and back-to-top button', () => {
  const { unmount } = renderApp('/projects/non-existent');

  expect(document.title).toBe('Project Not Found | Pratiksha');
  expect(
    screen.getByRole('heading', { name: /project not found/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /back to projects/i })
  ).toBeInTheDocument();
  unmount();

  renderApp('/');
  expect(document.title).toBe('Pratiksha | Frontend Developer');
  expect(
    screen.getByRole('link', { name: /skip to main content/i })
  ).toHaveAttribute('href', '#main-content');
  expect(
    screen.getByRole('button', { name: /scroll back to top/i })
  ).toBeInTheDocument();
});

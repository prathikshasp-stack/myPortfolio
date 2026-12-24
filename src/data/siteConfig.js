/**
 * Central site configuration.
 * Update placeholder URLs below before deploying your portfolio.
 */
export const siteConfig = {
  name: 'Pratiksha S P',
  title: 'Frontend Developer',
  brandMark: 'P',
  email: 'prathikshasp15@gmail.com',
  phone: '+91 9916181164',
  phoneHref: 'tel:+919916181164',
  greeting: "Hello, I'm Pratiksha.",
  headline: 'Building resilient, refined interfaces for the modern web.',
  roleLine: 'Frontend Developer | React | Angular | JavaScript | TypeScript',
  summary:
    'I build responsive, scalable and user-friendly web applications with experience in enterprise frontend development, API integration, authentication and reusable UI components.',
  availabilityText: 'Open to frontend opportunities',
  // Configurable resume PDF path (place updated file inside /public).
  // Set resumeUrl to '' or resumeAvailable to false to show setup instructions.
  resumeUrl: '/Prathiksha_SP_Resume.pdf',
  resumeFileName: 'Prathiksha_SP_Resume.pdf',
  resumeAvailable: true,
  // Configure a backend API or form service (e.g. Formspree) via env variable.
  // Example: REACT_APP_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
  contactFormEndpoint: process.env.REACT_APP_CONTACT_FORM_ENDPOINT || '',
  socialLinks: {
    github: 'https://github.com/prathikshasp-stack', // Configurable placeholder
    linkedin: 'https://www.linkedin.com/in/prathiksha-s-p-6870211b7/',
  },
  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
};

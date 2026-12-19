// Single source of truth for page titles, descriptions and keywords.
// Used by the React pages (usePageMeta) and by scripts/prerender.mjs, which writes a
// static HTML file per route so search engines, LinkedIn, Naukri and AI crawlers
// (which do not run JavaScript) see real content and a 200 status.

export const SITE_URL = 'https://sagarkumar446.github.io';

export const PRIMARY_KEYWORDS = [
  'Sagar Kumar',
  'QA Automation Engineer',
  'Java Full Stack Developer',
  'SDET',
  'Automation Test Engineer',
  'Software Test Engineer',
  'Playwright Automation Engineer',
  'API Testing',
  'REST API Testing',
  'Postman',
  'Selenium',
  'Java Developer',
  'Spring Boot Developer',
  'React Developer',
  'Full Stack Developer',
  'CI/CD',
  'GitHub Actions',
  'Docker',
  'QA Engineer Noida',
  'QA Automation Engineer Delhi NCR',
  'Java Full Stack Developer Noida',
  'Webkul'
];

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'Sagar Kumar | QA Automation Engineer & Java Full Stack Developer (Noida, India)',
    description:
      'Sagar Kumar — QA Automation Engineer (SDET) at Webkul and Java Full Stack Developer in Noida, India. Playwright E2E automation, REST API testing with Postman, Selenium, CI/CD with GitHub Actions, and full-stack apps with Java, Spring Boot and React.'
  },
  about: {
    path: '/about',
    title: 'About Sagar Kumar | QA Automation Engineer & Java Full Stack Developer',
    description:
      'About Sagar Kumar — QA Automation Engineer at Webkul with 2+ years in manual and automation testing (Playwright, Selenium, Postman, PHPUnit) and a Java Full Stack Developer (Spring Boot, React, SQL) based in Noida, Delhi NCR.'
  },
  projects: {
    path: '/projects',
    title: 'Projects | Sagar Kumar — QA Automation & Java Full Stack Projects',
    description:
      'Projects by Sagar Kumar: Playwright E2E automation and REST API test suites for Krayin CRM (open source), and full-stack Java Spring Boot + React applications such as a Restaurant Management System.'
  },
  experience: {
    path: '/experience',
    title: 'Experience | Sagar Kumar — QA Automation Engineer at Webkul',
    description:
      'Work experience of Sagar Kumar: QA Automation Engineer at Webkul Software (Krayin CRM, Bagisto) since Jan 2025, Software Developer intern at Trayistats AI, and Java Full Stack Developer intern at QSpiders.'
  },
  skills: {
    path: '/skills',
    title: 'Skills | Sagar Kumar — Playwright, Selenium, API Testing, Java, Spring Boot, React',
    description:
      'Skills of Sagar Kumar: test automation (Playwright, Selenium, PHPUnit), API testing (Postman, Swagger, REST), CI/CD (GitHub Actions, Docker) and Java full-stack development (Java, Spring Boot, React, MySQL, PostgreSQL).'
  },
  blog: {
    path: '/blog',
    title: 'Blog | Sagar Kumar — QA Automation, Playwright, API Testing & Java Full Stack',
    description:
      'Articles by Sagar Kumar, QA Automation Engineer and Java Full Stack Developer: Playwright end-to-end testing, REST API testing, CI/CD with GitHub Actions, Spring Boot and React.'
  },
  contact: {
    path: '/contact',
    title: 'Contact Sagar Kumar | Hire a QA Automation Engineer / Java Full Stack Developer',
    description:
      'Contact Sagar Kumar for QA Automation Engineer, SDET or Java Full Stack Developer roles in Noida, Delhi NCR or remote. Email sagarkumar020599@gmail.com or connect on LinkedIn.'
  }
};

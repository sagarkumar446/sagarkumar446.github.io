// Runs after `vite build`. Writes a static HTML file for every public route and blog post so that:
//  - GitHub Pages answers 200 (not the 404.html fallback) for /about, /blog/..., etc.
//  - Google, Bing, LinkedIn/Naukri link previews and AI crawlers (GPTBot, ClaudeBot, PerplexityBot),
//    which mostly do not run JavaScript, see a real title, description, structured data and text.
// React replaces the static content inside #root as soon as the app loads.
// Also writes 404.html (noindex) and sitemap.xml.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_ABOUT as about,
  DEFAULT_BLOGS,
  DEFAULT_EXPERIENCE as experience,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS as skills
} from '../src/data/defaultContent.js';
import { PAGE_SEO, SITE_URL } from '../src/seo/pages.js';
import { toContentBlocks } from '../src/utils/contentBlocks.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const today = new Date().toISOString().slice(0, 10);

const blogs = DEFAULT_BLOGS.filter((b) => b.isPublished).sort(
  (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
);
const projects = [...DEFAULT_PROJECTS].sort((a, b) => a.sortOrder - b.sortOrder);
const PERSON_ID = `${SITE_URL}/#person`;

const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const url = (path) => `${SITE_URL}${path}`;

const replaceOnce = (html, regex, replacement, label) => {
  const found = typeof regex === 'string' ? html.includes(regex) : regex.test(html);
  if (!found) {
    throw new Error(`prerender: could not find ${label} in dist/index.html`);
  }
  return html.replace(regex, replacement);
};

const metaRe = (attr, name) => new RegExp(`<meta ${attr}="${name}" content="[^"]*" />`);

const nav = `<nav aria-label="Site"><a href="/">Home</a> · <a href="/about">About</a> · <a href="/experience">Experience</a> · <a href="/projects">Projects</a> · <a href="/skills">Skills</a> · <a href="/blog">Blog</a> · <a href="/contact">Contact</a></nav>`;

const footer = `<footer><p>Sagar Kumar — QA Automation Engineer &amp; Java Full Stack Developer, Noida, India · <a href="mailto:${esc(about.contact.email)}">${esc(about.contact.email)}</a> · <a href="${esc(about.socials.linkedin)}">LinkedIn</a> · <a href="${esc(about.socials.github)}">GitHub</a></p></footer>`;

const breadcrumb = (name, path) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Sagar Kumar', item: url('/') },
    { '@type': 'ListItem', position: 2, name, item: url(path) }
  ]
});

const render = ({ path, title, description, body, jsonLd = [], ogType, robots }) => {
  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, 'title');
  html = replaceOnce(html, metaRe('name', 'description'), `<meta name="description" content="${esc(description)}" />`, 'description');
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url(path)}" />`, 'canonical');
  html = replaceOnce(html, metaRe('property', 'og:title'), `<meta property="og:title" content="${esc(title)}" />`, 'og:title');
  html = replaceOnce(html, metaRe('property', 'og:description'), `<meta property="og:description" content="${esc(description)}" />`, 'og:description');
  html = replaceOnce(html, metaRe('property', 'og:url'), `<meta property="og:url" content="${url(path)}" />`, 'og:url');
  html = replaceOnce(html, metaRe('name', 'twitter:title'), `<meta name="twitter:title" content="${esc(title)}" />`, 'twitter:title');
  html = replaceOnce(html, metaRe('name', 'twitter:description'), `<meta name="twitter:description" content="${esc(description)}" />`, 'twitter:description');
  if (ogType) {
    html = replaceOnce(html, metaRe('property', 'og:type'), `<meta property="og:type" content="${ogType}" />`, 'og:type');
  }
  if (robots) {
    html = replaceOnce(html, metaRe('name', 'robots'), `<meta name="robots" content="${robots}" />`, 'robots');
  }
  const ld = jsonLd
    .map((data) => `    <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  if (ld) {
    html = html.replace('</head>', `${ld}\n  </head>`);
  }
  const content = body ? `<div class="container page-content prerendered">${nav}<main>${body}</main>${footer}</div>` : '';
  return replaceOnce(html, '<div id="root"></div>', `<div id="root">${content}</div>`, '#root');
};

const write = (file, html) => {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
};

const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

const projectHtml = (p, heading = 'h2') => `
<article><${heading}>${esc(p.title)}</${heading}>
<p><strong>${esc(p.role)}</strong> · ${esc(p.year)}</p>
<p>${esc(p.description)}</p>
${list(p.highlights || [])}
<p>Tech: ${esc((p.technologies || []).map((t) => t.name).join(', '))}</p>
<p>${(p.links || []).map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join(' · ')}</p></article>`;

const experienceHtml = (e) => `
<article><h2>${esc(e.role)} — ${esc(e.company)}</h2>
<p>${esc(e.duration)} · ${esc(e.location)}</p><p>${esc(e.description)}</p></article>`;

const skillsByCategory = skills.reduce((acc, s) => {
  (acc[s.category] ||= []).push(s.name);
  return acc;
}, {});
const skillsHtml = Object.entries(skillsByCategory)
  .map(([cat, names]) => `<h3>${esc(cat)}</h3><p>${esc(names.join(', '))}</p>`)
  .join('');

const blogListHtml = blogs
  .map(
    (b) => `<article><h2><a href="/blog/${esc(b.slug)}">${esc(b.title)}</a></h2><p>${esc(b.excerpt)}</p></article>`
  )
  .join('');

const blockHtml = (block) => {
  if (block.type === 'h2') return `<h2>${esc(block.text)}</h2>`;
  if (block.type === 'ul') return list(block.items);
  return `<p>${esc(block.text)}</p>`;
};

const contactHtml = `<ul>
<li>Email: <a href="mailto:${esc(about.contact.email)}">${esc(about.contact.email)}</a></li>
<li>LinkedIn: <a href="${esc(about.socials.linkedin)}">${esc(about.socials.linkedin)}</a></li>
<li>GitHub: <a href="${esc(about.socials.github)}">${esc(about.socials.github)}</a></li>
<li>Location: ${esc(about.contact.location)} (open to Noida, Delhi NCR and remote roles)</li>
<li>Resume: <a href="/resume.pdf">Download Sagar Kumar's resume (PDF)</a></li></ul>`;

const pages = [
  {
    ...PAGE_SEO.home,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: url('/'),
        name: PAGE_SEO.home.title,
        mainEntity: { '@id': PERSON_ID },
        dateModified: today
      }
    ],
    body: `<h1>Sagar Kumar — QA Automation Engineer &amp; Java Full Stack Developer</h1>
<p>${esc(about.shortBio)}</p>
<p>${esc(about.detailedBio)}</p>
<h2>What I do</h2>
${list([
  'QA Automation / SDET: Playwright (Page Object Model), Selenium, PHPUnit, regression, smoke and sanity testing',
  'API Testing: REST APIs with Postman and Swagger, authentication, schema validation, negative and boundary testing',
  'CI/CD: GitHub Actions pipelines, Docker test environments',
  'Java Full Stack Development: Java, Spring Boot, Hibernate/JPA, React, Redux Toolkit, MySQL, PostgreSQL'
])}
<h2>Experience</h2>${experience.map((e) => `<p><strong>${esc(e.role)}</strong>, ${esc(e.company)} (${esc(e.duration)})</p>`).join('')}
<h2>Featured projects</h2>${projects.map((p) => `<p><a href="/projects">${esc(p.title)}</a> — ${esc(p.description)}</p>`).join('')}
<h2>Latest articles</h2>${blogs.map((b) => `<p><a href="/blog/${esc(b.slug)}">${esc(b.title)}</a></p>`).join('')}
<h2>Contact</h2>${contactHtml}`
  },
  {
    ...PAGE_SEO.about,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'AboutPage', url: url('/about'), mainEntity: { '@id': PERSON_ID } }, breadcrumb('About', '/about')],
    body: `<h1>About Sagar Kumar</h1><h2>${esc(about.headline)}</h2><p>${esc(about.detailedBio)}</p>
<h2>Tech stack</h2><p>${esc(about.techStack.join(', '))}</p><h2>Contact</h2>${contactHtml}`
  },
  {
    ...PAGE_SEO.experience,
    jsonLd: [breadcrumb('Experience', '/experience')],
    body: `<h1>Experience — Sagar Kumar</h1>${experience.map(experienceHtml).join('')}`
  },
  {
    ...PAGE_SEO.projects,
    jsonLd: [breadcrumb('Projects', '/projects')],
    body: `<h1>Projects by Sagar Kumar</h1>${projects.map((p) => projectHtml(p)).join('')}`
  },
  {
    ...PAGE_SEO.skills,
    jsonLd: [breadcrumb('Skills', '/skills')],
    body: `<h1>Skills — Sagar Kumar</h1>${skillsHtml}`
  },
  {
    ...PAGE_SEO.blog,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        url: url('/blog'),
        name: PAGE_SEO.blog.title,
        author: { '@id': PERSON_ID },
        blogPost: blogs.map((b) => ({ '@type': 'BlogPosting', headline: b.title, url: url(`/blog/${b.slug}`) }))
      },
      breadcrumb('Blog', '/blog')
    ],
    body: `<h1>Blog — Sagar Kumar</h1>${blogListHtml}`
  },
  {
    ...PAGE_SEO.contact,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'ContactPage', url: url('/contact'), mainEntity: { '@id': PERSON_ID } }, breadcrumb('Contact', '/contact')],
    body: `<h1>Contact Sagar Kumar</h1><p>Hiring a QA Automation Engineer, SDET or Java Full Stack Developer? Get in touch.</p>${contactHtml}`
  },
  ...blogs.map((b) => ({
    path: `/blog/${b.slug}`,
    title: `${b.title} | Sagar Kumar`,
    description: b.excerpt,
    ogType: 'article',
    lastmod: (b.updatedAt || b.publishedAt).slice(0, 10),
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: b.title,
        description: b.excerpt,
        keywords: (b.tags || []).join(', '),
        datePublished: b.publishedAt,
        dateModified: b.updatedAt || b.publishedAt,
        author: { '@type': 'Person', '@id': PERSON_ID, name: 'Sagar Kumar', url: url('/') },
        mainEntityOfPage: url(`/blog/${b.slug}`),
        image: url('/og-image.jpg')
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sagar Kumar', item: url('/') },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url('/blog') },
          { '@type': 'ListItem', position: 3, name: b.title, item: url(`/blog/${b.slug}`) }
        ]
      }
    ],
    body: `<article><h1>${esc(b.title)}</h1><p>By <a href="/about">Sagar Kumar</a>, QA Automation Engineer &amp; Java Full Stack Developer · ${esc(b.publishedAt.slice(0, 10))}</p>
${toContentBlocks(b.content).map(blockHtml).join('\n')}</article>
<p><a href="/blog">← All articles</a></p>`
  }))
];

for (const page of pages) {
  const html = render(page);
  if (page.path === '/') {
    write('index.html', html);
  } else {
    // GitHub Pages serves /about from about.html with a 200 and no redirect.
    write(`${page.path.slice(1)}.html`, html);
  }
}

// SPA fallback for unknown URLs and /admin: keep the app, but tell crawlers not to index it.
write(
  '404.html',
  render({
    path: '/404',
    title: 'Page not found | Sagar Kumar',
    description: PAGE_SEO.home.description,
    robots: 'noindex, follow',
    body: ''
  })
);

const priority = (path) => (path === '/' ? '1.0' : path.startsWith('/blog/') ? '0.7' : '0.8');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${url(p.path)}</loc>
    <lastmod>${p.lastmod || today}</lastmod>
    <priority>${priority(p.path)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
write('sitemap.xml', sitemap);

console.log(`prerender: wrote ${pages.length} pages, 404.html and sitemap.xml`);

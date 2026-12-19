import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import ProjectCard from '../components/ProjectCard';
import usePageMeta from '../hooks/usePageMeta';
import { PAGE_SEO } from '../seo/pages';
import { buildAssetUrl } from '../services/api';
import contentService from '../services/contentService';
import { SDLC_PIPELINE } from '../data/defaultContent';

const ROLES = [
  'Playwright E2E Test Automation',
  'REST API Testing · Postman · PHPUnit',
  'CI/CD · GitHub Actions · Docker',
  'Java Full Stack Developer · Spring Boot · React'
];

const HERO_TECH = ['Playwright E2E', 'REST API tests', 'Java · Spring Boot', 'React · Redux', 'CI · GitHub Actions'];

const TypingHero = ({ about }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex % ROLES.length];
    let timer;

    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === '') {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    } else {
      timer = setTimeout(
        () => {
          setText(current.slice(0, text.length + (deleting ? -1 : 1)));
        },
        deleting ? 38 : 62
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <div className="hero hero-split reveal-up">
      <div className="hero-copy">
        <p className="hero-kicker">
          <span className="pulse-dot" aria-hidden="true" />
          QA Automation Engineer at Webkul · Noida, India
        </p>

        <h1>
          {about?.fullName || 'Sagar Kumar'}
          <span className="hero-headline">
            {about?.headline || 'QA Automation Engineer & Java Full Stack Developer'}
          </span>
        </h1>

        <div className="type-row" aria-hidden="true">
          <span className="prompt">$</span>
          <p className="typewriter">{text}</p>
          <span className="caret" />
        </div>

        <p className="hero-bio">
          I build reliable software and the automated tests that keep it reliable: Playwright E2E suites, REST
          API testing and CI/CD at Webkul, plus full-stack apps with Java, Spring Boot and React.
        </p>

        <div className="hero-actions">
          <Link to="/projects" className="btn">
            View Projects
          </Link>
          <a href={contentService.getResumeDownloadUrl()} className="btn secondary" target="_blank" rel="noreferrer">
            Download Resume
          </a>
          <a
            href={about?.socials?.linkedin || 'https://www.linkedin.com/in/sagar-kumar-java-developer'}
            className="icon-btn"
            target="_blank"
            rel="noreferrer"
            aria-label="Sagar Kumar on LinkedIn"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
          </a>
          <a
            href={about?.socials?.github || 'https://github.com/sagarkumar446'}
            className="icon-btn"
            target="_blank"
            rel="noreferrer"
            aria-label="Sagar Kumar on GitHub"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
            </svg>
          </a>
        </div>

        <dl className="hero-stats">
          <div className="stat-chip">
            <dt>Experience</dt>
            <dd>2+ yrs</dd>
          </div>
          <div className="stat-chip">
            <dt>Playwright suites</dt>
            <dd>18+</dd>
          </div>
          <div className="stat-chip">
            <dt>Open-source PRs</dt>
            <dd>24+</dd>
          </div>
          <div className="stat-chip">
            <dt>REST endpoints built</dt>
            <dd>24</dd>
          </div>
        </dl>
      </div>

      <div className="hero-visual">
        <div className="hero-photo-frame">
          {about?.profileImageUrl ? (
            <img
              src={buildAssetUrl(about.profileImageUrl)}
              alt="Sagar Kumar, QA Automation Engineer and Java Full Stack Developer"
              className="hero-photo"
              fetchpriority="high"
              width="420"
              height="420"
            />
          ) : (
            <div className="avatar-fallback">SK</div>
          )}
        </div>

        <div className="test-run-card" aria-hidden="true">
          <div className="test-run-head">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="mono">npx playwright test</span>
          </div>
          <ul className="test-run-list mono">
            {HERO_TECH.map((tech) => (
              <li key={tech}>
                <span className="pass">✓</span> {tech}
              </li>
            ))}
          </ul>
          <p className="test-run-summary mono">
            <span className="pass">{HERO_TECH.length} passed</span> · 0 failed
          </p>
        </div>
      </div>
    </div>
  );
};

const SERVICES = [
  {
    title: 'QA Automation Engineer',
    lead: 'Test automation that catches bugs before users do.',
    points: [
      'Playwright E2E suites with the Page Object Model',
      'REST API testing with Postman, Swagger and PHPUnit',
      'Functional, regression, smoke and sanity testing',
      'CI pipelines in GitHub Actions with traces and reports'
    ],
    tools: ['Playwright', 'Selenium', 'Postman', 'PHPUnit', 'GitHub Actions']
  },
  {
    title: 'Java Full Stack Developer',
    lead: 'Applications built to be tested, from database to UI.',
    points: [
      'REST APIs with Java 17, Spring Boot, JPA/Hibernate',
      'React 18 frontends with Redux Toolkit and Tailwind CSS',
      'MySQL and PostgreSQL schema design and queries',
      'Docker environments and Git-based workflows'
    ],
    tools: ['Java', 'Spring Boot', 'React', 'MySQL', 'Docker']
  }
];

const ServicesSection = () => (
  <section className="section">
    <div className="section-row reveal-up">
      <div>
        <p className="eyebrow">what I do</p>
        <h2>Two roles, one quality mindset</h2>
      </div>
    </div>
    <div className="services-grid">
      {SERVICES.map((service) => (
        <article className="card service-card reveal-up" key={service.title}>
          <h3>{service.title}</h3>
          <p className="subtle">{service.lead}</p>
          <ul className="check-list">
            {service.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="tag-list">
            {service.tools.map((tool) => (
              <span className="tag" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

const HireBand = () => (
  <section className="section hire-band reveal-up">
    <div>
      <h2>Hiring a QA Automation Engineer or Java Full Stack Developer?</h2>
      <p className="subtle">
        I'm based in Noida (Delhi NCR) and happy to talk about full-time roles, on-site or remote.
      </p>
    </div>
    <div className="hire-actions">
      <Link to="/contact" className="btn">
        Contact Me
      </Link>
      <a href="mailto:sagarkumar020599@gmail.com" className="btn secondary">
        sagarkumar020599@gmail.com
      </a>
    </div>
  </section>
);

const PipelineSection = () => {
  return (
    <section className="section">
      <div className="section-row between reveal-up">
        <div>
          <p className="eyebrow">process</p>
          <h2>Engineering Lifecycle</h2>
        </div>
      </div>

      <div className="pipeline reveal-up">
        {SDLC_PIPELINE.map((stage, index) => (
          <div className="pipeline-node" key={stage.id}>
            <div className="pipeline-node-head">
              <span className="pipeline-icon">{stage.icon}</span>
              <span className="pipeline-step">0{index + 1}</span>
            </div>
            <h3>{stage.phase}</h3>
            <p>{stage.detail}</p>
            <div className="tag-list">
              {stage.tools.map((tool) => (
                <span key={tool} className="tag">
                  {tool}
                </span>
              ))}
            </div>
            {index < SDLC_PIPELINE.length - 1 ? <span className="pipeline-arrow">→</span> : null}
          </div>
        ))}
      </div>
    </section>
  );
};

const HomePage = () => {
  const [about, setAbout] = useState(null);
  const [projects, setProjects] = useState([]);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  usePageMeta(PAGE_SEO.home);

  useEffect(() => {
    const load = async () => {
      try {
        const [aboutData, projectData] = await Promise.all([
          contentService.getAbout(),
          contentService.getProjects()
        ]);

        setAbout(aboutData);
        setProjects(projectData);

        const resumeData = await contentService.getResume();
        setResume(resumeData);
      } catch {
        setResume(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const featured = useMemo(() => {
    return projects.filter((item) => item.featured).slice(0, 3);
  }, [projects]);

  if (loading) {
    return <Loader />;
  }

  return (
    <section>
      <TypingHero about={about} />

      <ServicesSection />

      <section className="section">
        <div className="section-row between reveal-up">
          <div>
            <p className="eyebrow">featured</p>
            <h2>Highlighted Work</h2>
          </div>
          <Link to="/projects" className="btn tiny secondary">
            See all
          </Link>
        </div>

        <div className="grid cards-3 stagger-group">
          {(featured.length ? featured : projects.slice(0, 3)).map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </section>

      <PipelineSection />

      <HireBand />
    </section>
  );
};

export default HomePage;

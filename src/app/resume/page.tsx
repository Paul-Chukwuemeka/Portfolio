import type { Metadata } from 'next';
import { projects } from '../../content/projects';
import { site } from '../../content/site';
import ExternalLink from '../../components/ExternalLink';

const featuredSlugs = new Set(['burrow', 'dropcard', 'fixxir']);
const featuredProjects = projects.filter((project) => featuredSlugs.has(project.slug));

export const metadata: Metadata = {
  title: 'Resume · Paul Chukwuemeka',
  description: 'Resume for Paul Chukwuemeka, a mobile and web engineer in Lagos.',
};

export default function ResumePage() {
  return (
    <main className="page resume">
      <a className="no-print" href="/">
        Back to portfolio
      </a>
      <a
        className="primary-link no-print resume-download"
        href="/paul-chukwuemeka-resume.pdf"
        download
      >
        Download resume (PDF)
      </a>

      <header className="resume-head">
        <h1>{site.name}</h1>
        <p>
          {site.role} · {site.location}
        </p>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a> ·{' '}
          <ExternalLink href={site.github}>GitHub</ExternalLink>
        </p>
      </header>

      <section className="resume-section">
        <h2>Experience</h2>
        <ol className="experience">
          {site.experience.map((entry) => (
            <li key={entry.company}>
              <p className="entry-head">
                <strong>{entry.company}</strong> · {entry.role}{' '}
                <span className="entry-dates">{entry.dates}</span>
              </p>
              <p>{entry.detail}</p>
            </li>
          ))}
        </ol>
        <p className="education">{site.education}</p>
      </section>

      <section className="resume-section">
        <h2>Selected projects</h2>
        <ul className="resume-projects">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <p className="project-tech">{project.stack}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-section">
        <h2>Skills</h2>
        <dl className="skills">
          {site.skillGroups.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}

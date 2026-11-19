import { site } from '../content/site';
import ExternalLink from './ExternalLink';

export default function Header() {
  return (
    <header className="site-header">
      <div>
        <h1>{site.name}</h1>
        <p>
          {site.role} · {site.location}
        </p>
        <p>{site.availability}</p>
      </div>
      <nav className="jump-links" aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <p className="contact-links">
        <a href={`mailto:${site.email}`}>Email</a>
        <ExternalLink href={site.github}>GitHub</ExternalLink>
        <a href={site.resumePath}>Resume</a>
      </p>
    </header>
  );
}

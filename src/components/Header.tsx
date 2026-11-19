import { site } from '../content/site';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-main">
        <h1>{site.name}</h1>
        <p className="header-role">
          {site.role} · {site.location}
        </p>
        <p className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          {site.availability}
        </p>
      </div>
      <nav className="jump-links" aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

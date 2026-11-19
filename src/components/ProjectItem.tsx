import type { Project } from '../content/projects';
import ExternalLink from './ExternalLink';

type ProjectItemProps = {
  project: Project;
  index: number;
};

export default function ProjectItem({ project, index }: ProjectItemProps) {
  return (
    <details className="project">
      <summary>
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
        <div className="project-title">
          <h3>{project.name}</h3>
          <span className="project-tagline">{project.tagline}</span>
        </div>
        <span className="project-stack">{project.stackTag}</span>
        <span className="project-marker" aria-hidden="true">→</span>
      </summary>
      <div className="project-body">
        <p>{project.summary}</p>
        <h4>What I decided</h4>
        <ul>
          {project.decisions.map((decision) => (
            <li key={decision}>{decision}</li>
          ))}
        </ul>
        <p className="project-tech">{project.stack}</p>
        {project.private ? (
          <p className="project-private">Industry work. Private codebase.</p>
        ) : null}
        {project.links.length > 0 ? (
          <p className="project-links">
            {project.links.map((link) => (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
          </p>
        ) : null}
      </div>
    </details>
  );
}

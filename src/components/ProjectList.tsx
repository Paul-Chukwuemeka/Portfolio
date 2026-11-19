import { projects } from '../content/projects';
import ProjectItem from './ProjectItem';

export default function ProjectList() {
  return (
    <>
      {projects.map((project, index) => (
        <ProjectItem key={project.slug} project={project} index={index} />
      ))}
    </>
  );
}

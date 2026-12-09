import type { Project } from '../data/projects';
 
type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};
 
function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      {project.image && (
        <img
          className="project-card-image"
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
        />
      )}
 
      {/* Short preview: just the problem. The full story is in Read more. */}
      <div className="card-preview">
        {project.problem ? (
          <p><strong>Problem:</strong> {project.problem}</p>
        ) : (
          <p>{project.summary}</p>
        )}
      </div>
 
      <ul>
        {project.tech.map((t) => <li key={t}>{t}</li>)}
      </ul>
 
      <button
        type="button"
        className="read-more"
        aria-label={`Read more about ${project.title}`}
        onClick={() => onOpen(project)}
      >
        Read more
      </button>
    </article>
  );
}
 
export default ProjectCard;
 
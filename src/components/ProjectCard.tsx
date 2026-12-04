import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
};

function ProjectCard({ project, onOpen }: ProjectCardProps) {

    return (
        <article className="project-card">
            {project.image && (
                <img
                    className="project-card-image"
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                />
            )}
            <h3>{project.title}</h3>
            {project.problem ? (
                <>
                    <p><strong>Problem:</strong> {project.problem}</p>
                    {project.role && (
                        <p><strong>My role:</strong> {project.role}</p>
                    )}
                    <p><strong>{project.builtLabel ?? 'What I built'}:</strong> {project.built}</p>
                    {project.result && (
                        <p><strong>Result:</strong> {project.result}</p>
                    )}
                </>
            ) : (
                <p>{project.summary}</p>
            )}
            <ul>
                {project.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>

            <button
                type="button"
                className="read-more"
                aria-label={`Read more about ${project.title}`}
                onClick={() => onOpen(project)}
                >Read more
                </button>
        </article>
    );
}

export default ProjectCard;
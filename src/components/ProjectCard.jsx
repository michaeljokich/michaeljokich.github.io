
function ProjectCard({ project }) {
    return (
        <article className="project-card">
            <h3>{project.title}</h3>
            {project.problem ? (
                <>
                    <p><strong>Problem:</strong> {project.problem}</p>
                    <p><strong>What I built:</strong> {project.built}</p>
                </>
            ) : (
                <p>{project.summary}</p>
            )}
            <ul>
                {project.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
        </article>
    );
}

export default ProjectCard;

function ProjectCard({ project }) {
    return (
        <article className="project-card">
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <ul>
                {project.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
        </article>
    );
}

export default ProjectCard;
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

function Projects(){
    return(
        <section id="projects">
            <h2>Projects</h2>
            {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </section>
    );
}

export default Projects;

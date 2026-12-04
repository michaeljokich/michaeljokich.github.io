import { useState } from 'react';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';

// Every tech used by any project, without duplicates, A to Z
const allTech = [...new Set(projects.flatMap((p) => p.tech))].sort();

function Projects() {
  const [selected, setSelected] = useState(null); // null = show all

  // Derived: calculated each render, never stored
  const visible = selected
    ? projects.filter((p) => p.tech.includes(selected))
    : projects;

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="filter-chips" role="group" aria-label="Filter projects by technology">
        <button
          type="button"
          className="chip"
          aria-pressed={selected === null}
          onClick={() => setSelected(null)}
        >
          All
        </button>
        {allTech.map((tech) => (
          <button
            key={tech}
            type="button"
            className="chip"
            aria-pressed={selected === tech}
            onClick={() => setSelected(selected === tech ? null : tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      <p className="filter-status" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>
    </section>
  );
}

export default Projects;
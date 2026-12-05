import experience from "../data/experience";

function Experience(){
    return(
        <section id="experience">
            <h2>Experience</h2>
            <div className="card-stack">
                {experience.map((job) => (
                    <article key={job.id} className="card lift-card">
                        <h3>{job.role}</h3>
                        <p>{job.company} · {job.location}</p>
                        <p className="card-meta">{job.dates}</p>
                        <ul>
                            {job.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Experience;

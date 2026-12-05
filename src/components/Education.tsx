import education from "../data/education";

function Education(){
    return(
        <section id="education">
            <h2>Education</h2>
            <article className="card lift-card">
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <p>{education.college}</p>
                <p className="card-meta">Graduation: {education.graduated} · GPA: {education.gpa}</p>
                <p><strong>Relevant coursework:</strong></p>
                <ul>
                    {education.coursework.map((course) => <li key={course}>{course}</li>)}
                </ul>
            </article>
        </section>
    );
}

export default Education;

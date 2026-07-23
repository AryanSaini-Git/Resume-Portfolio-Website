import { education } from "../data";

export default function Education() {
  return (
    <section id="education">
      <h2>
        <span className="material-symbols-outlined section-icon">school</span>
        Education
      </h2>

      {education.map((edu) => (
        <div className="edu-card" key={edu.title}>
          <span className="material-symbols-outlined edu-icon">
            {edu.icon}
          </span>
          <div>
            <h3>{edu.title}</h3>
            <p>{edu.school}</p>
            <p>Year: {edu.year}</p>
            <p>Aggregate: {edu.aggregate}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

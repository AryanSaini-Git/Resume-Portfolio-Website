import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills">
      <h2>
        <span className="material-symbols-outlined section-icon">build</span>{" "}
        Skills
      </h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

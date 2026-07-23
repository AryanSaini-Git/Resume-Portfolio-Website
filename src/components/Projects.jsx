import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects">
      <h2>
        <span className="material-symbols-outlined section-icon">code</span>
        Projects
      </h2>
      <ul>
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <div className="project-buttons">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="visit-btn"
              >
                Visit Website
              </a>
            </div>
          </div>
        ))}
      </ul>
    </section>
  );
}

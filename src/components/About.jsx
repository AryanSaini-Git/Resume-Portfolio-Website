import { profile } from "../data";

export default function About() {
  return (
    <section id="about">
      <h2>
        <span className="material-symbols-outlined section-icon">person</span>{" "}
        About Me
      </h2>
      <p>{profile.about}</p>
    </section>
  );
}

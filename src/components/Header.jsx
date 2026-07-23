import { profile } from "../data";

export default function Header({ darkMode, onToggleTheme }) {
  return (
    <header>
      <div className="header-container">
        <button
          id="theme-toggle"
          className="theme-toggle"
          onClick={onToggleTheme}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <div className="header-text">
          <h1>{profile.name}</h1>
          <p>{profile.title}</p>
        </div>
        <div className="header-image">
          <img src={profile.photo} alt="Profile Photo" />
        </div>
      </div>

      <nav className="nav-buttons">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

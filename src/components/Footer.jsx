import { socialLinks } from "../data";

export default function Footer() {
  return (
    <footer>
      <div className="footer-links">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target={link.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
      <p>&copy; 2026 {"Aryan Saini"}</p>
    </footer>
  );
}

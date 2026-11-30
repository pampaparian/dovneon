import { site } from "@/content/site";

export function Footer() {
  const { email, instagram, location } = site.contact;
  return (
    <footer className="footer" id="contact">
      <div className="footer-grid">
        <p className="label">Contact</p>
        <div className="footer-contact">
          <a href={`mailto:${email}`} className="footer-email">
            {email}
          </a>
          <a href={instagram} rel="noopener">
            Instagram
          </a>
          <span>{location}</span>
        </div>
      </div>
      <p className="footer-legal">
        © {new Date().getFullYear()} {site.person}
      </p>
    </footer>
  );
}

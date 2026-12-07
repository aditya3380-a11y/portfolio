import { SITE } from "./site";
import { scrollToTarget } from "./scroll";
import { PortfolioQRCode, VisitorExperiencePanel } from "./VisitorExperience";

export function Footer() {
  return (
    <footer id="page-end" className="identity-footer">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="identity-footer-grid">
          <div className="identity-footer-copy">
            <span className="page-kicker">ADITYA PANDEY · DIGITAL FIELD NOTES</span>
            <h2>Student. Builder. Explorer.</h2>
            <p>
              I&apos;m Aditya Pandey, a Computer Science and Data Science
              student at GTBIT, exploring the world of software engineering,
              artificial intelligence and data science.
            </p>
            <p>
              I enjoy turning ideas into practical projects, experimenting with
              technology, collaborating with people and continuously learning
              through building.
            </p>
            <p>
              This is my digital space — a collection of things I&apos;m
              learning, creating and exploring.
            </p>
            <span className="identity-footer-study">
              First-year B.Tech CSE-DS · GTBIT, GGSIPU
            </span>
          </div>

          <aside className="identity-footer-panel">
            <VisitorExperiencePanel />
            <div className="identity-footer-qr">
              <PortfolioQRCode />
              <div>
                <span className="page-kicker">CONNECT BY QR</span>
                <p>Scan to visit this portfolio.</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="identity-footer-bottom">
          <div className="identity-footer-socials">
            <span className="page-kicker">VERIFIED CONTACTS</span>
            <nav aria-label="Social links">
              {SITE.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {social.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>

        </div>

        <div className="identity-footer-legal">
          <span>
            © {new Date().getFullYear()} Aditya Pandey · Made while learning
          </span>
          <button type="button" onClick={() => scrollToTarget("#home")}>
            BACK TO THE BEGINNING <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

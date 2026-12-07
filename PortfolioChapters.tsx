import { SITE } from "./site";
import { scrollToTarget } from "./scroll";
import { ProjectVisualPreview } from "./WorkSection";

interface PortfolioChaptersProps {
  onOpenProject: (projectId: string) => void;
}

export function CredentialsSection() {
  const cloudBadges = SITE.achievements.find(
    (achievement) => achievement.id === "gcp-badges"
  );
  if (!cloudBadges) return null;
  const badgeCount = cloudBadges.meta.match(/\d+/)?.[0];

  return (
    <section
      id="certifications"
      aria-labelledby="credentials-heading"
      className="credentials-section"
    >
      <div className="credentials-inner">
        <div className="credentials-count" aria-hidden="true">
          {badgeCount && <strong>{badgeCount}</strong>}
          <span>SKILL BADGES</span>
        </div>
        <div className="credentials-copy">
          <span className="page-kicker">CLOUD LEARNING</span>
          <h2 id="credentials-heading">{cloudBadges.title}</h2>
          <p>{cloudBadges.summary}</p>
          <span className="credentials-meta">{cloudBadges.meta}</span>
        </div>
      </div>
    </section>
  );
}

export function ProjectGallerySection({
  onOpenProject,
}: PortfolioChaptersProps) {
  return (
    <section
      id="project-gallery"
      aria-labelledby="project-gallery-heading"
      className="project-gallery-section"
    >
      <div className="project-gallery-inner">
        <header className="project-gallery-heading">
          <span className="page-kicker">INSIDE THE BUILDS</span>
          <h2 id="project-gallery-heading">A closer look at the work.</h2>
          <p>
            Interactive previews made for this portfolio, with project
            descriptions and technologies drawn from the available project
            notes.
          </p>
        </header>

        <div className="project-gallery-grid">
          {SITE.projects.map((project, index) => (
            <article
              key={project.id}
              className="project-gallery-card"
              aria-labelledby={`project-gallery-${project.id}`}
            >
              <div className="project-gallery-image">
                <ProjectVisualPreview project={project} />
              </div>
              <div className="project-gallery-copy">
                <span className="page-kicker">
                  {String(index + 1).padStart(2, "0")} / {project.subtitle}
                </span>
                <h3 id={`project-gallery-${project.id}`}>{project.title}</h3>
                <p>{project.description}</p>
                <button
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                >
                  OPEN CASE STUDY <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const EXPLORE_STOPS = [
  { label: "Lobby", detail: "The introduction", target: "#home", index: "01" },
  { label: "Projects", detail: "Selected work", target: "#work", index: "02" },
  { label: "Skills", detail: "Connected tools", target: "#stack", index: "03" },
  {
    label: "Career",
    detail: "Education and project milestones",
    target: "#experience",
    index: "04",
  },
  {
    label: "Community",
    detail: "People and collaboration",
    target: "#people",
    index: "05",
  },
  {
    label: "Interests",
    detail: "Current areas of curiosity",
    target: "#interests",
    index: "06",
  },
  { label: "Contact", detail: "Start a conversation", target: "#contact", index: "07" },
];

export function ExploreSection() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="explore-section"
    >
      <div className="explore-inner">
        <header>
          <span className="page-kicker">TAKE THE SHORTCUT</span>
          <h2 id="explore-heading">Pick a stop, or take the whole trip.</h2>
        </header>
        <div className="explore-route">
          {EXPLORE_STOPS.map((stop) => (
            <a
              key={stop.index}
              href={stop.target}
              onClick={(event) => {
                event.preventDefault();
                scrollToTarget(stop.target);
              }}
            >
              <span>{stop.index}</span>
              <strong>{stop.label}</strong>
              <small>{stop.detail}</small>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQ_ITEMS = [
  {
    question: "What are you studying?",
    answer:
      "I’m a first-year B.Tech CSE (Data Science) student at GTBIT, GGSIPU.",
  },
  {
    question: "What projects can I explore?",
    answer: SITE.projects.map((project) => project.title).join(", ") + ".",
  },
  {
    question: "Which tools are you learning and using?",
    answer: SITE.techStack
      .map((group) => `${group.category}: ${group.items.join(", ")}`)
      .join(". "),
  },
  {
    question: "How can we connect?",
    answer: `Email me at ${SITE.contact.email}, or reach me through the verified links in the contact section.`,
  },
];

export function FrequentlyAskedSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="faq-section"
    >
      <div className="faq-inner">
        <header>
          <span className="page-kicker">QUICK ANSWERS</span>
          <h2 id="faq-heading">Frequently asked.</h2>
        </header>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => (
            <details key={item.question}>
              <summary>
                <span>0{index + 1}</span>
                <strong>{item.question}</strong>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

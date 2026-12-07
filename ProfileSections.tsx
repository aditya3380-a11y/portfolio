import { useState } from "react";
import { SITE } from "./site";
import { scrollToTarget } from "./scroll";

interface ExperienceSectionProps {
  onOpenProject: (projectId: string) => void;
}

export function ExperienceSection({
  onOpenProject,
}: ExperienceSectionProps) {
  const milestones = [
    {
      id: "education",
      kind: "EDUCATION",
      title: "B.Tech CSE (Data Science)",
      organization: "GTBIT · GGSIPU",
      description:
        "First-year student building foundations in computer science and data science.",
      details: ["Computer Science", "Data Science"],
      color: "#3194ed",
      projectId: null,
    },
    ...SITE.projects.map((project, index) => ({
      id: project.id,
      kind: `PROJECT ${String(index + 1).padStart(2, "0")}`,
      title: project.title,
      organization: project.subtitle,
      description: project.description,
      details: project.features.slice(0, 4),
      color: ["#26bd83", "#e17b27", "#d83a91"][index] ?? "#3194ed",
      projectId: project.id,
    })),
  ];
  const [activeId, setActiveId] = useState(milestones[0]?.id ?? "education");
  const active = milestones.find((milestone) => milestone.id === activeId) ?? milestones[0];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="career-section"
    >
      <div className="career-inner">
        <header className="career-heading">
          <p className="page-kicker">EDUCATION &amp; PROJECT WORK</p>
          <h2 id="experience-heading">SELECT * FROM career.</h2>
          <p>
            A path through study and projects. No unverified employment history
            or dates added.
          </p>
        </header>

        <div className="career-layout">
          <ol className="career-path-list" aria-label="Education and project milestones">
            {milestones.map((milestone, index) => {
              const isActive = activeId === milestone.id;
              return (
                <li
                  key={milestone.id}
                  style={{ "--milestone-color": milestone.color } as React.CSSProperties}
                  data-active={isActive}
                >
                  <span className="career-path-node" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => setActiveId(milestone.id)}
                  >
                    <span>{milestone.kind}</span>
                    <strong>{milestone.title}</strong>
                    <small>{milestone.organization}</small>
                  </button>
                </li>
              );
            })}
          </ol>

          {active && (
            <article
              className="career-receipt"
              aria-live="polite"
              style={{ "--milestone-color": active.color } as React.CSSProperties}
            >
              <span className="career-receipt-kicker">CURRENT RECORD · {active.kind}</span>
              <h3>{active.title}</h3>
              <p className="career-receipt-organization">{active.organization}</p>
              <p>{active.description}</p>
              <div className="career-receipt-rule" />
              <span className="career-receipt-label">ITEMISED DETAILS</span>
              <ul>
                {active.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {active.projectId && (
                <button
                  type="button"
                  className="career-receipt-action"
                  onClick={() => onOpenProject(active.projectId)}
                >
                  OPEN PROJECT DETAILS <span aria-hidden="true">↗</span>
                </button>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

const COMMUNITY_ITEMS = [
  {
    label: "CAMPUS DEVELOPER COMMUNITY",
    title: "GDG on Campus",
    description: "Selected for campus developer-community involvement.",
  },
  {
    label: "HACKATHON TEAM",
    title: "NULL POINTERS",
    description: "Internal hackathon winning team at GTBIT.",
  },
  {
    label: "INNOVATION CHALLENGE",
    title: "Smart India Hackathon",
    description: "Participation recorded in the available project profile.",
  },
];

export function CommunitySection() {
  return (
    <section
      id="people"
      aria-labelledby="people-heading"
      className="profile-chapter-section profile-chapter-alt"
    >
      <div className="profile-chapter-inner">
        <p className="page-kicker">COLLABORATION &amp; COMMUNITY</p>
        <h2 id="people-heading">Good work grows with other people.</h2>
        <p className="profile-chapter-intro">
          A few of the campus and innovation communities connected to my
          learning so far.
        </p>
        <div className="profile-community-grid">
          {COMMUNITY_ITEMS.map((item, index) => (
            <article key={item.title} className="profile-community-item">
              <span className="profile-community-index">
                0{index + 1} <span aria-hidden="true">/</span> {item.label}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InterestsSection() {
  const interests = [
    "Artificial intelligence",
    "Data science",
    "Creative web technology",
    "Collaborative project building",
  ];

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="profile-chapter-section"
    >
      <div className="profile-chapter-inner profile-interests-layout">
        <div>
          <p className="page-kicker">INTERESTS &amp; CURIOSITY</p>
          <h2 id="interests-heading">Always curious about what’s next.</h2>
          <p className="profile-chapter-intro">
            The profile details available to me focus on technology and
            building. Personal, non-technical hobbies have not been shared, so
            I’ve left them out rather than guess.
          </p>
        </div>
        <ul className="profile-interest-list">
          {interests.map((interest, index) => (
            <li key={interest}>
              <span>0{index + 1}</span>
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SummarySection() {
  return (
    <section
      id="summary"
      aria-labelledby="summary-heading"
      className="profile-summary-section"
    >
      <div className="profile-summary-inner">
        <p className="page-kicker">A SHORT INTRODUCTION</p>
        <h2 id="summary-heading">Learning, building, and sharing the work.</h2>
        <p>
          I’m Aditya Pandey, a first-year Computer Science and Data Science
          student at GTBIT, GGSIPU. I’m building my foundations through
          hands-on projects and exploring AI, data science, and software
          development.
        </p>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            scrollToTarget("#contact");
          }}
          className="profile-summary-link"
        >
          GET IN TOUCH <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

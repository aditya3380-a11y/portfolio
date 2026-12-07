import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { SITE } from "./site";
import { scrollToTarget } from "./scroll";
import { ProjectVisualPreview } from "./WorkSection";

interface PortfolioChaptersProps {
  onOpenProject: (projectId: string) => void;
}

const GOOGLE_CLOUD_BADGES = [
  {
    title: "The Basics of Google Cloud Compute",
    category: "Infrastructure Modernization",
    level: "Introductory",
    earned: "2026-10-24",
  },
  {
    title: "Configure Service Accounts and IAM Roles for Google Cloud",
    category: "Security",
    level: "Introductory",
    earned: "2026-10-26",
  },
  {
    title: "Implement Speech and Language Solutions with Pre-trained APIs",
    category: "Artificial Intelligence",
    level: "Introductory",
    earned: "2026-10-30",
  },
  {
    title: "Develop AI-Powered Prototypes in Google AI Studio",
    category: "Artificial Intelligence",
    level: "Introductory",
    earned: "2026-10-30",
  },
  {
    title: "Analyze Images with the Cloud Vision API",
    category: "Machine Learning & AI",
    level: "Introductory",
    earned: "2026-11-06",
  },
  {
    title: "Build a Website on Google Cloud",
    category: "Infrastructure Modernization",
    level: "Introductory",
    earned: "2026-11-07",
  },
  {
    title: "Create Your First Gemini Enterprise Application",
    category: "Artificial Intelligence",
    level: "Introductory",
    earned: "2026-11-06",
  },
  {
    title: "Store, Process, and Manage Data on Google Cloud - Console",
    category: "Data Management",
    level: "Introductory",
    earned: "2026-11-09",
  },
  {
    title: "Using the Google Cloud Speech API",
    category: "Machine Learning & AI",
    level: "Introductory",
    earned: "2026-11-07",
  },
  {
    title: "Explore Generative AI with the Gemini API in Vertex AI",
    category: "Artificial Intelligence",
    level: "Intermediate",
    earned: "2026-11-07",
  },
] as const;

export function CredentialsSection() {
  const cloudBadges = SITE.achievements.find(
    (achievement) => achievement.id === "gcp-badges"
  );
  if (!cloudBadges) return null;
  return <CredlyBadgeBoard cloudBadges={cloudBadges} />;
}

const STRING_CONNECTIONS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 9],
  [9, 8],
  [8, 7],
  [7, 6],
  [6, 5],
] as const;

interface BadgeOffset {
  x: number;
  y: number;
}

interface BadgeDrag {
  index: number;
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
}

function getBadgeBoardColumns() {
  if (typeof window === "undefined") return 5;
  if (window.innerWidth <= 560) return 2;
  if (window.innerWidth <= 900) return 3;
  return 5;
}

function CredlyBadgeBoard({
  cloudBadges,
}: {
  cloudBadges: (typeof SITE.achievements)[number];
}) {
  const [columns, setColumns] = useState(getBadgeBoardColumns);
  const [offsets, setOffsets] = useState<BadgeOffset[]>(() =>
    GOOGLE_CLOUD_BADGES.map(() => ({ x: 0, y: 0 }))
  );
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedBadgeIndex, setSelectedBadgeIndex] = useState<number | null>(
    null
  );
  const boardRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<BadgeDrag | null>(null);
  const didDragRef = useRef(false);
  const rows = Math.ceil(GOOGLE_CLOUD_BADGES.length / columns);
  const selectedBadge =
    selectedBadgeIndex === null
      ? null
      : GOOGLE_CLOUD_BADGES[selectedBadgeIndex];
  const selectedBadgeImage =
    selectedBadgeIndex === null
      ? null
      : `/images/badges/google-cloud-badge-${String(selectedBadgeIndex + 1).padStart(2, "0")}.png`;

  useEffect(() => {
    const updateColumns = () => setColumns(getBadgeBoardColumns());
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  useEffect(() => {
    if (selectedBadgeIndex === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedBadgeIndex(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedBadgeIndex]);

  const boardBounds = boardRef.current?.getBoundingClientRect();
  const boardWidth = boardBounds?.width || 1000;
  const boardHeight = boardBounds?.height || 600;
  const points = GOOGLE_CLOUD_BADGES.map((_, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const offset = offsets[index] ?? { x: 0, y: 0 };
    return {
      x: ((column + 0.5) / columns) * 1000 + (offset.x / boardWidth) * 1000,
      y: ((row + 0.08) / rows) * 600 + (offset.y / boardHeight) * 600,
    };
  });

  const handlePointerDown = (
    index: number,
    event: PointerEvent<HTMLButtonElement>
  ) => {
    const offset = offsets[index] ?? { x: 0, y: 0 };
    dragRef.current = {
      index,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    didDragRef.current = false;
    setDraggingIndex(index);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    index: number,
    event: PointerEvent<HTMLButtonElement>
  ) => {
    const drag = dragRef.current;
    const bounds = boardRef.current?.getBoundingClientRect();
    if (
      !drag ||
      drag.index !== index ||
      drag.pointerId !== event.pointerId ||
      !bounds
    ) {
      return;
    }

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) + Math.abs(deltaY) > 4) didDragRef.current = true;
    if (!didDragRef.current) return;

    const maxX = bounds.width * 0.14;
    const maxY = bounds.height * 0.16;
    setOffsets((current) =>
      current.map((offset, offsetIndex) =>
        offsetIndex === index
          ? {
              x: Math.max(-maxX, Math.min(maxX, drag.originX + deltaX)),
              y: Math.max(-maxY, Math.min(maxY, drag.originY + deltaY)),
            }
          : offset
      )
    );
  };

  const handlePointerUp = (
    index: number,
    event: PointerEvent<HTMLButtonElement>
  ) => {
    if (
      dragRef.current?.index !== index ||
      dragRef.current.pointerId !== event.pointerId
    ) {
      return;
    }
    dragRef.current = null;
    setDraggingIndex(null);
  };

  return (
    <section
      id="certifications"
      aria-labelledby="credentials-heading"
      className="credentials-section"
    >
      <div className="credentials-inner">
        <div className="credentials-copy">
          <span className="page-kicker">CREDLY · VERIFIED BADGE RECORD</span>
          <p className="credentials-count">
            <strong>{GOOGLE_CLOUD_BADGES.length}</strong>
            <span>GOOGLE CLOUD SKILL BADGES</span>
          </p>
          <h2 id="credentials-heading">{cloudBadges.title}</h2>
          <p>{cloudBadges.summary}</p>
          <p className="credentials-meta">
            Google Cloud Learn with Communities <span aria-hidden="true">×</span>{" "}
            Unstop
          </p>
        </div>
        <figure className="credentials-profile">
          <a
            href="/images/badges/credly-profile.png"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the full Credly profile screenshot"
          >
            <img
              src="/images/badges/credly-profile.png"
              alt="Credly profile snapshot showing Aditya Pandey's 10 badges and 23 skills"
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption>Credly profile snapshot</figcaption>
        </figure>
      </div>

      <div className="credential-gallery">
        <header className="credential-gallery-heading">
          <span className="page-kicker">CREDENTIALS</span>
          <h2 id="credential-board-heading">
            {GOOGLE_CLOUD_BADGES.length} Google Cloud badges.
          </h2>
          <p>
            Drag a pinned card to rearrange the board; the strings follow.
            Select any badge to open its certificate.
          </p>
        </header>

        <div className="credential-board-scene">
          <div
            ref={boardRef}
            className="credential-board"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            }}
          >
            <svg
              className="credential-board-strings"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {STRING_CONNECTIONS.map(([fromIndex, toIndex], index) => {
                const from = points[fromIndex];
                const to = points[toIndex];
                if (!from || !to) return null;
                const bend = index % 2 === 0 ? 18 : -16;
                const controlX = (from.x + to.x) / 2;
                const controlY = (from.y + to.y) / 2 + bend;
                return (
                  <path
                    key={`${fromIndex}-${toIndex}`}
                    d={`M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}`}
                  />
                );
              })}
            </svg>

            {GOOGLE_CLOUD_BADGES.map((badge, index) => {
              const column = index % columns;
              const row = Math.floor(index / columns);
              const offset = offsets[index] ?? { x: 0, y: 0 };
              const isRaised =
                draggingIndex === index || hoveredIndex === index;
              const badgeImage = `/images/badges/google-cloud-badge-art-${String(index + 1).padStart(2, "0")}.png`;

              return (
                <div
                  className="credential-board-position"
                  key={badge.title}
                  style={{
                    gridColumn: column + 1,
                    gridRow: row + 1,
                    zIndex: isRaised ? 5 : 2,
                    transform: `translate3d(${offset.x}px, ${offset.y}px, ${isRaised ? 36 : 0}px)`,
                  }}
                >
                  <button
                    type="button"
                    className="credential-board-card"
                    aria-label={`Open badge certificate: ${badge.title}`}
                    aria-haspopup="dialog"
                    style={
                      {
                        "--card-tilt": `${[-1.2, 0.8, -0.5, 1.1, -0.7][index % 5]}deg`,
                      } as CSSProperties
                    }
                    onPointerEnter={() => setHoveredIndex(index)}
                    onPointerLeave={() =>
                      setHoveredIndex((current) =>
                        current === index ? null : current
                      )
                    }
                    onPointerDown={(event) => handlePointerDown(index, event)}
                    onPointerMove={(event) => handlePointerMove(index, event)}
                    onPointerUp={(event) => handlePointerUp(index, event)}
                    onPointerCancel={(event) => handlePointerUp(index, event)}
                    onClick={() => {
                      if (didDragRef.current) {
                        didDragRef.current = false;
                        return;
                      }
                      setSelectedBadgeIndex(index);
                    }}
                  >
                    <span className="credential-board-pin" aria-hidden="true" />
                    <span className="credential-board-topline">
                      <span className="credential-google-mark" aria-hidden="true">
                        <img
                          src="/images/badges/google-cloud-wordmark.png"
                          alt=""
                          draggable={false}
                        />
                      </span>
                      <span className="sr-only">GOOGLE CLOUD</span>
                      <small>{String(index + 1).padStart(2, "0")}</small>
                    </span>
                    <span className="credential-board-certificate-frame">
                      <img
                        className="credential-board-certificate"
                        src={badgeImage}
                        alt={`Google Cloud badge artwork: ${badge.title}`}
                        draggable={false}
                        loading="lazy"
                      />
                    </span>
                    <strong>{badge.title}</strong>
                    <span className="credential-board-category">
                      {badge.category}
                    </span>
                    <span className="credential-board-bottomline">
                      <span>{badge.level}</span>
                      <span>VIEW CERTIFICATE ↗</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {selectedBadge && selectedBadgeImage && (
        <div
          className="credential-dialog-backdrop"
          onClick={() => setSelectedBadgeIndex(null)}
        >
          <div
            className="credential-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-dialog-heading"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="credential-dialog-close"
              aria-label="Close certificate viewer"
              onClick={() => setSelectedBadgeIndex(null)}
            >
              ×
            </button>
            <div className="credential-dialog-copy">
              <span className="page-kicker">
                GOOGLE CLOUD SKILL BADGE · {selectedBadge.level}
              </span>
              <h2 id="credential-dialog-heading">{selectedBadge.title}</h2>
              <p>{selectedBadge.category}</p>
              <time dateTime={selectedBadge.earned}>
                {new Date(`${selectedBadge.earned}T00:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric", year: "numeric" }
                )}
              </time>
            </div>
            <a
              href={selectedBadgeImage}
              target="_blank"
              rel="noopener noreferrer"
              className="credential-dialog-image-link"
              aria-label="Open the full-size certificate image in a new tab"
            >
              <img
                src={selectedBadgeImage}
                alt={`Google Cloud skill badge certificate for ${selectedBadge.title}`}
              />
            </a>
          </div>
        </div>
      )}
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

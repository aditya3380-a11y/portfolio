import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE, type ProjectItem } from "./site";
import { TECHNOLOGIES } from "./portfolioExperience";
import { ChromeHeading } from "./ChromeHeading";
import { PillButton } from "./PillButton";
import { scrollToTarget } from "./scroll";

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onSelectTechnology: (technologyId: string | null) => void;
  reducedMotion: boolean;
  isTouch: boolean;
}

type ProjectCardStyle = CSSProperties & {
  "--project-accent": string;
  "--project-glow": string;
};

const SMRITI_MODULES = [
  {
    name: "MEMORY",
    detail: "Cognitive game preview",
  },
  {
    name: "REMINDERS",
    detail: "Medicine reminder preview",
  },
  {
    name: "SOS",
    detail: "Support flow preview · no alert is sent",
  },
  {
    name: "PROGRESS",
    detail: "Caregiver progress report preview",
  },
] as const;

const CALCULATOR_EXAMPLES = [
  { expression: "(24.5 × 8) ÷ (4 − 2)", result: "98" },
  { expression: "(12 + 4) × 2", result: "32" },
  { expression: "144 ÷ 12 + 3", result: "15" },
] as const;

function SmritiPreview() {
  const [activeModule, setActiveModule] =
    useState<(typeof SMRITI_MODULES)[number]["name"]>("MEMORY");
  const active = SMRITI_MODULES.find((module) => module.name === activeModule);

  return (
    <div className="project-preview project-preview-smriti">
      <div className="project-preview-topline">
        <span>COGNITIVE CARE MODULE</span>
        <span>FASTAPI + GEMINI</span>
      </div>
      <div
        role="group"
        aria-label="Smriti Saarthi preview modules"
        className="project-preview-tabs"
      >
        {SMRITI_MODULES.map((module) => (
          <button
            key={module.name}
            type="button"
            aria-pressed={activeModule === module.name}
            onClick={() => setActiveModule(module.name)}
            className="project-preview-tab"
          >
            {module.name}
          </button>
        ))}
      </div>
      <div key={activeModule} aria-live="polite" className="project-preview-panel">
        <span className="project-preview-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{active?.detail}</span>
      </div>
      <div className="project-preview-footer">
        <span>Patient &amp; Caregiver Loop</span>
        <span>INTERACTIVE PREVIEW</span>
      </div>
    </div>
  );
}

function DataProbePreview() {
  const [selectedSample, setSelectedSample] = useState<number | null>(null);
  const sampleBars = [36, 58, 44, 92, 50, 42, 86, 48, 62];

  return (
    <div className="project-preview project-preview-dataprobe">
      <div className="project-preview-topline">
        <span>ILLUSTRATIVE SCAN PROFILE</span>
        <span>NUMPY + PANDAS</span>
      </div>
      <div
        className="project-preview-bars"
        role="group"
        aria-label="Interactive illustrative DataProbe signal bars"
      >
        {sampleBars.map((height, index) => {
          const flagged = height > 80;
          return (
            <button
              key={index}
              type="button"
              aria-label={`Sample signal ${index + 1}${
                flagged ? ", marked for review in this illustration" : ""
              }`}
              aria-pressed={selectedSample === index}
              onClick={() => setSelectedSample(index)}
              className={`project-preview-bar ${
                flagged ? "project-preview-bar-flagged" : ""
              } ${selectedSample === index ? "project-preview-bar-selected" : ""}`}
              style={{ height: `${height}%` }}
            />
          );
        })}
      </div>
      <div aria-live="polite" className="project-preview-footer">
        <span>
          {selectedSample === null
            ? "Select an illustrative signal to inspect"
            : `Sample signal ${selectedSample + 1} selected`}
        </span>
        <span>REVIEW REPORT</span>
      </div>
    </div>
  );
}

function OmniCalcPreview() {
  const [exampleIndex, setExampleIndex] = useState(0);
  const example =
    CALCULATOR_EXAMPLES[exampleIndex] ?? CALCULATOR_EXAMPLES[0];

  return (
    <div className="project-preview project-preview-omnicalc">
      <div className="project-preview-topline">
        <span>EXPRESSION ENGINE</span>
        <span>REACT UI</span>
      </div>
      <div
        key={exampleIndex}
        className="project-preview-expression"
        aria-live="polite"
      >
        <span>{example.expression}</span>
        <strong>= {example.result}</strong>
      </div>
      <div className="project-preview-footer">
        <span>Validated input parsing</span>
        <button
          type="button"
          onClick={() =>
            setExampleIndex((current) => (current + 1) % CALCULATOR_EXAMPLES.length)
          }
          className="project-preview-action"
        >
          RUN NEXT EXAMPLE
        </button>
      </div>
    </div>
  );
}

export function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  if (project.id === "smriti-saarthi") return <SmritiPreview />;
  if (project.id === "dataprobe") return <DataProbePreview />;
  return <OmniCalcPreview />;
}

export function WorkSection({
  onSelectProject,
  onSelectTechnology,
  reducedMotion,
  isTouch,
}: WorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const dragStart = useRef<number | null>(null);
  const lastWheelTime = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const project = SITE.projects[activeIndex] ?? SITE.projects[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reducedMotion) return;
      gsap.fromTo(
        "[data-work-reveal]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (!project) return null;

  const selectProject = (nextIndex: number) => {
    const nextProjectIndex =
      (nextIndex + SITE.projects.length) % SITE.projects.length;
    const nextProject = SITE.projects[nextProjectIndex];
    setActiveIndex(nextProjectIndex);
    const relatedTechnology = nextProject
      ? TECHNOLOGIES.find((technology) =>
          technology.projectIds.includes(nextProject.id)
        )
      : undefined;
    onSelectTechnology(relatedTechnology?.id ?? null);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStart.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    const threshold = isTouch ? 28 : 44;
    if (distance > threshold) {
      selectProject(activeIndex - 1);
    }
    if (distance < -threshold) {
      selectProject(activeIndex + 1);
    }
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const delta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;
    if (Math.abs(delta) < 24) return;

    const now = performance.now();
    if (now - lastWheelTime.current < 420) return;
    lastWheelTime.current = now;
    selectProject(activeIndex + (delta > 0 ? 1 : -1));
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="project-showcase-section relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div
          data-work-reveal
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="page-kicker">SELECTED PROJECTS · HANDS-ON WORK</span>
            <ChromeHeading
              as="h2"
              className="mt-2 text-4xl sm:text-5xl md:text-6xl"
            >
              <span id="work-heading">SYSTEMS BUILT WHILE LEARNING.</span>
            </ChromeHeading>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#79737e]">
            Explore the project orbit. Hover a node or drag to move through the
            work; project technologies connect to the skills map.
          </p>
        </div>

        <div className="work-showcase-layout mt-10">
          <div
            className="project-carousel-stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured project carousel"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") selectProject(activeIndex - 1);
              if (event.key === "ArrowRight") selectProject(activeIndex + 1);
            }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onWheel={handleWheel}
            onPointerCancel={() => {
              dragStart.current = null;
            }}
          >
            <div className="project-carousel-scene" data-work-reveal>
              {SITE.projects.map((item, index) => {
                const length = SITE.projects.length;
                const isActive = index === activeIndex;
                const angle = -Math.PI / 2 + (index / length) * Math.PI * 2;
                const left = 50 + Math.cos(angle) * 32;
                const top = 50 + Math.sin(angle) * 34;
                const cardStyle: ProjectCardStyle = {
                  left: `${left}%`,
                  top: `${top}%`,
                  transform: `translate3d(-50%, -50%, ${isActive ? 24 : 0}px) scale(${isActive ? 1.08 : 0.92})`,
                  zIndex: isActive ? 3 : 2,
                  opacity: isActive ? 1 : 0.82,
                  "--project-accent": item.accentColor,
                  "--project-glow": item.accentGlow,
                };

                return (
                  <article
                    key={item.id}
                    className="project-carousel-card"
                    data-active={isActive}
                    role="group"
                    aria-label={`Project ${index + 1} of ${length}: ${item.title}`}
                    aria-roledescription="slide"
                    aria-current={isActive ? "true" : undefined}
                    style={cardStyle}
                    onMouseEnter={() => {
                      if (!isActive && !isTouch) {
                        selectProject(index);
                      }
                    }}
                  >
                    {!isActive && (
                      <button
                        type="button"
                        className="project-carousel-card-select"
                        aria-label={`Show ${item.title}`}
                        onClick={() => selectProject(index)}
                      />
                    )}
                    <div className="project-carousel-card-top">
                      <span>{item.index} / 0{SITE.projects.length}</span>
                      <span>{item.subtitle}</span>
                    </div>
                    <div className="project-carousel-art">
                      <div className={`project-carousel-echo project-carousel-echo-${item.id}`}>
                        <span>{item.index}</span>
                        <strong>{item.title}</strong>
                        <div aria-hidden="true">
                          {item.tech.slice(0, 4).map((tech) => (
                            <i key={tech}>{tech}</i>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="project-carousel-card-bottom">
                      <strong>{item.title}</strong>
                      <span>{item.status}</span>
                    </div>
                    <div className="project-hover-id-card" aria-hidden="true">
                      <div className="project-hover-id-heading">
                        <span>PROJECT ID CARD</span>
                        <span>{item.index} / 0{length}</span>
                      </div>
                      <div className="project-hover-id-main">
                        <span>{item.subtitle}</span>
                        <strong>{item.title}</strong>
                        <p>{item.description}</p>
                        <ul>
                          {item.features.slice(0, 3).map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="project-hover-id-meta">
                        <span>{item.role}</span>
                        <span>{item.tech.slice(0, 4).join(" · ")}</span>
                      </div>
                      <div className="project-hover-barcode">
                        <span>{item.id.toUpperCase()}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
              <div className="project-orbit-core" aria-hidden="true">
                <span>BUILD</span>
                <strong>03</strong>
                <small>PROJECTS</small>
              </div>
            </div>

            <div className="project-carousel-controls">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => selectProject(activeIndex - 1)}
              >
                ←
              </button>
              <div role="group" aria-label="Choose a project">
                {SITE.projects.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    onClick={() => selectProject(index)}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => selectProject(activeIndex + 1)}
              >
                →
              </button>
            </div>
            <p className="project-carousel-instruction">
              {isTouch
                ? "SWIPE, SCROLL OR TAP TO EXPLORE"
                : "DRAG, SCROLL OR USE ARROW KEYS"}
            </p>
          </div>

          <article
            className="project-showcase-details"
            data-work-reveal
            style={
              {
                "--project-accent": project.accentColor,
                "--project-glow": project.accentGlow,
              } as React.CSSProperties
            }
          >
            <span className="page-kicker">{project.subtitle}</span>
            <h3 aria-live="polite">{project.title}</h3>
            <p className="project-showcase-description">{project.description}</p>
            <p className="project-showcase-role">{project.role}</p>

            <div className="project-showcase-live-preview">
              <ProjectVisualPreview project={project} />
            </div>

            <div className="project-showcase-features">
              <span className="page-kicker">WHAT IT DOES</span>
              <ul>
                {project.features.slice(0, 4).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-showcase-tech" aria-label="Project technologies">
              {project.tech.map((tech) => {
                const technology = TECHNOLOGIES.find(
                  (entry) => entry.name === tech
                );
                return (
                  <button
                    key={tech}
                    type="button"
                    onMouseEnter={() =>
                      onSelectTechnology(technology?.id ?? null)
                    }
                    onFocus={() =>
                      onSelectTechnology(technology?.id ?? null)
                    }
                    onClick={() => {
                      onSelectTechnology(technology?.id ?? null);
                      scrollToTarget("#stack");
                    }}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>

            <div className="project-showcase-actions">
              <PillButton onClick={() => onSelectProject(project)}>
                READ THE CASE STUDY <span aria-hidden="true">↗</span>
              </PillButton>
              {project.githubUrl && (
                <PillButton
                  variant="ghost"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GITHUB ↗
                </PillButton>
              )}
            </div>
          </article>
        </div>

        <div className="project-showcase-index" aria-live="polite">
          <span>{project.index}</span>
          <span className="project-showcase-index-rule" />
          <span>{project.title}</span>
        </div>

        <div className="sr-only" aria-live="polite">
          Project {activeIndex + 1} of {SITE.projects.length}: {project.title}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChromeHeading } from "./ChromeHeading";
import { PillButton } from "./PillButton";
import {
  PROJECT_JOURNEYS,
  TECHNOLOGIES,
  type ProjectId,
  type TechnologyEntry,
} from "./portfolioExperience";
import { SITE } from "./site";
import { scrollToTarget } from "./scroll";

gsap.registerPlugin(ScrollTrigger);

interface ProjectJourneySectionProps {
  selectedProjectId: ProjectId | null;
  selectedTechnologyId: string | null;
  reducedMotion: boolean;
  onSelectProject: (projectId: ProjectId) => void;
  onSelectTechnology: (technologyId: string) => void;
  onExploreProject: (projectId: ProjectId) => void;
}

function JourneyPreview({ projectId }: { projectId: ProjectId }) {
  if (projectId === "smriti-saarthi") {
    return (
      <div className="journey-preview-care" aria-hidden="true">
        <div className="journey-preview-topline">
          <span>SMRITI SAARTHI</span>
          <span>CARE SPACE</span>
        </div>
        <div className="journey-preview-memory">
          <span>MEMORY</span>
          <span>REMINDERS</span>
          <span>CARE TEAM</span>
        </div>
        <div className="journey-preview-orbit">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  if (projectId === "dataprobe") {
    return (
      <div className="journey-preview-data" aria-hidden="true">
        <span className="journey-preview-file">CSV FILE</span>
        <span className="journey-preview-arrow">→</span>
        <span className="journey-preview-scan">QUALITY CHECK</span>
        <span className="journey-preview-arrow">→</span>
        <span className="journey-preview-report">REVIEW REPORT</span>
      </div>
    );
  }

  return (
    <div className="journey-preview-calc" aria-hidden="true">
      <span className="journey-preview-calc-label">EXPRESSION ENGINE</span>
      <span className="journey-preview-calc-symbols">
        + &nbsp; − &nbsp; × &nbsp; ÷
      </span>
      <span className="journey-preview-calc-status">VALIDATED INPUT</span>
    </div>
  );
}

function normalizeTechnologyId(name: string) {
  if (name === "HTML") return "html5";
  if (name === "CSS") return "css3";
  return name.toLowerCase().replace(/\s+/g, "-");
}

function TechnologyToken({
  technology,
  selected,
  onSelect,
}: {
  technology: TechnologyEntry;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`Highlight ${technology.name} in the technology universe`}
      onClick={onSelect}
      className={`journey-tech-token ${
        selected ? "journey-tech-token-selected" : ""
      }`}
    >
      {technology.icon ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="journey-tech-token-icon"
          style={{ color: `#${technology.icon.hex}` }}
        >
          <path fill="currentColor" d={technology.icon.path} />
        </svg>
      ) : (
        <img
          aria-hidden="true"
          src={technology.logoSrc}
          alt=""
          width="20"
          height="20"
          loading="lazy"
          decoding="async"
          className="journey-tech-token-icon"
        />
      )}
      <span>{technology.name}</span>
    </button>
  );
}

export function ProjectJourneySection({
  selectedProjectId,
  selectedTechnologyId,
  reducedMotion,
  onSelectProject,
  onSelectTechnology,
  onExploreProject,
}: ProjectJourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [activeStageId, setActiveStageId] = useState<string | null>(null);

  const journeys = useMemo(
    () =>
      PROJECT_JOURNEYS.flatMap((journey) => {
        const project = SITE.projects.find(
          (siteProject) => siteProject.id === journey.projectId
        );
        if (!project) return [];
        return [
          {
            ...journey,
            project,
            technologies: project.tech.flatMap((name) => {
              const technology = TECHNOLOGIES.find(
                (entry) => entry.id === normalizeTechnologyId(name)
              );
              return technology ? [technology] : [];
            }),
          },
        ];
      }),
    []
  );

  useEffect(() => {
    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.utils
          .toArray<HTMLElement>("[data-journey-reveal]")
          .forEach((element) => {
            gsap.fromTo(
              element,
              { y: 30, rotationX: 4, opacity: 0, transformPerspective: 950 },
              {
                y: 0,
                rotationX: 0,
                opacity: 1,
                duration: 0.7,
                ease: "power3.out",
                onComplete: () =>
                  gsap.set(element, { clearProps: "transform" }),
                scrollTrigger: {
                  trigger: element,
                  start: "top 84%",
                  once: true,
                },
              }
            );
          });
      }

      if (progressRef.current && timelineRef.current) {
        gsap.to(progressRef.current, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 58%",
            end: "bottom 58%",
            scrub: 0.35,
          },
        });
      }

      gsap.utils
        .toArray<HTMLElement>("[data-journey-stage]")
        .forEach((stage) => {
          const activateStage = () =>
            setActiveStageId(stage.dataset.journeyStage ?? null);
          ScrollTrigger.create({
            trigger: stage,
            start: "top 62%",
            end: "bottom 38%",
            onEnter: activateStage,
            onEnterBack: activateStage,
          });
        });
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion, journeys]);

  const handleSelectProject = (projectId: ProjectId, targetId?: string) => {
    onSelectProject(projectId);
    if (targetId) scrollToTarget(`#${targetId}`);
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="journey-section relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="journey-section-light" />
      <div className="relative mx-auto max-w-6xl">
        <header
          data-journey-reveal
          className="journey-heading mx-auto max-w-3xl text-center"
        >
          <span className="page-kicker">PROJECT JOURNEYS · UNDATED STORIES</span>
          <ChromeHeading
            as="h2"
            className="mt-3 text-4xl sm:text-5xl md:text-6xl"
          >
            <span id="journey-heading">THE JOURNEY OF BUILDING.</span>
          </ChromeHeading>
          <p className="mt-4 text-sm leading-7 text-[#625c67] sm:text-base">
            Every project starts with a question. Here&apos;s how some of mine
            came to life.
          </p>
          <p className="mt-2 text-xs font-semibold tracking-wide text-[#79737e]">
            Narrative milestones, not dated history.
          </p>
        </header>

        <div
          className="journey-project-selector mt-8 flex flex-wrap justify-center gap-3"
          role="group"
          aria-label="Choose a project to highlight in the journey"
        >
          {journeys.map(({ project }) => (
            <button
              key={project.id}
              type="button"
              aria-pressed={project.id === selectedProjectId}
              onClick={() =>
                handleSelectProject(project.id, `journey-project-${project.id}`)
              }
              className={`journey-project-switch ${
                project.id === selectedProjectId
                  ? "journey-project-switch-selected"
                  : ""
              }`}
            >
              <span className="journey-project-index">{project.index}</span>
              <span>{project.title}</span>
            </button>
          ))}
        </div>

        <div ref={timelineRef} className="journey-timeline mt-10">
          <span aria-hidden="true" className="journey-timeline-path" />
          <span
            ref={progressRef}
            aria-hidden="true"
            className="journey-timeline-progress"
          />

          {journeys.map(({ project, stages, technologies }) => {
            const isSelected = project.id === selectedProjectId;
            const isTechnologyMatch =
              selectedTechnologyId !== null &&
              technologies.some(
                (technology) => technology.id === selectedTechnologyId
              );

            return (
              <article
                key={project.id}
                id={`journey-project-${project.id}`}
                data-journey-project={project.id}
                data-selected={isSelected}
                data-technology-match={isTechnologyMatch}
                className="journey-project-group"
              >
                <header className="journey-project-intro" data-journey-reveal>
                  <div className="journey-project-copy">
                    <span className="journey-project-eyebrow">
                      {project.index} / PROJECT JOURNEY
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div
                      className="journey-project-technologies"
                      aria-label={`${project.title} technologies`}
                    >
                      {technologies.map((technology) => (
                        <TechnologyToken
                          key={technology.id}
                          technology={technology}
                          selected={selectedTechnologyId === technology.id}
                          onSelect={() => onSelectTechnology(technology.id)}
                        />
                      ))}
                    </div>
                    <PillButton
                      className="mt-5"
                      onClick={() => onExploreProject(project.id)}
                    >
                      EXPLORE PROJECT DETAILS
                    </PillButton>
                  </div>
                  <div
                    role="img"
                    aria-label={`Illustrative ${project.title} interface preview, not a project screenshot`}
                    className={`journey-project-preview journey-project-preview-${project.id}`}
                  >
                    <JourneyPreview projectId={project.id} />
                    <span className="journey-preview-caption">
                      ILLUSTRATIVE PROJECT PREVIEW
                    </span>
                  </div>
                </header>

                <ol className="journey-stage-list">
                  {stages.map((stage) => {
                    const stageId = `${project.id}-${stage.number}`;
                    const active = activeStageId === stageId;
                    return (
                      <li
                        key={stageId}
                        data-journey-stage={stageId}
                        data-active={active}
                        className="journey-stage-item"
                      >
                        <button
                          type="button"
                          aria-current={active ? "step" : undefined}
                          aria-label={`${project.title}, stage ${stage.number}: ${stage.title}`}
                          onClick={() => {
                            setActiveStageId(stageId);
                            handleSelectProject(
                              project.id,
                              `journey-stage-${stageId}`
                            );
                          }}
                          id={`journey-stage-${stageId}`}
                          className="journey-stage-card"
                        >
                          <span className="journey-stage-node">
                            {stage.number}
                          </span>
                          <span className="journey-stage-copy">
                            <span className="journey-stage-project">
                              {project.title}
                            </span>
                            <span className="journey-stage-title">
                              {stage.title}
                            </span>
                            <span className="journey-stage-description">
                              {stage.description}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="journey-stage-arrow"
                          >
                            ↗
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

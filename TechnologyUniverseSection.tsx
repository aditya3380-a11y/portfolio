import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChromeHeading } from "./ChromeHeading";
import { TECHNOLOGIES, type ProjectId } from "./portfolioExperience";
import { SITE } from "./site";
import { useWebGLSupport } from "./useWebGLSupport";

const SkillsNetworkCanvas = lazy(() => import("./SkillsNetworkCanvas"));

gsap.registerPlugin(ScrollTrigger);

interface TechnologyUniverseSectionProps {
  selectedTechnologyId: string | null;
  reducedMotion: boolean;
  onSelectTechnology: (technologyId: string | null) => void;
  onOpenProject: (projectId: string) => void;
}

const CATEGORY_COLORS = [
  "#b7f36a",
  "#f4f4ed",
  "#ff8a3d",
  "#d8f6a8",
  "#ffb46f",
  "#92c94f",
] as const;

const CATEGORY_CENTERS = [
  { x: 208, y: 138, rx: 120, ry: 58 },
  { x: 765, y: 145, rx: 115, ry: 62 },
  { x: 812, y: 390, rx: 88, ry: 62 },
  { x: 520, y: 505, rx: 112, ry: 44 },
  { x: 185, y: 408, rx: 88, ry: 66 },
  { x: 490, y: 277, rx: 125, ry: 70 },
] as const;

const PROJECT_REFERENCES: Record<string, ProjectId[]> = {
  "Anomaly Detection": ["dataprobe"],
  "Data Analysis": ["dataprobe"],
};

function normalizeTechnologyId(name: string) {
  const aliases: Record<string, string> = {
    C: "c",
    "C++": "cpp",
    HTML: "html5",
    CSS: "css3",
    "VS Code": "vscode",
    "Scikit-learn": "scikit-learn",
    "Gemini API": "gemini-api",
  };
  return aliases[name] ?? name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getProject(projectId: ProjectId) {
  return SITE.projects.find((project) => project.id === projectId);
}

export function TechnologyUniverseSection({
  selectedTechnologyId,
  reducedMotion,
  onSelectTechnology,
  onOpenProject,
}: TechnologyUniverseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedSkillKey, setSelectedSkillKey] = useState<string | null>(null);
  const [hoveredSkillKey, setHoveredSkillKey] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [networkInView, setNetworkInView] = useState(false);
  const webGLSupported = useWebGLSupport();

  const skills = useMemo(
    () =>
      SITE.techStack.flatMap((group, categoryIndex) =>
        group.items.map((name, itemIndex) => {
          const knownTechnology = TECHNOLOGIES.find(
            (technology) => technology.id === normalizeTechnologyId(name)
          );
          const angle =
            (itemIndex / Math.max(group.items.length, 1)) * Math.PI * 2 -
            Math.PI / 2;
          const center = CATEGORY_CENTERS[categoryIndex] ?? CATEGORY_CENTERS[0];
          return {
            key: `${categoryIndex}-${name}`,
            name,
            category: group.category,
            color:
              CATEGORY_COLORS[categoryIndex % CATEGORY_COLORS.length] ??
              CATEGORY_COLORS[0],
            x: center.x + Math.cos(angle) * center.rx,
            y: center.y + Math.sin(angle) * center.ry,
            technology: knownTechnology,
            projectIds:
              knownTechnology?.projectIds ??
              PROJECT_REFERENCES[name] ??
              [],
            status:
              knownTechnology?.status ??
              (group.category === "Learning Now"
                ? "Currently Learning"
                : "Exploring"),
          };
        })
      ),
    []
  );

  const edges = useMemo(() => {
    const edgeKeys = new Set<string>();
    const edgeList: Array<{ from: string; to: string }> = [];
    const addEdge = (from: string, to: string) => {
      if (from === to) return;
      const key = [from, to].sort().join("::");
      if (edgeKeys.has(key)) return;
      edgeKeys.add(key);
      edgeList.push({ from, to });
    };

    for (const group of SITE.techStack) {
      const groupSkills = skills.filter((skill) => skill.category === group.category);
      groupSkills.forEach((skill, index) => {
        const next = groupSkills[index + 1];
        if (next) addEdge(skill.key, next.key);
      });
    }

    for (const project of SITE.projects) {
      const projectSkills = skills.filter((skill) =>
        skill.projectIds.includes(project.id)
      );
      projectSkills.forEach((skill, index) => {
        projectSkills.slice(index + 1).forEach((related) =>
          addEdge(skill.key, related.key)
        );
      });
    }

    return edgeList;
  }, [skills]);

  const activeSkillKey =
    hoveredSkillKey ??
    selectedSkillKey ??
    skills.find((skill) => skill.technology?.id === selectedTechnologyId)?.key ??
    null;
  const activeSkill = skills.find((skill) => skill.key === activeSkillKey);
  const relatedSkillKeys = new Set(
    activeSkill
      ? skills
          .filter(
            (skill) =>
              skill.key === activeSkill.key ||
              skill.category === activeSkill.category ||
              skill.projectIds.some((projectId) =>
                activeSkill.projectIds.includes(projectId)
              )
          )
          .map((skill) => skill.key)
      : []
  );
  const skillsByKey = new Map(skills.map((skill) => [skill.key, skill]));

  useEffect(() => {
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-skills-reveal]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry?.isIntersecting ?? false;
        setNetworkInView(inView);
        if (inView) setHasEntered(true);
      },
      { rootMargin: "160px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleSelectSkill = (skill: (typeof skills)[number]) => {
    const isSelected =
      selectedSkillKey === skill.key ||
      (selectedTechnologyId !== null &&
        selectedTechnologyId === skill.technology?.id);
    const nextKey = isSelected ? null : skill.key;
    setSelectedSkillKey(nextKey);
    onSelectTechnology(nextKey ? skill.technology?.id ?? null : null);
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="technology-heading"
      className="technology-map-section relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <header data-skills-reveal className="skills-graph-heading">
          <div>
            <span className="page-kicker">A MAP OF TOOLS &amp; CONNECTIONS</span>
            <ChromeHeading as="h2" className="mt-3 text-4xl sm:text-5xl md:text-6xl">
              <span id="technology-heading">SKILLS, AND WHAT LINKS THEM.</span>
            </ChromeHeading>
          </div>
          <p>
            Select a node to explore a technology and the projects connected
            to it. These are tools I’m learning or building with—not proficiency
            scores.
          </p>
        </header>

        <div className="skills-network-panel" data-skills-reveal>
          <div className="skills-network-legend" role="group" aria-label="Filter skills by category">
            {SITE.techStack.map((group, index) => {
              const active = selectedCategory === group.category;
              return (
                <button
                  key={group.category}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedCategory(active ? null : group.category)
                  }
                >
                  <span style={{ backgroundColor: CATEGORY_COLORS[index] }} />
                  {group.category}
                </button>
              );
            })}
          </div>

          <div className="skills-network-scroll">
            {webGLSupported && hasEntered ? (
              <div className="skills-network-canvas">
                <Suspense
                  fallback={
                    <div className="skills-network-loading" role="status">
                      Connecting the skills map…
                    </div>
                  }
                >
                  <SkillsNetworkCanvas
                    nodes={skills}
                    edges={edges}
                    selectedCategory={selectedCategory}
                    activeNodeKey={activeSkill?.key ?? null}
                    relatedNodeKeys={relatedSkillKeys}
                    reducedMotion={reducedMotion}
                    inView={networkInView}
                    onHoverNode={(nodeKey) => setHoveredSkillKey(nodeKey)}
                    onSelectNode={(nodeKey) => {
                      const skill = skillsByKey.get(nodeKey);
                      if (skill) handleSelectSkill(skill);
                    }}
                  />
                </Suspense>
              </div>
            ) : (
            <svg
              className="skills-network"
              viewBox="0 0 1000 600"
              role="group"
              aria-label="Interactive skills connection graph"
            >
            <g className="skills-network-grid" aria-hidden="true">
              {Array.from({ length: 10 }, (_, index) => (
                <line
                  key={`vertical-${index}`}
                  x1={80 + index * 95}
                  y1="30"
                  x2={80 + index * 95}
                  y2="570"
                />
              ))}
              {Array.from({ length: 6 }, (_, index) => (
                <line
                  key={`horizontal-${index}`}
                  x1="52"
                  y1={70 + index * 90}
                  x2="948"
                  y2={70 + index * 90}
                />
              ))}
            </g>

            <g className="skills-network-edges" aria-hidden="true">
              {edges.map((edge) => {
                const from = skillsByKey.get(edge.from);
                const to = skillsByKey.get(edge.to);
                if (!from || !to) return null;
                const emphasized =
                  !activeSkill || relatedSkillKeys.has(from.key) || relatedSkillKeys.has(to.key);
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    style={{ opacity: emphasized ? 0.52 : 0.1 }}
                  />
                );
              })}
            </g>

            {skills.map((skill, index) => {
              const filtered =
                selectedCategory !== null &&
                skill.category !== selectedCategory;
              const dimmed =
                filtered ||
                (activeSkill !== undefined &&
                  !relatedSkillKeys.has(skill.key));
              const selected =
                selectedSkillKey === skill.key ||
                (selectedTechnologyId !== null &&
                  selectedTechnologyId === skill.technology?.id);

              return (
                <g
                  key={skill.key}
                  className="skills-network-node"
                  role="button"
                  tabIndex={filtered ? -1 : 0}
                  aria-label={`${skill.name}, ${skill.category}, ${skill.status}`}
                  aria-pressed={selected}
                  data-selected={selected}
                  style={{ opacity: dimmed ? 0.22 : 1 }}
                  onMouseEnter={() => setHoveredSkillKey(skill.key)}
                  onMouseLeave={() => setHoveredSkillKey(null)}
                  onFocus={() => setHoveredSkillKey(skill.key)}
                  onBlur={() => setHoveredSkillKey(null)}
                  onClick={() => handleSelectSkill(skill)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleSelectSkill(skill);
                    }
                  }}
                >
                  <circle
                    className="skills-network-node-dot"
                    cx={skill.x}
                    cy={skill.y}
                    r={selected ? 11 : 8}
                    fill={skill.color}
                  />
                  <text
                    x={skill.x + 12}
                    y={skill.y - (index % 2 === 0 ? 9 : -17)}
                    fill={selected ? "#f5f8fc" : "#b5bdc8"}
                  >
                    {skill.name}
                  </text>
                </g>
              );
            })}
            </svg>
            )}
          </div>
          <details className="skills-node-index">
            <summary>Open the accessible skills index</summary>
            <div>
              {SITE.techStack.map((group) => (
                <section key={group.category} aria-label={group.category}>
                  <h3>{group.category}</h3>
                  <div>
                    {skills
                      .filter((skill) => skill.category === group.category)
                      .map((skill) => (
                        <button
                          key={skill.key}
                          type="button"
                          aria-pressed={selectedSkillKey === skill.key}
                          onFocus={() => setHoveredSkillKey(skill.key)}
                          onBlur={() => setHoveredSkillKey(null)}
                          onClick={() => handleSelectSkill(skill)}
                        >
                          {skill.name}
                        </button>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          </details>
          <span className="skills-network-hint">
            DRAG TO ORBIT · HOVER OR SELECT A NODE TO TRACE CONNECTIONS
          </span>
        </div>

        <aside
          className="skills-network-detail"
          aria-live="polite"
          aria-label="Selected skill details"
        >
          {activeSkill ? (
            <>
              <span className="page-kicker">{activeSkill.category}</span>
              <h3>{activeSkill.name}</h3>
              <p>
                {activeSkill.technology?.description ??
                  `${activeSkill.name} is part of my ${activeSkill.category.toLowerCase()} focus.`}
              </p>
              <div className="skills-network-projects">
                <span className="page-kicker">CONNECTED PROJECTS</span>
                {activeSkill.projectIds.length > 0 ? (
                  <div>
                    {activeSkill.projectIds.map((projectId) => {
                      const project = getProject(projectId);
                      return project ? (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => onOpenProject(project.id)}
                        >
                          {project.title} <span aria-hidden="true">↗</span>
                        </button>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <p>
                    {activeSkill.status} · no project link listed yet.
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
              <span className="page-kicker">HOW TO EXPLORE</span>
              <h3>Follow a connection.</h3>
              <p>
                Hover a skill to trace related tools, or select a node to see
                where it appears in the project work.
              </p>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

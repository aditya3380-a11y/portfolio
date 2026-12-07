import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE, type AchievementBadge, type ProjectItem } from "./site";
import { scrollToTarget } from "./scroll";
import { ChromeHeading } from "./ChromeHeading";

gsap.registerPlugin(ScrollTrigger);

interface AchievementsSectionProps {
  reducedMotion: boolean;
  onOpenProjectById: (projectId: string) => void;
}

const BADGE_STYLES: Record<AchievementBadge, string> = {
  Won: "border-orange-200 bg-orange-50 text-orange-800",
  Selected: "border-blue-200 bg-blue-50 text-blue-800",
  Completed: "border-blue-200 bg-blue-50 text-blue-800",
  Participated: "border-blue-200 bg-blue-50 text-blue-800",
  Project: "border-orange-200 bg-orange-50 text-orange-800",
};

export function AchievementsSection({
  reducedMotion,
  onOpenProjectById,
}: AchievementsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-achievement-item]",
        { x: -24, rotationX: 7, opacity: 0, transformPerspective: 900 },
        {
          x: 0,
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

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleLinkedProject = (linkedId: ProjectItem["id"]) => {
    scrollToTarget("#work");
    onOpenProjectById(linkedId);
  };

  return (
    <section
      id="awards"
      ref={sectionRef}
      aria-labelledby="achievements-heading"
      className="relative bg-[#edf5fb] px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="page-kicker">
            MILESTONES &amp; INVOLVEMENT
          </span>
          <ChromeHeading
            as="h2"
            className="mt-2 text-4xl sm:text-5xl md:text-6xl"
          >
            <span id="achievements-heading">ACHIEVEMENTS</span>
          </ChromeHeading>
        </div>

        <ol className="achievement-grid mt-10">
          {SITE.achievements
            .filter((item) => item.id !== "gcp-badges")
            .map((item) => (
              <li
                key={item.id}
                data-achievement-item
                data-achievement-type={item.badge}
                className="achievement-item"
              >
                <div className="achievement-card card-3d glass-card rounded-2xl p-5 transition-colors duration-300 hover:border-[#e6b29f] sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${
                          BADGE_STYLES[item.badge]
                        }`}
                      >
                        {item.badge}
                      </span>
                      <h3 className="text-lg font-extrabold tracking-tight text-[#302835] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#79737e]">
                      {item.meta}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#625c67]">
                    {item.summary}
                  </p>

                  {item.linkedProjectId && (
                    <button
                      type="button"
                      onClick={() => handleLinkedProject(item.linkedProjectId!)}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#b7f36a] transition-colors hover:text-[#ff8a3d]"
                    >
                      <span>OPEN PROJECT DETAILS</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </li>
            ))}
        </ol>
      </div>
    </section>
  );
}

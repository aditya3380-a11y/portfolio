import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "./site";
import { ChromeHeading } from "./ChromeHeading";

gsap.registerPlugin(ScrollTrigger);

interface TechStackSectionProps {
  reducedMotion: boolean;
  isTouch: boolean;
}

export function TechStackSection({
  reducedMotion,
  isTouch,
}: TechStackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-tech-group]",
        { y: 24, rotationX: 8, opacity: 0, transformPerspective: 900 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleTagMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (reducedMotion || isTouch) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.2;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleTagLeave = (e: React.MouseEvent<HTMLSpanElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="relative bg-[#fffaf6] px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="page-kicker">
              TOOLS &amp; FOUNDATIONS
            </span>
            <ChromeHeading
              as="h2"
              className="mt-2 text-4xl sm:text-5xl md:text-6xl"
            >
              <span id="stack-heading">TECH STACK</span>
            </ChromeHeading>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#79737e]">
            CORE LANGUAGES, FRAMEWORKS, DATA TOOLS, AND CURRENT FOCUS AREAS.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE.techStack.map((group) => (
            <div
              key={group.category}
              data-tech-group
              className="card-3d glass-card rounded-[24px] p-6 transition-colors duration-300 hover:border-[#dfb4a5]"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#ff8a3d]">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    onMouseMove={handleTagMove}
                    onMouseLeave={handleTagLeave}
                    className="inline-flex items-center rounded-full border border-[#d8e4ed] bg-[#f2f8fc] px-4 py-2 text-xs font-semibold tracking-wide text-[#625c67] transition-all duration-200 hover:border-[#8bb7da] hover:bg-[#eaf4fb]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

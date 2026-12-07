import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "./site";
import { scrollToTarget } from "./scroll";
import { PillButton } from "./PillButton";

gsap.registerPlugin(ScrollTrigger);

const HeroArtwork = lazy(() =>
  import("./HeroArtwork").then((module) => ({
    default: module.HeroArtwork,
  }))
);

interface HeroSectionProps {
  reducedMotion: boolean;
}

export function HeroSection({
  reducedMotion,
}: HeroSectionProps) {
  const { hero } = SITE;
  const sectionRef = useRef<HTMLElement>(null);
  const [activePrompt, setActivePrompt] = useState(0);
  const prompts = [
    {
      label: "What am I building?",
      answer: SITE.projects.map((project) => project.title).join(" · "),
    },
    {
      label: "What am I learning?",
      answer: SITE.about.currently.join(" · "),
    },
    {
      label: "Where do I study?",
      answer: "B.Tech CSE (Data Science) · GTBIT, GGSIPU",
    },
  ];

  useEffect(() => {
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
      gsap.to("[data-hero-visual]", {
        y: 54,
        scale: 1.035,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  const handleScroll = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();
    scrollToTarget(target);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="hero-portrait-section relative min-h-[88svh] overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div className="hero-artwork-layer" data-hero-visual aria-hidden="true">
        <Suspense fallback={<div className="hero-artwork-fallback" />}>
          <HeroArtwork reducedMotion={reducedMotion} />
        </Suspense>
      </div>
      <div className="hero-portrait-wash" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="hero-intro-content relative z-10 max-w-4xl">
          <p data-hero-reveal className="page-kicker flex items-center gap-2.5">
            <span className="h-[2px] w-7 rounded-full bg-[#b7f36a]" />
            {hero.brandMark} · FIRST-YEAR CSE (DATA SCIENCE)
          </p>
          <h1
            id="hero-heading"
            data-hero-reveal
            className="text-depth mt-6 max-w-3xl text-[clamp(3rem,5.1vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.075em] text-[#f7f7f2]"
          >
            {hero.titlePrimary}
            <br />
            <span className="accent-text">{hero.titleAccent}</span>
          </h1>
          <p data-hero-reveal className="mt-6 max-w-xl text-base leading-7 text-[#c2c7ba] sm:text-lg sm:leading-8">
            {hero.taglinePrimary} {hero.taglineSecondary}
          </p>

          <div className="hero-prompt" data-hero-reveal>
            <div className="hero-prompt-label">
              <span>PROMPT</span>
              <span>Hover or choose a question</span>
            </div>
            <p aria-live="polite">{prompts[activePrompt]?.answer}</p>
            <div className="hero-prompt-options" role="group" aria-label="About Aditya">
              {prompts.map((prompt, index) => (
                <button
                  key={prompt.label}
                  type="button"
                  aria-pressed={activePrompt === index}
                  onMouseEnter={() => setActivePrompt(index)}
                  onFocus={() => setActivePrompt(index)}
                  onClick={() => setActivePrompt(index)}
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>

          <div data-hero-reveal className="mt-8 flex flex-wrap gap-3">
            <PillButton
              href={hero.primaryCta.href}
              onClick={(event) => handleScroll(event, hero.primaryCta.href)}
            >
              {hero.primaryCta.label}
              <span aria-hidden="true">↗</span>
            </PillButton>
            <PillButton
              variant="ghost"
              href={hero.secondaryCta.href}
              onClick={(event) => handleScroll(event, hero.secondaryCta.href)}
            >
              {hero.secondaryCta.label}
              <span aria-hidden="true">↓</span>
            </PillButton>
          </div>

          <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#9ba18e]">
            <span className="mr-1 uppercase tracking-[0.12em]">Currently exploring</span>
            {["AI", "Data Science", "Creative Technology"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#363a2e] bg-[#141710]/85 px-3 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside
          className="hero-builder-panel"
          data-hero-reveal
          aria-label="Project build graph"
        >
          <div className="hero-builder-header">
            <span><i aria-hidden="true" /> PROJECT GRAPH</span>
            <span>03 NODES · LIVE LINKS</span>
          </div>
          <div className="hero-builder-code" aria-hidden="true">
            <span><i>01</i> <b>const</b> projects = [</span>
            <span><i>02</i> &nbsp; "AI", "DATA", "WEB"</span>
            <span><i>03</i> ];</span>
          </div>
          <div className="hero-builder-nodes">
            {SITE.projects.map((project, index) => (
              <a
                key={project.id}
                href="#work"
                onClick={(event) => handleScroll(event, "#work")}
                className={`hero-builder-node hero-builder-node-${index + 1}`}
              >
                <span className="hero-builder-node-index">{project.index}</span>
                <span className="hero-builder-node-copy">
                  <strong>{project.title}</strong>
                  <small>{project.tech.slice(0, 2).join(" · ")}</small>
                </span>
                <span className="hero-builder-node-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <div className="hero-builder-footer">
            <span>IDEA → BUILD → ITERATE</span>
            <span>OPEN PROJECTS <b aria-hidden="true">↓</b></span>
          </div>
        </aside>
      </div>
    </section>
  );
}

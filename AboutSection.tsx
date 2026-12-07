import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "./site";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  reducedMotion: boolean;
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-reveal]",
        { y: 28, rotationX: 7, opacity: 0, transformPerspective: 900 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const githubProfile = SITE.contact.socials.find(
    (social) => social.label === "GitHub"
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="about-section relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="about-section-light" />
      <div className="mx-auto max-w-7xl">
        <div className="about-editorial-grid">
          <div className="about-editorial-copy">
            <p className="page-kicker" data-about-reveal>
              THE PERSON BEHIND THE PROJECT
            </p>
            <h2
              id="about-heading"
              data-about-reveal
              className="about-editorial-heading"
            >
              Learning by
              <br />
              <span>building.</span>
            </h2>
            <p className="about-editorial-lede" data-about-reveal>
              {SITE.about.paragraphs[0]}
            </p>
            <div className="about-editorial-body" data-about-reveal>
              {SITE.about.paragraphs.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="about-currently-card" data-about-reveal>
              <div className="about-currently-heading">
                <span className="about-currently-dot" aria-hidden="true" />
                <h3>{SITE.about.currentlyTitle}</h3>
              </div>
              <ul>
                {SITE.about.currently.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5" data-about-reveal>
              {SITE.contact.socials
                .filter((social) => social.label !== "Email")
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#363a2e] bg-[#151812] px-4 py-2.5 text-xs font-bold text-[#f7f7f2] shadow-[0_3px_0_#101018] transition hover:-translate-y-0.5 hover:border-[#b7f36a]"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
            </div>
          </div>

          <aside className="about-profile-card" data-about-reveal>
            <div className="about-profile-photo">
              <img
                src="/images/aditya-pandey.jpg"
                alt="Aditya Pandey"
                className="h-full w-full object-cover object-[50%_38%]"
                width="768"
                height="768"
              />
            </div>
            <div className="about-profile-caption">
              <span className="page-kicker">{SITE.about.brandTag}</span>
              <h3>Aditya Pandey</h3>
              <p>First-year B.Tech CSE-DS · GTBIT, GGSIPU</p>
            </div>
          </aside>
        </div>

        {githubProfile && (
          <a
            href={githubProfile.href}
            target="_blank"
            rel="noopener noreferrer"
            className="card-3d mt-5 flex flex-col gap-5 rounded-3xl border border-[#363a2e] bg-[#151812] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.28)] transition hover:border-[#b7f36a] sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div>
              <p className="page-kicker">TAKE A LOOK AROUND</p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#f7f7f2]">
                Find me on GitHub
              </h3>
              <p className="mt-1 text-sm text-[#c2c7ba]">
                Explore the projects and experiments I’m working on.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-[#b7f36a] px-5 py-3 text-sm font-bold text-white sm:self-auto">
              Visit GitHub <span aria-hidden="true">↗</span>
            </span>
          </a>
        )}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_URL, SITE } from "./site";
import { ChromeHeading } from "./ChromeHeading";
import { PillButton } from "./PillButton";
import { PortfolioQRCode, VisitorExperiencePanel } from "./VisitorExperience";
import { siGithub } from "simple-icons";

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  reducedMotion: boolean;
}

export function ContactSection({
  reducedMotion,
}: ContactSectionProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [formStatus, setFormStatus] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-card]",
        { y: 30, rotationX: 9, opacity: 0, transformPerspective: 950 },
        {
          y: 0,
          rotationX: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.contact.email);
      setCopyStatus("success");
    } catch {
      let copied = false;
      try {
        const input = document.createElement("input");
        input.value = SITE.contact.email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        copied = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        copied = false;
      }
      setCopyStatus(copied ? "success" : "error");
    }
    window.setTimeout(() => setCopyStatus("idle"), 2600);
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const sender = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !sender || !message) {
      setFormStatus("Please complete each field before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name}\nEmail: ${sender}`
    );
    setFormStatus("Opening your email app with the message ready to send.");
    window.location.href = `mailto:${SITE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="contact-section relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="contact-orbit contact-orbit-one" aria-hidden="true" />
      <div className="contact-orbit contact-orbit-two" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <header className="contact-heading mx-auto max-w-4xl text-center">
          <span className="page-kicker">OPEN TO IDEAS, COLLABORATION &amp; GOOD QUESTIONS</span>
          <ChromeHeading
            as="h2"
            className="mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span id="contact-heading">{SITE.contact.heading}</span>
          </ChromeHeading>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed sm:text-base">
            {SITE.contact.supporting}
          </p>
        </header>

        <div className="contact-experience-grid mt-12">
          <div data-contact-card className="contact-main-card card-3d">
            <span className="contact-card-index">01 / START A CONVERSATION</span>
            <h3>Let’s make something thoughtful.</h3>
            <p>
              I’m interested in learning alongside people who enjoy turning
              curious ideas into useful things.
            </p>

            <div className="contact-actions">
              <PillButton href={`mailto:${SITE.contact.email}`}>
                {SITE.contact.ctaLabel} <span aria-hidden="true">↗</span>
              </PillButton>
              <PillButton variant="ghost" onClick={handleCopyEmail}>
                {copyStatus === "success" ? "EMAIL COPIED ✓" : "COPY EMAIL"}
              </PillButton>
              {RESUME_URL && (
                <PillButton
                  variant="ghost"
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  RESUME ↗
                </PillButton>
              )}
            </div>
            <p aria-live="polite" className="contact-copy-status">
              {copyStatus === "success"
                ? `Copied ${SITE.contact.email} to clipboard.`
                : copyStatus === "error"
                  ? "Could not copy automatically. Please select the email address."
                  : SITE.contact.email}
            </p>
          </div>

          <aside data-contact-card className="contact-side-card">
            <span className="contact-card-index">02 / FIND ME ELSEWHERE</span>
            <div className="contact-social-list">
              {SITE.contact.socials.map((social) => {
                const icon =
                  social.label === "GitHub"
                    ? siGithub
                    : null;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="contact-social-link"
                  >
                    <span className="contact-social-icon" aria-hidden="true">
                      {icon ? (
                        <svg viewBox="0 0 24 24">
                          <path fill="currentColor" d={icon.path} />
                        </svg>
                      ) : social.label === "LinkedIn" ? (
                        <span className="contact-linkedin-mark">in</span>
                      ) : social.label === "LeetCode" ? (
                        <span className="contact-leetcode-mark">LC</span>
                      ) : (
                        <svg viewBox="0 0 24 24">
                          <path
                            d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.7"
                          />
                        </svg>
                      )}
                    </span>
                    <span>
                      <strong>{social.label}</strong>
                      <small>{social.handle}</small>
                    </span>
                    <span className="contact-social-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>
            <div className="contact-qr-deferred">
              <PortfolioQRCode />
              <div>
                <span className="page-kicker">PORTFOLIO QR</span>
                <p>Scan to open this portfolio at its current address.</p>
              </div>
            </div>
          </aside>
        </div>

        <div data-contact-card className="contact-presence-card mt-6">
          <VisitorExperiencePanel />
        </div>

        <form
          data-contact-card
          className="contact-form-card mt-6"
          onSubmit={handleContactSubmit}
        >
          <div>
            <span className="contact-card-index">03 / WRITE A MESSAGE</span>
            <h3>Have something in mind?</h3>
            <p>
              Fill this in and your email app will open with the message
              addressed to me. Nothing is sent to a third-party form service.
            </p>
          </div>
          <div className="contact-form-fields">
            <label>
              <span>Your name</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Your email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>
            <label className="contact-form-message">
              <span>Message</span>
              <textarea name="message" rows={4} required />
            </label>
            <div className="contact-form-submit">
              <button type="submit">
                PREPARE EMAIL <span aria-hidden="true">↗</span>
              </button>
              <p className="contact-copy-status" role="status" aria-live="polite">
                {formStatus}
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

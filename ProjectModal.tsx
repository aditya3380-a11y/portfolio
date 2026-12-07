import { useEffect, useRef } from "react";
import type { ProjectItem } from "./site";
import { PillButton } from "./PillButton";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#251f2b]/35 px-4 py-6 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#d8e4ed] bg-white p-6 shadow-[0_24px_70px_rgba(37,31,43,0.2)] sm:p-8"
        style={{
          borderColor: `${project.accentColor}44`,
          boxShadow: "0 24px 70px rgba(37, 31, 43, 0.2)",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className="text-xs font-bold uppercase tracking-[0.26em]"
              style={{ color: project.accentColor }}
            >
              {project.index} / {project.subtitle}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1 text-3xl font-extrabold tracking-tight text-[#251f2b] sm:text-4xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="cursor-pointer rounded-full border border-[#d8e4ed] bg-[#f2f8fc] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#625c67] transition-colors hover:border-[#8bb7da] hover:bg-[#eaf4fb]"
          >
            ESC
          </button>
        </div>

        <p className="mt-4 text-base leading-relaxed text-[#625c67]">
          {project.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-[#d8e4ed] bg-[#f2f8fc] p-4">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#79737e]">
              ROLE
            </span>
            <span className="mt-1 block text-sm font-semibold text-[#302835]">
              {project.role}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#79737e]">
              STATUS
            </span>
            <span className="mt-1 block text-sm font-semibold text-[#302835]">
              {project.status}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#79737e]">
            KEY CAPABILITIES
          </h4>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-xl border border-[#d8e4ed] bg-white px-3.5 py-2.5 text-sm text-[#514a57]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#79737e]">
            TECH STACK
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#d8e4ed] bg-[#f2f8fc] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#625c67]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8e4ed] pt-5">
          {project.githubUrl ? (
            <PillButton
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              VIEW ON GITHUB ↗
            </PillButton>
          ) : (
            <span className="text-xs font-semibold text-[#79737e]">
              Repository link available upon request
            </span>
          )}
          <PillButton variant="ghost" onClick={onClose}>
            CLOSE
          </PillButton>
        </div>
      </div>
    </div>
  );
}

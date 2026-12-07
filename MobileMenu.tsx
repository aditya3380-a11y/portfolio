import { useEffect, useRef } from "react";
import { SITE } from "./site";
import { scrollToTarget } from "./scroll";

interface MobileMenuProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
}

export function MobileMenu({ open, activeSection, onClose }: MobileMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-nav-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#faf7f5]/98 px-6 py-6 backdrop-blur-2xl lg:hidden"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#79737e]">
          {SITE.hero.brandMark}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-full border border-[#ded7e2] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#322b38]"
        >
          CLOSE
        </button>
      </div>

      <nav aria-label="Mobile links">
        <ul className="max-h-[72svh] overflow-y-auto flex flex-col items-center gap-3">
          {SITE.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    scrollToTarget(item.href);
                  }}
                  className={`chrome-text text-[clamp(1.7rem,5vh,2.7rem)] font-extrabold tracking-tight transition-opacity ${
                    isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex flex-col items-center gap-2 text-center text-xs tracking-[0.08em] text-[#79737e]">
        <span>{SITE.footer.name}</span>
        <span>{SITE.contact.email}</span>
      </div>
    </div>
  );
}

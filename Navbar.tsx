import { useEffect, useState } from "react";
import { SITE } from "./site";
import { scrollToTarget } from "./scroll";
import { cn } from "./cn";

interface NavbarProps {
  activeSection: string;
  onOpenMobileMenu: () => void;
  mobileMenuOpen: boolean;
}

export function Navbar({
  activeSection,
  onOpenMobileMenu,
  mobileMenuOpen,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.55);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <header
      className="portfolio-navbar fixed inset-x-0 top-0 z-50 transition-all duration-300"
    >
      {/* Desktop Spread Navigation (matches reference screenshot at top) */}
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto hidden w-full items-center justify-between gap-5 border-b border-[#e9e2e8] bg-white/90 px-6 py-4 shadow-[0_12px_36px_rgba(52,37,61,0.08)] backdrop-blur-xl transition-all duration-300 lg:flex lg:px-10",
          scrolled && "portfolio-navbar-scrolled"
        )}
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="portfolio-brand text-sm font-extrabold tracking-tight text-[#251f2b]"
        >
          {SITE.footer.name}
          <span aria-hidden="true"> /</span>
        </a>
        <ul
          className={cn(
            "flex items-center",
            "gap-1.5"
          )}
        >
          {SITE.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  data-active={isActive}
                  className={cn(
                    "nav-link-underline whitespace-nowrap rounded-full px-2 py-2 text-[0.66rem] font-bold tracking-wide transition-colors duration-200 xl:px-2.5 xl:text-xs",
                    isActive
                      ? "bg-[#eaf4fb] text-[#1c609d]"
                      : "text-[#716a76] hover:bg-[#fff3ec] hover:text-[#d85530]"
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <span className="portfolio-nav-status hidden items-center gap-2 font-mono text-[0.65rem] font-semibold text-[#625c67] xl:inline-flex">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#39a875]" />
          STUDENT · BUILDER
        </span>
      </nav>

      {/* Mobile Navigation Bar (Pill Menu Button) */}
      <div className="portfolio-mobile-nav mx-auto flex w-full items-center justify-between border-b border-[#e9e2e8] bg-white/90 px-4 py-3 shadow-[0_12px_36px_rgba(52,37,61,0.08)] backdrop-blur-xl lg:hidden">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="portfolio-brand text-sm font-extrabold tracking-tight text-[#251f2b]"
        >
          {SITE.hero.brandMark}
        </a>
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-overlay"
          aria-label="Open navigation menu"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#d8e4ed] bg-[#f2f8fc] px-4 py-2.5 text-xs font-bold text-[#322b38] transition-colors hover:border-[#8bb7da]"
        >
          <span>MENU</span>
          <span aria-hidden="true" className="flex flex-col gap-1">
            <span className="block h-[1.5px] w-4 bg-[#322b38]" />
            <span className="block h-[1.5px] w-3 bg-[#f36a3d]" />
          </span>
        </button>
      </div>
    </header>
  );
}

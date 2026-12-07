import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

function handleMagneticMove(event: React.PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const x = Math.max(
    -5,
    Math.min(5, (event.clientX - bounds.left - bounds.width / 2) * 0.08)
  );
  const y = Math.max(
    -4,
    Math.min(4, (event.clientY - bounds.top - bounds.height / 2) * 0.08)
  );
  event.currentTarget.style.setProperty("--magnetic-x", `${x.toFixed(1)}px`);
  event.currentTarget.style.setProperty("--magnetic-y", `${y.toFixed(1)}px`);
}

function resetMagneticPosition(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--magnetic-x");
  event.currentTarget.style.removeProperty("--magnetic-y");
}

interface BaseProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function PillButton(props: ButtonProps | AnchorProps) {
  const { children, className, variant = "primary", ...rest } = props;

  const baseStyles =
    variant === "primary"
      ? "pill-cta inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold cursor-pointer"
      : "inline-flex items-center justify-center gap-2 rounded-full border border-[#d8e4ed] bg-white px-6 py-3 text-sm font-bold text-[#322b38] shadow-sm transition-all duration-300 hover:border-[#8bb7da] hover:bg-[#f2f8fc] cursor-pointer";

  if ("href" in props && props.href !== undefined) {
    const anchorRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        className={cn(baseStyles, className, "magnetic-cta")}
        data-cursor="interactive"
        onPointerMove={handleMagneticMove}
        onPointerLeave={resetMagneticPosition}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type="button"
      className={cn(baseStyles, className, "magnetic-cta")}
      data-cursor="interactive"
      onPointerMove={handleMagneticMove}
      onPointerLeave={resetMagneticPosition}
      {...buttonRest}
    >
      {children}
    </button>
  );
}

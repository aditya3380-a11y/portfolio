import type { ElementType, ReactNode } from "react";
import { cn } from "./cn";

interface ChromeHeadingProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

export function ChromeHeading({
  as: Tag = "h2",
  children,
  className,
}: ChromeHeadingProps) {
  return (
    <Tag
      className={cn(
        "chrome-text font-extrabold tracking-[-0.045em] leading-[1.02]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

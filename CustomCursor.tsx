import { useEffect, useRef } from "react";

interface CustomCursorProps {
  disabled: boolean;
}

export function CustomCursor({ disabled }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) return;

    const pointer = { x: -40, y: -40 };
    const ring = { x: -40, y: -40 };
    let frame = 0;
    document.documentElement.dataset.customCursor = "true";

    const onMove = (event: MouseEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      ringRef.current?.classList.add("is-visible");
      dotRef.current?.classList.add("is-visible");

      const target = event.target as HTMLElement | null;
      ringRef.current?.classList.toggle(
        "is-interactive",
        Boolean(
          target?.closest(
            "a, button, [role='button'], [data-cursor='interactive']"
          )
        )
      );
    };

    const onLeave = () => {
      ringRef.current?.classList.remove("is-visible", "is-interactive");
      dotRef.current?.classList.remove("is-visible");
    };

    const followPointer = () => {
      ring.x += (pointer.x - ring.x) * 0.18;
      ring.y += (pointer.y - ring.y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(followPointer);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(followPointer);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      delete document.documentElement.dataset.customCursor;
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1300]">
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}

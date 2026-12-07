import { useEffect, useState } from "react";
import { SITE } from "./site";

interface LoadingScreenProps {
  ready: boolean;
  onComplete: () => void;
  reducedMotion: boolean;
}

export function LoadingScreen({
  ready,
  onComplete,
  reducedMotion,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(reducedMotion ? 100 : 12);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (ready) {
          return prev >= 100 ? 100 : Math.min(100, prev + 16);
        }
        return prev >= 88 ? 88 : prev + 7;
      });
    }, 45);

    return () => window.clearInterval(interval);
  }, [ready, reducedMotion, onComplete]);

  useEffect(() => {
    if (reducedMotion || progress < 100) return;

    const timer = window.setTimeout(() => {
      setExiting(true);
      const finish = window.setTimeout(onComplete, 420);
      return () => window.clearTimeout(finish);
    }, 120);

    return () => window.clearTimeout(timer);
  }, [progress, reducedMotion, onComplete]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center gap-5">
        <span className="text-xs font-semibold uppercase tracking-[0.38em] text-[#8d8d98]">
          {SITE.hero.brandMark}
        </span>
        <div className="chrome-text text-3xl font-black tracking-[0.14em] sm:text-4xl">
          {progress}%
        </div>
        <div className="h-[3px] w-44 overflow-hidden rounded-full bg-[#e8e2df]">
          <div
            className="h-full rounded-full bg-[#ff8a3d] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";

export interface DeviceProfile {
  isMobile: boolean;
  isTouch: boolean;
  isLowPower: boolean;
  maxDpr: number;
}

export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(() => {
    if (typeof window === "undefined") {
      return { isMobile: false, isTouch: false, isLowPower: false, maxDpr: 1.5 };
    }
    const isMobile = window.innerWidth < 768;
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const cores = navigator.hardwareConcurrency ?? 8;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const isLowPower = cores <= 2 || mem <= 2;

    return {
      isMobile,
      isTouch,
      isLowPower,
      maxDpr: isMobile ? 1.25 : 1.5,
    };
  });

  useEffect(() => {
    const update = () => {
      const isMobile = window.innerWidth < 768;
      const isTouch =
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window;
      const cores = navigator.hardwareConcurrency ?? 8;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      const isLowPower = cores <= 2 || mem <= 2;

      setProfile({
        isMobile,
        isTouch,
        isLowPower,
        maxDpr: isMobile ? 1.25 : 1.5,
      });
    };

    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return profile;
}

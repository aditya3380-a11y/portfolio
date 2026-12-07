import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const SESSION_KEY = "aditya-portfolio-local-visit-counted";
const TOTAL_KEY = "aditya-portfolio-local-visit-total";

type VisitCountState =
  | { status: "loading" }
  | { status: "ready"; total: number }
  | { status: "unavailable" };

function getGreeting(hour: number) {
  if (hour < 12) return "Good morning, explorer.";
  if (hour < 17) return "Good afternoon, explorer.";
  return "Good evening, explorer.";
}

export function LocalClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const time = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  }).format(now);
  const date = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);

  return (
    <div className="local-clock" aria-label="Your local time and date">
      <span className="page-kicker">YOUR LOCAL TIME</span>
      <time dateTime={now.toISOString()}>{time}</time>
      <span className="local-clock-date">{date}</span>
      <span className="local-clock-greeting">{getGreeting(now.getHours())}</span>
    </div>
  );
}

export function LocalVisitorCounter() {
  const [count, setCount] = useState<VisitCountState>({ status: "loading" });

  useEffect(() => {
    try {
      const previousTotal = Number(localStorage.getItem(TOTAL_KEY) ?? "0");
      if (!Number.isSafeInteger(previousTotal) || previousTotal < 0) {
        throw new Error("Stored local visit count is invalid.");
      }

      if (sessionStorage.getItem(SESSION_KEY) === "true") {
        setCount({ status: "ready", total: previousTotal });
        return;
      }

      sessionStorage.setItem(SESSION_KEY, "true");
      const nextTotal = previousTotal + 1;
      localStorage.setItem(TOTAL_KEY, String(nextTotal));
      setCount({ status: "ready", total: nextTotal });
    } catch {
      setCount({ status: "unavailable" });
    }
  }, []);

  return (
    <div
      className="local-visitor-counter"
      role="status"
      aria-live="polite"
      aria-label={
        count.status === "ready"
          ? `Local visit number ${count.total} in this browser`
          : "Local visitor counter status"
      }
    >
      <span className="page-kicker">LOCAL VISITS · THIS BROWSER</span>
      {count.status === "ready" ? (
        <span className="local-visitor-number">
          YOU ARE VISITOR <strong>#{count.total.toLocaleString()}</strong>
        </span>
      ) : count.status === "loading" ? (
        <span className="local-visitor-number">COUNTING THIS SESSION…</span>
      ) : (
        <span className="local-visitor-unavailable">
          Local count unavailable; no visit was recorded.
        </span>
      )}
      <span className="local-visitor-note">
        A private demo stored only in this browser, not a site-wide statistic.
      </span>
    </div>
  );
}

export function VisitorExperiencePanel() {
  return (
    <div className="visitor-experience-panel">
      <LocalClock />
      <LocalVisitorCounter />
    </div>
  );
}

export function PortfolioQRCode() {
  const portfolioUrl = `${window.location.origin}${window.location.pathname}`;

  return (
    <QRCodeSVG
      value={portfolioUrl}
      size={112}
      level="M"
      includeMargin
      title={`QR code linking to ${portfolioUrl}`}
      className="portfolio-qr-code"
    />
  );
}

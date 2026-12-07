import { useId } from "react";

export function WarriorIllustration() {
  const instanceId = useId().replace(/:/g, "");
  const helmetGradientId = `warrior-helmet-${instanceId}`;
  const armorGradientId = `warrior-armor-${instanceId}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 144"
      className="warrior-illustration"
      fill="none"
    >
      <defs>
        <linearGradient id={helmetGradientId} x1="25" y1="20" x2="95" y2="90">
          <stop stopColor="#d0beff" />
          <stop offset="1" stopColor="#7657ad" />
        </linearGradient>
        <linearGradient id={armorGradientId} x1="42" y1="80" x2="91" y2="134">
          <stop stopColor="#39314d" />
          <stop offset="1" stopColor="#151812" />
        </linearGradient>
      </defs>
      <ellipse cx="64" cy="135" rx="40" ry="6" fill="#b69cff" fillOpacity=".18" />
      <path
        d="M37 87 49 75h30l12 12 9 40H28l9-40Z"
        fill={`url(#${armorGradientId})`}
        stroke="#b69cff"
        strokeWidth="3"
      />
      <path d="m55 88 9-9 9 9-9 11-9-11Z" fill="#d7f27c" />
      <path
        d="m33 94-13 22 11 7 17-19M95 94l11 18-11 7-14-17"
        fill="#b69cff"
        stroke="#d4c2ff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M49 120v14H39v-17m40 3v14h10v-17"
        fill="#302944"
        stroke="#b69cff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M43 40c0-18 9-29 21-29s21 11 21 29v15H43V40Z"
        fill={`url(#${helmetGradientId})`}
        stroke="#f4f4ed"
        strokeWidth="3"
      />
      <path d="M40 43h48v10H40z" fill="#d7f27c" />
      <path
        d="M47 48c0-10 7-17 17-17s17 7 17 17v21c0 12-8 20-17 20s-17-8-17-20V48Z"
        fill="#f0d2b4"
        stroke="#f8e6d6"
        strokeWidth="2"
      />
      <circle cx="58" cy="59" r="2.5" fill="#211a2d" />
      <circle cx="70" cy="59" r="2.5" fill="#211a2d" />
      <path
        d="M59 72c3 4 7 4 10 0"
        stroke="#7b577e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="m48 21-8-12-2 17m43-5 9-12 1 17"
        fill="#d7f27c"
        stroke="#b69cff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M100 48v58"
        stroke="#d7f27c"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="m94 49 6-16 6 16"
        fill="#eea8d1"
        stroke="#f4d0e6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m93 61 14 0"
        stroke="#eea8d1"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

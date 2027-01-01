// Line icons for the services section. Stroke colour follows the text colour (pink-brand).
const base = {
  width: 56,
  height: 56,
  viewBox: "0 0 56 56",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function StrategyIcon() {
  return (
    <svg {...base}>
      <circle cx="28" cy="28" r="20" />
      <circle cx="28" cy="28" r="12" />
      <circle cx="28" cy="28" r="4" />
      <path d="M28 8 V2 M48 28 H54" />
      <path d="M40 16 L46 10" />
    </svg>
  );
}

export function BrandingIcon() {
  return (
    <svg {...base}>
      <path d="M28 6 L50 28 L28 50 L6 28 Z" />
      <path d="M28 16 L40 28 L28 40 L16 28 Z" />
      <path d="M28 6 V16 M50 28 H40 M28 50 V40 M6 28 H16" />
    </svg>
  );
}

export function SourcingIcon() {
  return (
    <svg {...base}>
      <path d="M12 44 C12 22 26 12 46 10 C46 30 36 44 12 44 Z" />
      <path d="M12 44 L32 24" />
      <path d="M22 34 H30 M26 30 V38" />
    </svg>
  );
}

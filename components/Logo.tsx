// The Remember mark: a lowercase r with two lighter copies behind it, on the violet app-icon gradient.
// The paths are a copy of the app's mark (projects/pro, resources/views/brand/mark.blade.php): change both together.

export function LogoMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="remember-mark-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#remember-mark-bg)" />
      <g
        transform="translate(32 32) scale(1.22) translate(-32 -32.75)"
        fill="none"
        stroke="#fff"
        strokeWidth={7}
        strokeLinecap="round"
      >
        <g opacity={0.22}>
          <path d="M19 43V22.5M19 34c0-8 5-12 13-11.5" />
        </g>
        <g opacity={0.5}>
          <path d="M25.5 43V22.5M25.5 34c0-8 5-12 13-11.5" />
        </g>
        <path d="M32 43V22.5M32 34c0-8 5-12 13-11.5" />
      </g>
    </svg>
  );
}

export default function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
      <LogoMark className={size === "sm" ? "w-6 h-6" : "w-7 h-7"} />
      <span className={size === "sm" ? "text-base" : "text-lg"}>Remember</span>
    </span>
  );
}

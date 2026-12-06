type IconProps = { className?: string; size?: number };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function InstagramIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function MapPinIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function PhoneIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function MailIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} strokeWidth={2.6} className={className} width={size} height={size}>
      <path d="M7 17L17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function ForkKnifeIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} strokeWidth={2} className={className} width={size} height={size}>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  );
}

export function StarIcon({ className, size = 20 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export function CompassIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} strokeWidth={2} className={className} width={size} height={size}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

export function ChevronUpIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} strokeWidth={2.4} className={className} width={size} height={size}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

export function ChevronDownIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} strokeWidth={2.4} className={className} width={size} height={size}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

/* ---------- Menu category + search icons (V6.1) ---------- */

export function GridIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

export function ClocheIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M3 17h18" />
      <path d="M4 17a8 8 0 0 1 16 0" />
      <path d="M12 9V7" />
      <circle cx="12" cy="6" r="1" />
      <path d="M2 21h20" />
    </svg>
  );
}

export function LeafIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function SandwichIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M3 8.5 12 4l9 4.5" />
      <path d="M4 12h16" />
      <path d="M3 15.5 12 20l9-4.5" />
      <path d="M7 12c1 1.2 2 1.2 3 0s2-1.2 3 0 2 1.2 3 0" />
    </svg>
  );
}

export function PastaIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M4 13h16a8 8 0 0 1-16 0Z" />
      <path d="M8 13c0-2 1-2 1-4M12 13c0-2 1-2 1-4M16 13c0-2 1-2 1-4" />
      <path d="M7 6c1.5-1 3.5-1 5 0" />
    </svg>
  );
}

export function ToastIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M5 8a4 4 0 0 1 2-3.5A5 5 0 0 1 12 3a5 5 0 0 1 5 1.5A4 4 0 0 1 19 8v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z" />
    </svg>
  );
}

export function BreadIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M4 10a8 5 0 0 1 16 0c0 2-1 3-2 4v5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-5c-1-1-2-2-2-4Z" />
      <path d="M9 9l1.5 2M13.5 9 15 11" />
    </svg>
  );
}

export function FriesIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M6 3v8M10 3v8M14 3v8M18 3v8" />
      <path d="M5 11h14l-1.5 9a1 1 0 0 1-1 .9h-9A1 1 0 0 1 6.5 20Z" />
    </svg>
  );
}

export function CupIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M6 3h12l-1.2 17a1 1 0 0 1-1 .9H8.2a1 1 0 0 1-1-.9Z" />
      <path d="M6.5 9h11" />
    </svg>
  );
}

export function CoffeeIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <path d="M7 2v2M11 2v2" />
    </svg>
  );
}

export function GlassIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} className={className} width={size} height={size}>
      <path d="M5 3h14l-1.5 18a1 1 0 0 1-1 .9h-9A1 1 0 0 1 6.5 21Z" />
      <path d="M13 3l2.5-1" />
      <path d="M6.2 10h11.6" />
    </svg>
  );
}

export function SearchIcon({ className, size = 20 }: IconProps) {
  return (
    <svg {...base} strokeWidth={2} className={className} width={size} height={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function WhatsAppIcon({ className, size = 20 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.5.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1z" />
    </svg>
  );
}

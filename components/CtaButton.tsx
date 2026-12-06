import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowUpRightIcon,
  CompassIcon,
  FacebookIcon,
  ForkKnifeIcon,
  InstagramIcon,
  PhoneIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";

/**
 * Pill icon-circle CTA system (locked 2026-12-05):
 * red pill, white circle left with red icon, hover background -> charcoal.
 * Animations: visit = arrow fly-out/fly-in; menu/call/whatsapp/instagram/
 * facebook = icon shake; reviews = star pulse; directions = compass settle.
 * No lift/translateY on the button itself.
 */
export type CtaIcon =
  | "visit"
  | "menu"
  | "reviews"
  | "directions"
  | "call"
  | "whatsapp"
  | "instagram"
  | "facebook";

type Props = {
  href: string;
  icon: CtaIcon;
  children: ReactNode;
  external?: boolean;
  small?: boolean;
  /** White pill for dark/photo backgrounds (footer Visit Us card). */
  light?: boolean;
  className?: string;
  ariaLabel?: string;
};

function IconGlyph({ icon, size }: { icon: CtaIcon; size: number }) {
  switch (icon) {
    case "visit":
      return (
        <>
          <ArrowUpRightIcon size={size} className="cta-icon-main" />
          <ArrowUpRightIcon size={size} className="cta-icon-copy" />
        </>
      );
    case "menu":
      return <ForkKnifeIcon size={size} />;
    case "reviews":
      return <StarIcon size={size} />;
    case "directions":
      return <CompassIcon size={size} />;
    case "call":
      return <PhoneIcon size={size} />;
    case "whatsapp":
      return <WhatsAppIcon size={size} />;
    case "instagram":
      return <InstagramIcon size={size} />;
    case "facebook":
      return <FacebookIcon size={size} />;
  }
}

export default function CtaButton({
  href,
  icon,
  children,
  external = false,
  small = false,
  light = false,
  className,
  ariaLabel,
}: Props) {
  const classes = `cta-btn cta-btn--${icon}${small ? " cta-btn--sm" : ""}${light ? " cta-btn--light" : ""}${className ? ` ${className}` : ""}`;
  const content = (
    <>
      <span className="cta-btn__icon" aria-hidden="true">
        <IconGlyph icon={icon} size={small ? 13 : 14} />
      </span>
      <span>{children}</span>
    </>
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        className={classes}
        href={href}
        aria-label={ariaLabel}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

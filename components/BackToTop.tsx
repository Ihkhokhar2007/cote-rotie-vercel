"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ChevronUpIcon, PhoneIcon, WhatsAppIcon } from "@/components/SocialIcons";

/**
 * Floating stack, right side: Call (top), WhatsApp (middle), Back-to-top
 * (bottom). Call/WhatsApp circles are desktop-only — on mobile the sticky
 * bottom bar covers them. Back-to-top appears after scrolling.
 */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="float-stack">
      <a
        className="float-btn float-btn--call float-btn--desk"
        href={site.phoneHref}
        aria-label={`Call ${site.phoneDisplay}`}
      >
        <PhoneIcon size={20} />
      </a>
      <a
        className="float-btn float-btn--whatsapp float-btn--desk"
        href={site.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Message on WhatsApp"
      >
        <WhatsAppIcon size={20} />
      </a>
      {show && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ChevronUpIcon size={22} />
        </button>
      )}
    </div>
  );
}

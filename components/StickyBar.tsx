import { site } from "@/lib/site";

export default function StickyBar() {
  return (
    <div className="sticky-bar" aria-label="Quick contact">
      <a className="btn btn-light" href={site.phoneHref}>Call Now</a>
      <a className="btn btn-primary" href={site.whatsappHref} target="_blank" rel="noreferrer">
        Book on WhatsApp
      </a>
    </div>
  );
}

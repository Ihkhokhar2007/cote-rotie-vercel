import { site } from "@/lib/site";

export default function StickyBar() {
  return (
    <div className="sticky-bar" aria-label="Quick contact">
      <a className="btn btn-primary" href={site.phoneHref}>Call to Reserve</a>
      <a className="btn btn-light" href={site.whatsappHref} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </div>
  );
}

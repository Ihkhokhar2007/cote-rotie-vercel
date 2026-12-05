import { site } from "@/lib/site";
import CtaButton from "@/components/CtaButton";

export default function StickyBar() {
  return (
    <div className="sticky-bar" aria-label="Quick contact">
      <CtaButton href={site.phoneHref} icon="call" small>
        Call to Reserve
      </CtaButton>
      <CtaButton href={site.whatsappHref} icon="whatsapp" small external>
        WhatsApp
      </CtaButton>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/schema";
import { ChevronDownIcon } from "@/components/SocialIcons";

/**
 * FAQ dropdown accordion (Visit page): question row + chevron.
 * Click a question to open its answer (chevron rotates 180°), click again
 * to close. Only one answer open at a time. FAQPage schema is rendered
 * separately by the page and is unaffected.
 */
export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq-accordion">
      {faqs.map((f, i) => {
        const open = openIndex === i;
        return (
          <div className={`faq-acc-item${open ? " open" : ""}`} key={f.question}>
            <button
              type="button"
              className="faq-acc-btn"
              aria-expanded={open}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              <h3>{f.question}</h3>
              <span className="faq-acc-chevron" aria-hidden="true">
                <ChevronDownIcon size={20} />
              </span>
            </button>
            <div className="faq-acc-panel" id={`faq-panel-${i}`} role="region">
              <div className="faq-acc-panel-inner">
                <p>{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

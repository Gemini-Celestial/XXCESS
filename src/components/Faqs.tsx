import { faqs } from "../data/faqs";
import type { Navigate } from "../types";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

/** Questions about the association. Each answer can link to the right place on the site. */
export default function Faqs({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section className="section soft" id="faqs">
      <SectionHeading title="Frequently Asked Questions" align="center" />
      <div className="faq-list">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <Icon name="chevron" size={20} />
            </summary>
            <p>{f.a}</p>
            {f.link && (
              <button type="button" className="text-link faq-link" onClick={() => onNavigate(f.link!.page, f.link!.section)}>
                {f.link.label} <Icon name="arrow" size={16} />
              </button>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import winnersPhoto from "../assets/conference-winners.webp";
import Button from "../components/Button";
import Icon, { type IconName } from "../components/Icon";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import type { Navigate } from "../types";

const ways: { icon: IconName; title: string; text: string }[] = [
  { icon: "building", title: "Sponsor an event", text: "Put your brand at the centre of conversations that matter to emerging engineers." },
  { icon: "users", title: "Support Student Development", text: "Offer internships, mentorship, technical workshops, and real-world exposure." },
  { icon: "heart", title: "Make a donation", text: "Fund academic support, welfare, innovation, and access for deserving students." },
];

export default function InvolvedPage({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <main>
      <PageHero title="Get Involved" />

      <section className="section">
        <SectionHeading title="Ways to make an impact" />
        <div className="impact-grid">
          {ways.map((item) => (
            <article key={item.title}>
              <Icon name={item.icon} size={28} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band" style={{ "--cta-photo": `url(${winnersPhoto})` } as CSSProperties}>
        <div className="cta-copy">
          <h2>Ready to make a lasting impact?</h2>
          <p>Tell us what success looks like for your organisation, we’ll shape the right partnership.</p>
        <div className="cta-actions">
          <Button variant="ghost" onClick={() => onNavigate("contact")}>
            Contact Us <Icon name="arrow" size={18} />
          </Button>
        </div>
        </div>
      </section>
    </main>
  );
}

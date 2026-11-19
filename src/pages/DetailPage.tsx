import Button from "../components/Button";
import { BlueprintScene, SportScene } from "../components/EventScenes";
import HeroBridge from "../components/HeroBridge";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import type { Detail } from "../types";

type DetailPageProps = { detail: Detail; onBack: () => void; onContact: () => void; onGallery: () => void };

export default function DetailPage({ detail, onBack, onContact, onGallery }: DetailPageProps) {
  const scene = detail.theme === "sport" ? <SportScene /> : detail.theme === "software" ? <BlueprintScene /> : null;
  const photos = detail.previous?.photos.slice(0, 4) ?? [];

  return (
    <main className="detail-page">
      <section className={`event-hero ${scene ? "" : "bridge"}`}>
        <button className="event-back" onClick={onBack}>
          <Icon name="arrow" size={16} /> Back
        </button>
        {scene ?? <HeroBridge text={detail.title} compact />}
        <div className="event-hero-text">
          <h1 className={scene ? "" : "visually-hidden"}>{detail.title}</h1>
          {detail.tagline && <p className="event-tagline">{detail.tagline}</p>}
          {detail.meta && (
            <span className="event-date">
              <Icon name="calendar" size={17} />
              {detail.meta}
            </span>
          )}
        </div>
      </section>

      <section className={`section detail-content ${detail.image ? "" : "text-only"}`}>
        {detail.image && <img src={detail.image} alt="" />}
        <div>
          {detail.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Button onClick={onContact}>
            Contact us <Icon name="arrow" size={17} />
          </Button>
        </div>
      </section>

      {detail.previous && photos.length > 0 && (
        <section className="section soft previous-edition">
          <SectionHeading title={detail.previous.title} />
          <div className={`previous-grid n${photos.length}`}>
            {photos.map((src, index) => (
              <img key={`${src}-${index}`} src={src} alt={`${detail.previous?.title}, photo ${index + 1}`} loading="lazy" decoding="async" />
            ))}
          </div>
          <button className="text-link previous-link" onClick={onGallery}>
            See the full gallery <Icon name="arrow" size={17} />
          </button>
        </section>
      )}
    </main>
  );
}

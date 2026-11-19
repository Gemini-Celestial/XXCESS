import { clickable } from "../lib/clickable";
import { galleryItems, type EventItem } from "../data/events";
import type { OpenDetail } from "../types";
import { BlueprintScene, SportScene } from "./EventScenes";
import Icon from "./Icon";

type EventCardProps = EventItem & { past?: boolean; onOpen: OpenDetail };

export default function EventCard({ photo, date, title, text, more, tagline, theme, previousEdition, past = false, onOpen }: EventCardProps) {
  const open = () => {
    const folder = galleryItems.find((item) => item.title === previousEdition);
    onOpen({
      eyebrow: past ? "PAST EVENT" : "UPCOMING EVENT",
      title,
      image: photo?.src(1200),
      meta: date,
      body: more ? [text, ...more] : [text],
      tagline,
      theme,
      previous: folder ? { title: folder.title, photos: (folder.photos ?? [folder.photo]).map((p) => p.src(900)) } : undefined,
    });
  };

  return (
    <article className="event-card clickable-card" {...clickable(open)}>
      <div className="card-image">
        {photo ? (
          <img src={photo.src(800)} alt="" loading="lazy" decoding="async" style={photo.focus ? { objectPosition: photo.focus } : undefined} />
        ) : (
          <div className="card-scene">{theme === "sport" ? <SportScene /> : <BlueprintScene />}</div>
        )}
        {past && <span className="status past">Past event</span>}
      </div>
      <div className="card-body">
        <div className="date">
          <Icon name="calendar" size={16} />
          {date}
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="text-link">
          View more <Icon name="arrow" size={17} />
        </span>
      </div>
    </article>
  );
}

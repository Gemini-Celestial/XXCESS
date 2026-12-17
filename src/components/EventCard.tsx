import { clickable } from "../lib/clickable";
import type { EventItem } from "../data/events";
import { eventDetail } from "../lib/details";
import { linkProps } from "../lib/link";
import type { OpenDetail } from "../types";
import { BlueprintScene, SportScene } from "./EventScenes";
import Icon from "./Icon";

type EventCardProps = EventItem & { past?: boolean; onOpen: OpenDetail };

export default function EventCard({ photo, date, title, text, more, tagline, theme, previousEdition, past = false, onOpen }: EventCardProps) {
  const detail = eventDetail({ photo, date, title, text, more, tagline, theme, previousEdition }, past);
  const open = () => onOpen(detail);

  return (
    <article className="event-card clickable-card" {...clickable(open)}>
      <div className="card-image">
        {photo ? (
          <img src={photo.src(800)} alt={title} loading="lazy" decoding="async" style={photo.focus ? { objectPosition: photo.focus } : undefined} />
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
        <a className="text-link" {...linkProps(detail.path, open)}>
          View more <Icon name="arrow" size={17} />
        </a>
      </div>
    </article>
  );
}

import { useState } from "react";
import AlbumViewer from "../components/AlbumViewer";
import EventCard from "../components/EventCard";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { galleryItems, pastEvents, upcomingEvents, type GalleryItem } from "../data/events";
import type { OpenDetail } from "../types";

type Tab = "upcoming" | "past";

export default function ActivitiesPage({ openDetail }: { openDetail: OpenDetail }) {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [album, setAlbum] = useState<GalleryItem | null>(null);
  const hasPast = pastEvents.length > 0;
  const events = tab === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <main>
      <PageHero title="Our Activities" />

      <section className="section" id="events">
        <div className="heading-row">
          <SectionHeading title="Our Upcoming Events" />
          {hasPast && (
            <div className="tabs">
              <button className={tab === "upcoming" ? "selected" : ""} onClick={() => setTab("upcoming")}>
                Upcoming
              </button>
              <button className={tab === "past" ? "selected" : ""} onClick={() => setTab("past")}>
                Past
              </button>
            </div>
          )}
        </div>
        <div className="card-grid">
          {events.map((event) => (
            <EventCard key={event.title} {...event} past={tab === "past"} onOpen={openDetail} />
          ))}
        </div>
      </section>

      <section className="section soft" id="gallery">
        <SectionHeading title="Our Gallery" />
        <div className="gallery">
          {galleryItems.map((album) => (
            <article key={album.title}>
              <button type="button" className="gallery-open" onClick={() => setAlbum(album)} aria-label={`Open ${album.title} album`}>
                <img src={album.photo.src(700)} alt={album.photo.alt} loading="lazy" decoding="async" style={album.photo.focus ? { objectPosition: album.photo.focus } : undefined} />
                <div>
                  <span>{album.title}</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>
      {album && <AlbumViewer album={album} onClose={() => setAlbum(null)} />}
    </main>
  );
}

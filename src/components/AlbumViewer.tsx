import { useEffect, useState } from "react";
import type { GalleryItem } from "../data/events";
import Icon from "./Icon";

/** Full-screen album: a grid of every photo in the folder, with a larger view you can step through. */
export default function AlbumViewer({ album, onClose }: { album: GalleryItem; onClose: () => void }) {
  const list = album.photos ?? [album.photo];
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") (index === null ? onClose : () => setIndex(null))();
      if (index !== null && e.key === "ArrowRight") setIndex((index + 1) % list.length);
      if (index !== null && e.key === "ArrowLeft") setIndex((index - 1 + list.length) % list.length);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, list.length, onClose]);

  return (
    <div className="album" role="dialog" aria-modal="true" aria-label={album.title}>
      <div className="album-bar">
        <button type="button" className="album-back" onClick={onClose} aria-label="Back">
          <Icon name="arrow" size={24} />
        </button>
        <h2>{album.title}</h2>
      </div>
      {album.embed && (
        <div className="album-embed">
          <iframe src={`${album.embed.replace(/\/$/, "")}/embed`} title={`${album.title} on Instagram`} loading="lazy" allowFullScreen scrolling="no" />
        </div>
      )}
      <div className="album-grid">
        {list.map((p, i) => (
          <button type="button" key={i} onClick={() => setIndex(i)} aria-label={`Open photo ${i + 1} of ${list.length}`}>
            <img src={p.src(700)} alt={p.alt} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
      {index !== null && (
        <div className="lightbox" onClick={() => setIndex(null)}>
          <img src={list[index].src(1600)} alt={list[index].alt} onClick={(e) => e.stopPropagation()} />
          {list.length > 1 && (
            <>
              <button type="button" className="lb-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setIndex((index - 1 + list.length) % list.length); }}>‹</button>
              <button type="button" className="lb-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setIndex((index + 1) % list.length); }}>›</button>
            </>
          )}
          <span className="lb-count">{index + 1} / {list.length}</span>
          <button type="button" className="lb-close" aria-label="Close photo" onClick={() => setIndex(null)}>×</button>
        </div>
      )}
    </div>
  );
}

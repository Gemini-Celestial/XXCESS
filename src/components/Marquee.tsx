import { folderPhotos, photos as placeholders } from "../data/photos";

const own = folderPhotos("home", "CESS Unilag members and events");
const photos = own.length ? own : placeholders;

/** Auto-scrolling photo strip. The list is doubled so the CSS animation can loop seamlessly. */
export default function Marquee() {
  const items = [...photos, ...photos];
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        {items.map((photo, i) => (
          <img key={i} src={photo.src(700)} alt={i < photos.length ? photo.alt : ""} />
        ))}
      </div>
    </div>
  );
}

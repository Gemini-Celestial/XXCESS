import HeroBridge from "./HeroBridge";

/** Banner at the top of inner pages: the same city and bridge as the home page, with the page title on the bridge. */
export default function PageHero({ title, tagline }: { title: string; tagline?: string }) {
  return (
    <section className="page-hero">
      <h1 className="visually-hidden">{tagline ? `${title}. ${tagline}` : title}</h1>
      <HeroBridge text={title} compact />
      {tagline && <p className="page-hero-tagline">{tagline}</p>}
    </section>
  );
}

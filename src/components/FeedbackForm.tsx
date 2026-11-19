import { site } from "../data/site";

/** Shows the Google Form set in `site.feedbackFormUrl` (src/data/site.ts). */
export default function FeedbackForm() {
  const url = site.feedbackFormUrl;

  if (!url) return <p className="feedback-note">The feedback form will be added here.</p>;

  // A normal Google Forms link can be shown inside the page; anything else opens in a new tab.
  if (url.startsWith("https://docs.google.com/forms/")) {
    const embedUrl = url.includes("embedded=true") ? url : `${url}${url.includes("?") ? "&" : "?"}embedded=true`;
    return (
      <div>
        <iframe className="feedback-frame" src={embedUrl} title="Feedback form" loading="lazy">
          Loading…
        </iframe>
        <p className="feedback-note">
          <a className="inline-link" href={url} target="_blank" rel="noreferrer">
            Open the form in a new tab
          </a>
        </p>
      </div>
    );
  }

  return (
    <a className="btn btn-primary" href={url} target="_blank" rel="noreferrer">
      Open the feedback form
    </a>
  );
}

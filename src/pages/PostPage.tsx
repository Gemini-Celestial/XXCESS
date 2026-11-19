import Icon from "../components/Icon";
import { formatPostDate, type Post } from "../lib/posts";

/** One newsletter post, read on the site. The HTML was cleaned on the server (see api/posts.ts). */
export default function PostPage({ post, onBack }: { post: Post; onBack: () => void }) {
  return (
    <main className="detail-page">
      <section className="detail-hero">
        <button className="detail-back" onClick={onBack}>
          <Icon name="arrow" size={17} /> Back
        </button>
        <h1>{post.title}</h1>
        {post.subtitle && <p className="detail-subtitle">{post.subtitle}</p>}
        <span className="detail-meta">
          <Icon name="calendar" size={17} />
          {formatPostDate(post.date)}
        </span>
      </section>
      <section className="section post-section">
        <article className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        <a className="text-link post-original" href={post.url} target="_blank" rel="noreferrer">
          Read on Substack <Icon name="external" size={17} />
        </a>
      </section>
    </main>
  );
}

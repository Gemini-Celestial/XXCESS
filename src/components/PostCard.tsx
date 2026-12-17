import { clickable } from "../lib/clickable";
import { linkProps } from "../lib/link";
import { formatPostDate, postSlug, type Post } from "../lib/posts";
import Icon from "./Icon";

export default function PostCard({ post, onOpen }: { post: Post; onOpen: (post: Post) => void }) {
  return (
    <article className="event-card post-card clickable-card" {...clickable(() => onOpen(post))}>
      {post.image && (
        <div className="card-image">
          <img src={post.image} alt="" loading="lazy" decoding="async" />
        </div>
      )}
      <div className="card-body">
        <div className="date">
          <Icon name="calendar" size={16} />
          {formatPostDate(post.date)}
        </div>
        <h3>{post.title}</h3>
        {post.subtitle && <p>{post.subtitle}</p>}
        <a className="text-link" {...linkProps(`/stories/${postSlug(post)}`, () => onOpen(post))}>
          Read more <Icon name="arrow" size={17} />
        </a>
      </div>
    </article>
  );
}

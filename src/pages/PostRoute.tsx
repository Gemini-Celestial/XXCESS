import { postSlug, usePosts, type Post } from "../lib/posts";
import PostPage from "./PostPage";
import StoriesPage from "./StoriesPage";

/** A newsletter post. When the page was opened from a link, it is found in the list of posts by its address. */
export default function PostRoute({
  slug,
  post,
  onBack,
  onOpenPost,
}: {
  slug: string | null;
  post: Post | null;
  onBack: () => void;
  onOpenPost: (post: Post) => void;
}) {
  const posts = usePosts();
  const found = post ?? (posts.status === "ready" ? posts.posts.find((p) => postSlug(p) === slug) : undefined);
  if (found) return <PostPage post={found} onBack={onBack} />;
  if (posts.status === "loading") {
    return (
      <main className="detail-page">
        <section className="section">
          <p className="empty-note">Loading…</p>
        </section>
      </main>
    );
  }
  return <StoriesPage onOpenPost={onOpenPost} />;
}

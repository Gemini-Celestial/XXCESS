import { useState } from "react";
import Button from "../components/Button";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";
import { usePosts, type Post } from "../lib/posts";
import { subscribeOnSubstack } from "../lib/subscribe";

export default function StoriesPage({ onOpenPost }: { onOpenPost: (post: Post) => void }) {
  const posts = usePosts();
  const [email, setEmail] = useState("");

  return (
    <main>
      <PageHero title="Stories" tagline="The people and ideas moving us forward." />

      <section className="section newsletter-latest" id="latest">
        <SectionHeading title="Our Latest Releases" />
        {posts.status === "loading" && <p className="empty-note">Loading our latest releases…</p>}
        {posts.status === "error" && (
          <p className="empty-note">
            We couldn’t load our latest releases just now.{" "}
            <a className="inline-link" href={site.substackUrl} target="_blank" rel="noreferrer">
              Read them on Substack
            </a>
            .
          </p>
        )}
        {posts.status === "ready" && posts.posts.length === 0 && (
          <p className="empty-note">Our latest releases will appear here.</p>
        )}
        {posts.status === "ready" && posts.posts.length > 0 && (
          <div className="card-grid">
            {posts.posts.map((post) => (
              <PostCard key={post.url} post={post} onOpen={onOpenPost} />
            ))}
          </div>
        )}
      </section>

      <section className="section soft newsletter" id="newsletter">
        <div>
          <SectionHeading
            title="Good news delivered straight to your inbox"
            text="Subscribe to our monthly digest of opportunities, stories and updates."
          />
        </div>
        <form
          className="newsletter-form"
          onSubmit={(e) => {
            e.preventDefault();
            subscribeOnSubstack(email);
          }}
        >
          <input
            type="email"
            required
            placeholder="Email address"
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </section>
    </main>
  );
}

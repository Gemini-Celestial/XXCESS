import { useEffect, useState } from "react";
import type { Post } from "../../api/posts";

export type { Post };

let request: Promise<Post[]> | null = null;

/** Loads the Substack posts once and reuses the answer if the page is visited again. */
function loadPosts(): Promise<Post[]> {
  request ??= fetch("/api/posts")
    .then(async (response) => {
      if (!response.ok) throw new Error(`Posts request failed (${response.status})`);
      const data = (await response.json()) as { posts: Post[] };
      return data.posts;
    })
    .catch((error) => {
      request = null; // try again next time instead of remembering the failure
      throw error;
    });
  return request;
}

type PostsState = { status: "loading" } | { status: "ready"; posts: Post[] } | { status: "error" };

export function usePosts(): PostsState {
  const [state, setState] = useState<PostsState>({ status: "loading" });

  useEffect(() => {
    let active = true;
    loadPosts()
      .then((posts) => active && setState({ status: "ready", posts }))
      .catch(() => active && setState({ status: "error" }));
    return () => {
      active = false;
    };
  }, []);

  return state;
}

/** "2026-09-09T08:01:28.000Z" becomes "9 September 2026". */
export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

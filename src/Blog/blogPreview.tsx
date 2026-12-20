import { Link } from "@tanstack/react-router";
import type { BlogPost } from "./blogtype";
type Preview = Pick<
  BlogPost,
  | "title"
  | "slug"
  | "excerpt"
  | "created_at"
  | "cover_image"
  | "read_time"
  | "tags"
>;
export default function BlogPreview({ posts }: { posts: Preview[] | null }) {
  return (
    <main className="wrap journal">
      <h1>
        Writing<span className="text-(--accent)">.</span>
      </h1>
      {!posts ? (
        <p>
          Couldn’t load articles. <a className="hover:underline" href="/blog">Try again</a>
        </p>
      ) : !posts.length ? (
        <p>No published articles yet.</p>
      ) : (
        posts.map((post) => (
          <Link
            className="story group"
            key={post.slug}
            to="/blog/$slug"
            params={{ slug: post.slug }}
          >
            <div>
              <small>
                {new Date(post.created_at).toLocaleDateString("en-GB", {
                  dateStyle: "medium",
                  timeZone: "UTC",
                })}{" "}
                · {post.read_time} min read
              </small>
              <h2 className="decoration-1 underline-offset-4 group-hover:underline">{post.title} ↗</h2>
              <p>{post.excerpt}</p>
              <div className="meta">{post.tags?.join(" / ")}</div>
            </div>
            {post.cover_image && (
              <img loading="lazy" alt="" src={post.cover_image} />
            )}
          </Link>
        ))
      )}
    </main>
  );
}

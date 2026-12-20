import type { BlogPost } from "./blogtype";
import { ClapButton, CommentsSection } from "./custom";
const BlogBody = ({
  post,
  onBack,
}: {
  post: BlogPost | null;
  onBack: () => void;
}) => {
  if (!post) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500 mb-4">Post not found.</p>
        <button
          onClick={onBack}
          className="text-sm text-white underline underline-offset-4"
        >
          ← Back to blog
        </button>
      </div>
    );
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.created_at,
            dateModified: post.updated_at,
            image: post.cover_image,
            description: post.excerpt,
            author: { "@type": "Person", name: "Orji Dominion" },
          }).replaceAll("<","\\u003c"),
        }}
      />

      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-white
                   transition-colors mb-8 group"
      >
        <span className="group-hover:-translate-x-0.5 transition-transform">
          ←
        </span>
        Back to blog
      </button>

      {post.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-gray-400 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight mb-4">
        {post.title}
      </h1>

      <div className="flex items-center gap-2 text-xs text-gray-500 mb-8">
        <span>
          {new Date(post.created_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
        <span>·</span>
        <span>{post.read_time} min read</span>
      </div>

      {post.cover_image && (
        <div className="mb-10 rounded-sm overflow-hidden border border-white/10">
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full object-cover "
          />
        </div>
      )}

      <div
        className="prose prose-blockquote:border-(--accent) prose-lg dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* ── Clap + footer row ── */}
      <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
        <ClapButton postId={post.id} />
        <span className="text-xs text-gray-600">
          Last updated{" "}
          {new Date(post.updated_at).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>

      {/* ── Comments ── */}
      <CommentsSection postId={post.id} />

      {/* ── Bottom back button ── */}
      <div className="mt-10 pt-6 border-t border-white/10">
        <button
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-white transition-colors"
        >
          ← Back to blog
        </button>
      </div>
    </article>
  );
};

export default BlogBody;

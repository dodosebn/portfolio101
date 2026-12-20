import BlogBody from "#/Blog/blogBody";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import supabase from "#/lib/supabase";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const { data: post, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("published", true)
      .eq("slug", params.slug)
      .maybeSingle();
    if (error) throw new Error("Article unavailable");
    return post;
  },
  errorComponent: () => (
    <main className="wrap blockline">
      <h2>Couldn’t load this article.</h2>
      <a className="resume border-b transition-colors hover:border-transparent" href="/blog">
        Back to writing
      </a>
    </main>
  ),
  head: ({ loaderData: post }) => ({
    meta: post
      ? [
          { title: `${post.title} | Technically Dominion` },
          { name: "description", content: post.excerpt },
          { property: "og:title", content: post.title },
          { property: "og:description", content: post.excerpt },
          { property: "og:image", content: post.cover_image },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Post not found | Technically Dominion" }],
    links: post
      ? [
          {
            rel: "canonical",
            href: `https://technicallydominion.space/blog/${post.slug}`,
          },
        ]
      : [],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const post = Route.useLoaderData();
  const navigate = useNavigate();

  return (
    <div className="reading">
      <BlogBody
        key={post?.slug}
        post={post}
        onBack={() => navigate({ to: "/blog" })}
      />
    </div>
  );
}

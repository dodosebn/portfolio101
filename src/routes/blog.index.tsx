import BlogPreview from "#/Blog/blogPreview";
import { createFileRoute } from "@tanstack/react-router";
import supabase from "#/lib/supabase";
export const Route = createFileRoute("/blog/")({
  head: () => ({ meta: [{ title: "Writing | Orji Dominion" }] }),
  loader: async () => {
    const { data } = await supabase
      .from("blog_posts")
      .select("title,slug,excerpt,created_at,cover_image,read_time,tags")
      .eq("published", true)
      .order("created_at", { ascending: false });
    return data;
  },
  component: () => <BlogPreview posts={Route.useLoaderData()} />,
});

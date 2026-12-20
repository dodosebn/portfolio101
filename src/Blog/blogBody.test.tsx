import { expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import BlogBody from "./blogBody";
vi.mock("./custom", () => ({
  ClapButton: () => null,
  CommentsSection: () => null,
}));
it("renders published article markup and reading time", () => {
  const post = {
    id: "1",
    title: "Test article",
    slug: "test",
    excerpt: null,
    content: "<h2>Section</h2><p>Text</p>",
    cover_image: null,
    tags: [],
    read_time: 3,
    published: true,
    created_at: "2026-01-01",
    updated_at: "2026-01-01",
  };
  const html = renderToStaticMarkup(<BlogBody post={post} onBack={() => {}} />);
  expect(html).toContain(post.content);
  expect(html).toContain("3 min read");
});

import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Hero from "./hero";
import { Projects } from "../routes/-projects";
import projects from "../Projects/pjEasyAdd";
it("renders the statistics, flags and work link before hydration", () => {
  const html = renderToStaticMarkup(<Hero />);
  expect(html).not.toContain("/imgs/dominion.jpg");
  expect(html.match(/<dd /g)).toHaveLength(4);
  expect(html.match(/<img /g)).toHaveLength(5);
  expect(html).toContain("Trusted by Business Owners Worldwide");
  expect(renderToStaticMarkup(<Hero about />)).toContain("/imgs/dominion.jpg");
  expect(html).toContain("/#Projects");
});
it("renders one expandable section per project", () => {
  const html = renderToStaticMarkup(<Projects />);
  expect(html.match(/<summary/g)).toHaveLength(projects.length);
});

import projects from "@/Projects/pjEasyAdd";
import { Plus, ArrowUpRight } from "lucide-react";
const images: Record<number, string> = {
  1: "country-details",
  3: "survey",
  6: "childrenoffaith",
  8: "job-listing",
  9: "filosofi",
};
export function Projects() {
  return (
    <section id="Projects" className="blockline">
      <h2>
        Selected work <sup>({projects.length})</sup>
      </h2>
      {projects.map(({ id, pjTitle, pjBio, pjStacks, liveUrl }, i) => (
        <details className="group" key={id} open={i === 0}>
          <summary className="transition-colors hover:text-(--soft)">
            <small>{String(i + 1).padStart(2, "0")}</small>
            {pjTitle}
            <Plus className="ml-auto flex-none transition-transform duration-250 group-open:rotate-45 group-open:text-(--accent)" aria-hidden="true" />
          </summary>
          <div className="case">
            {images[id] && (
              <a className="transition-opacity hover:opacity-90" href={"/imgs/" + images[id] + ".png"}>
                <img
                  loading="lazy"
                  src={"/imgs/" + images[id] + ".png"}
                  alt={pjTitle + " interface"}
                />
              </a>
            )}
            <div>
              <p>{pjBio}</p>
              <p className="meta">{pjStacks.join(" · ")}</p>
              {liveUrl.startsWith("https://") ? (
                <a
                  className="resume border-b transition-colors hover:border-transparent"
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit project <ArrowUpRight size={17} />
                </a>
              ) : (
                <a className="resume border-b transition-colors hover:border-transparent" href={"/blog/" + liveUrl.toLowerCase()}>
                  Read analysis →
                </a>
              )}
            </div>
          </div>
        </details>
      ))}
    </section>
  );
}

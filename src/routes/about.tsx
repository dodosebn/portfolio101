import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/hero";
import ServiceMain from "#/services/serviceMain";
const experience = [
  {
    employer: "Handshake AI",
    role: "Project Mark Annotator",
    location: "Remote",
    dates: "Aug 2026 — Sep 2026",
    summary: "Evaluated and annotated AI tasks involving statistical analysis, quantitative reasoning and software engineering.",
  },
  {
    employer: "Outlier AI",
    role: "Dense Structured Grounding Annotator",
    location: "Remote",
    dates: "Jan 2026 — Apr 2026",
    summary: "Completed detailed grounding annotations following Multimango’s instructions and quality standards.",
  },
  {
    employer: "IdeaIsCapital",
    role: "FullStack Developer",
    location: "Remote",
    dates: "May 2025 — Sep 2025",
    summary: "Built internal dashboards and admin tools with React and Node.js, maintained the company website and optimized REST API endpoints.",
  },
  {
    employer: "HNG-Internship",
    role: "Frontend Developer",
    location: "Remote",
    dates: "Jan 2025 — Mar 2025",
    summary: "Used Chrome AI to translate content into the device’s default language and built reusable TypeScript components.",
  },
  {
    employer: "Knoweth",
    role: "Web Developer",
    location: "Abakaliki, Nigeria",
    dates: "Nov 2023 — Dec 2024",
    summary: "Implemented role-based access controls, built and load-tested REST APIs, and connected them to the React frontend.",
  },
];

export const Route = createFileRoute("/about")({ component: About });
function About() {
  return (
    <main className="wrap">
      <Hero about />
      <section className="blockline">
        <h2>Experience & skills</h2>
        <ol aria-label="Professional experience" className="mb-9">
          {experience.map(({ employer, role, location, summary, dates }) => (
            <li
              key={employer}
              className="grid gap-y-1 border-t border-(--line) py-7 last:border-b sm:grid-cols-[1fr_auto] sm:gap-x-6 lg:grid-cols-[1fr_1.15fr_1.8fr_auto] lg:items-center"
            >
              <h3 className="text-xl font-bold tracking-tight">{employer}</h3>
              <div className="text-[15px]">
                {role}
                <span className="block text-sm text-(--soft)">{location}</span>
              </div>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-(--soft) sm:col-span-2 lg:col-span-1 lg:mt-0">
                {summary}
              </p>
              <span className="mt-3 font-mono text-xs whitespace-nowrap text-(--soft) sm:col-start-2 sm:row-start-1 sm:mt-0 sm:self-center lg:col-start-4">
                {dates}
              </span>
            </li>
          ))}
        </ol>
        <p className="copy">
          I build web applications with React, TypeScript and Next.js. On the
          backend, I develop APIs with Node.js and NestJS or Python and Django.
          I use Supabase for data storage and authentication. As an independent
          contractor, I can manage a project from requirements through deployment.
        </p>
        <p className="copy mt-4">
          I conducted a <strong>time series analysis of Nigerian crude oil
          prices from 2006 to 2025</strong>. I applied my academic background in Statistics
          to examine price movements using Python and Pandas, then plotted
          long-term trends with Matplotlib.
        </p>
        <p className="meta">
          10+ projects · 8+ happy clients · 99% success rate · 4–6 weeks average
          delivery
        </p>
      </section>
      <ServiceMain />
    </main>
  );
}

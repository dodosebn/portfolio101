import { ArrowDownRight, ArrowUpRight } from "lucide-react";
export default function Hero({ about = false }: { about?: boolean }) {
  return (
    <section className="intro" id="Home">
      <div>
        <a href="/#Contact" className="availability underline-offset-4 hover:underline">
          Open to work
        </a>
        <h1>
          {about ? "About" : "Dominion"}
          <br />
          <em>{about ? "Dominion" : "Orji"}</em>
          <span className="text-(--accent)">.</span>
        </h1>
        {!about && (
          <div className="mb-3 text-[clamp(1.125rem,1.8vw,1.5rem)] font-semibold italic tracking-tight text-(--ink)">
            Your Next Software Developer
          </div>
        )}
        <p>
          I Create & fix scalable web/mobile applications for businesses,
          combining software engineering with a strong foundation in Statistics
          to deliver reliable results.
        </p>
        <div className="actions">
          <a
            className="solid transition-opacity hover:opacity-85"
            href="/#Projects"
          >
            View work <ArrowDownRight size={19} />
          </a>
          <a
            className="resume border-b transition-colors hover:border-transparent"
            href="/doc/OrjiDominion.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View résumé <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      {about ? (
        <figure className="rotate-3 motion-safe:transition-transform motion-safe:duration-350 hover:rotate-0">
          <a href="/imgs/dominion.jpg" aria-label="Open full portrait">
            <img
              src="/imgs/dominion.jpg"
              width="960"
              height="1280"
              fetchPriority="high"
              alt="Illustrated portrait of Orji Dominion"
            />
          </a>
          <svg className="text-(--accent)" aria-hidden="true">
            <path
              d="M39 44Q24 32 11 30M53 30L41 5M29 62L4 65"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </figure>
      ) : (
        <div className="@container min-w-0 text-center">
          <dl className="grid grid-cols-2 gap-y-10 @sm:gap-y-14">
            {[
              ["99%", "Success Rate"],
              ["10+", "Total Projects"],
              ["4–6 Weeks", "Avg. Delivery"],
              ["8+", "Happy Clients"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <dt className="text-sm font-medium text-(--soft) @sm:text-base">{label}</dt>
                <dd className="order-first text-[clamp(1.25rem,9cqw,2.5rem)] leading-tight font-semibold tracking-[-0.05em] whitespace-nowrap text-(--ink) dark:text-(--accent)">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-(--accent)/45 pt-5 text-[13px] text-(--soft)">
            <div className="flex -space-x-2">
              {[
                ["usflag.webp", "United States"],
                ["ngflag.png", "Nigeria"],
                ["caflag.png", "Canada"],
                ["saflag.png", "South Africa"],
                ["ukflag.png", "United Kingdom"],
              ].map(([file, country]) => (
                <img
                  key={file}
                  src={"/imgs/" + file}
                  alt={country}
                  width="28"
                  height="28"
                  className="size-7 rounded-full border-2 border-(--paper) object-cover"
                />
              ))}
            </div>
            <span>Trusted by Business Owners Worldwide</span>
          </div>
        </div>
      )}
    </section>
  );
}

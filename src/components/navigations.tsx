import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText, Moon, Sun } from "lucide-react";
import { useTheme } from "./themeProvider";

const links = [
  ["Work", "/#Projects"],
  ["About", "/about"],
  ["Services", "/#services"],
  ["Blog", "/blog"],
];

export default function Navigations() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const resume = (
    <a
      href="/doc/OrjiDominion.pdf"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open résumé in a new tab"
      title="View résumé"
      onClick={close}
      className="flex min-h-11 items-center justify-center gap-2 text-(--soft) transition-colors hover:text-(--ink) md:w-9"
    >
      <FileText size={20} strokeWidth={1.6} aria-hidden="true" />
      <span className="md:hidden">Résumé</span>
    </a>
  );

  const navigation = (
    <nav
      aria-label="Main"
      className="flex flex-col md:flex-row md:gap-5 lg:gap-8"
    >
      {links.map(([label, href]) => (
        <a
          key={href}
          href={href}
          onClick={close}
          className="py-3 underline-offset-4 hover:underline md:py-0"
        >
          {label}
        </a>
      ))}
    </nav>
  );

  const actions = (
    <div className="flex items-center gap-3 lg:gap-7">
      <button
        type="button"
        className="grid size-11 place-items-center transition-opacity hover:opacity-70"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        aria-pressed={theme === "dark"}
      >
        <Sun size={20} className="hidden dark:block" />
        <Moon size={20} className="dark:hidden" />
      </button>
      <a
        href="/#Contact"
        onClick={close}
        className="flex items-center gap-[7px] border-b py-1 font-semibold whitespace-nowrap transition-colors hover:border-transparent"
      >
        Let's Work <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
  );

  return (
    <header
      className="wrap relative z-20 flex items-center justify-between border-b border-(--line) py-3 text-[15px] md:grid md:grid-cols-[1fr_auto_1fr] md:py-6"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="flex items-center">
        <div className="hidden md:block">{resume}</div>
        <a
          href="/"
          onClick={close}
          className="text-xl font-bold tracking-[-1.25px] transition-opacity hover:opacity-80 md:text-[23px]"
        >
          Dominion
        </a>
      </div>
      <div className="hidden md:block">{navigation}</div>
      <div className="hidden justify-self-end md:block">{actions}</div>

      <button
        ref={toggle}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="group grid size-11 place-content-center gap-[5px] md:hidden"
      >
        <span className="h-px w-6 bg-current transition-transform duration-300 group-aria-expanded:translate-y-[6px] group-aria-expanded:rotate-45" />
        <span className="h-px w-6 bg-current transition-opacity duration-200 group-aria-expanded:opacity-0" />
        <span className="h-px w-6 bg-current transition-transform duration-300 group-aria-expanded:-translate-y-[6px] group-aria-expanded:-rotate-45" />
      </button>
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full grid bg-(--paper) transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="max-h-[calc(100dvh-69px)] overflow-y-auto border-b border-(--line) px-2 pt-2 pb-4">
            {navigation}
            <div className="mt-3 flex items-center justify-between border-t border-(--line) pt-3">
              {resume}
              {actions}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

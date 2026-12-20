import { FaJs, FaGithub, FaNodeJs, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";

const icons = [
  [FaJs, "text-yellow-500"],
  [FaGithub, "text-gray-800 dark:text-gray-200"],
  [FaNodeJs, "text-green-600"],
  [RiTailwindCssFill, "text-cyan-500"],
  [FaReact, "text-sky-500"],
] as const;

export default function QuickAnimaB4Pj() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-8 w-65 max-w-full overflow-hidden motion-safe:mask-x-from-70% motion-safe:mask-x-to-100%"
    >
      <div className="flex w-[200%] motion-safe:animate-tech-scroll hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex h-15 w-1/2 items-center justify-around">
            {icons.map(([Icon, color]) => (
              <Icon key={color} size={27} className={color} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

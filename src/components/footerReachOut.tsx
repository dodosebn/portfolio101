import { FaEnvelope, FaLinkedin, FaTiktok, FaXTwitter } from "react-icons/fa6";

const links = [
  { label: "Email", href: "mailto:orjidominion32@gmail.com", Icon: FaEnvelope },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/orji/", Icon: FaLinkedin },
  { label: "TikTok", href: "https://www.tiktok.com/@tdwebstudio", Icon: FaTiktok },
  { label: "X", href: "https://x.com/tdwebstudio_", Icon: FaXTwitter },
];

export default function FooterReachOut() {
  return (
    <footer className="wrap max-[701px]:justify-center max-[701px]:text-center">
      <span>© {new Date().getFullYear()} Orji Dominion</span>
      <div className="flex items-center">
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            className="grid size-11 place-items-center transition-colors hover:text-(--ink)"
          >
            <Icon size={14} aria-hidden="true" />
          </a>
        ))}
      </div>
    </footer>
  );
}

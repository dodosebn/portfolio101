export default function FooterReachOut() {
  return (
    <footer className="wrap  [&>a]:transition-colors [&>a:hover]:text-(--ink)">
      <span>© {new Date().getFullYear()} Orji Dominion</span>
      <a href="mailto:orjidominion32@gmail.com">Email</a>
      <a href="https://www.linkedin.com/in/orji/">LinkedIn</a>
      <a href="https://x.com/tdwebstudio_">X</a>
      <a href="https://www.tiktok.com/@tdwebstudio">TikTok</a>
    </footer>
  );
}

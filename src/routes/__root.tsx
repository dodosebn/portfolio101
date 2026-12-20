import { MotionConfig } from "framer-motion";
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import ThemeProvider from "@/components/themeProvider";
import { Navigations } from "@/components";
import FooterReachOut from "@/components/footerReachOut";
import NotFound from "#/components/notfound";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Orji Dominion | Software Developer" },

      {
        name: "description",
        content:
          "I'm Orji Dominion, a software engineer crafting fast, intuitive apps with React, TanStack Start, and full-stack technologies.",
      },

      { property: "og:title", content: "Orji Dominion | Software Developer" },
      {
        property: "og:description",
        content:
          "I'm Orji Dominion, a software engineer crafting fast, intuitive apps with React, TanStack Start, and full-stack technologies. Explore my work.",
      },
      {
        property: "og:image",
        content: "https://technicallydominion.vercel.app/imgs/dominion.jpg",
      },
      { property: "og:image:width", content: "960" },
      { property: "og:image:height", content: "1280" },
      {
        property: "og:url",
        content: "https://technicallydominion.vercel.app/",
      },
      { property: "og:type", content: "website" },

      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Orji Dominion | Software Developer" },
      {
        name: "twitter:description",
        content:
          "I'm Orji Dominion, a software engineer crafting fast, intuitive apps with React, TanStack Start, and full-stack technologies. Explore my work.",
      },
      {
        name: "twitter:image",
        content: "https://technicallydominion.vercel.app/imgs/dominion.jpg",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/jpeg", href: "/imgs/dominion.jpg" },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning id="top">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              if (localStorage.getItem("theme") === "dark") {
                document.documentElement.classList.add("dark");
              }
            } catch {}`,
          }}
        />
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <Navigations />
            {children}
            <FooterReachOut />
          </MotionConfig>
        </ThemeProvider>

        <Scripts />
      </body>
    </html>
  );
}

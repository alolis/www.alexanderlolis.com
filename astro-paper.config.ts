import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://www.alexanderlolis.com/",
    title: "Alexander's Blog",
    description: "Alexander Lolis on systems, products and teams.",
    author: "Alexander Lolis",
    profile: "https://www.alexanderlolis.com/about/",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github",   url: "https://github.com/alolis" },
    { name: "x",        url: "https://x.com/alexanderlolis" },
    { name: "linkedin", url: "https://www.linkedin.com/in/alexander-lolis-59aa2ab9" },
    { name: "mail",     url: "mailto:alexander.lolis@gmail.com" },
  ],
  shareLinks: [
    { name: "x",        url: "https://x.com/intent/post?url=" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/sharing/share-offsite/?url=",
      linkTitle: "Share this post on LinkedIn",
    },
  ],
});
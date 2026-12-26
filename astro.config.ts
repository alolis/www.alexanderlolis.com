import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeTableWrapper } from "./src/utils/rehypeTableWrapper";
import {
  inlineTocDeprecation,
  rehypeInlineToc,
} from "./src/utils/rehypeInlineToc";
import config from "./astro-paper.config";

// URLs of the posts and pages as the Docusaurus site served them.
const legacyRedirects = {
  "/authorization-in-a-microservices-world": "/posts/authorization-in-a-microservices-world/",
  "/fight-or-flight-breathe-instead": "/posts/fight-or-flight-breathe-instead/",
  "/how-to-pass-the-first-round-of-my-interviews": "/posts/how-to-pass-the-first-round-of-my-interviews/",
  "/how-to-tag-data-in-redis": "/posts/how-to-tag-data-in-redis/",
  "/javascript-objects-cachification": "/posts/javascript-objects-cachification/",
  "/my-2020-reads": "/posts/my-2020-reads/",
  "/my-2021-reads": "/posts/my-2021-reads/",
  "/my-2022-reads": "/posts/my-2022-reads/",
  "/my-2023-reads": "/posts/my-2023-reads/",
  "/my-2024-reads": "/posts/my-2024-reads/",
  "/my-2025-reads": "/posts/my-2025-reads/",
  "/node-js-fork-is-slow-deal-with-it": "/posts/node-js-fork-is-slow-deal-with-it/",
  "/remote-work-tips": "/posts/remote-work-tips/",
  "/riding-the-bull": "/posts/riding-the-bull/",
  "/archive": "/archives/",
};

export default defineConfig({
  site: config.site.url,
  redirects: legacyRedirects,
  integrations: [
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !/\/archives\/?$/.test(page),
    }),
    inlineTocDeprecation(),
  ],
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    // Deprecated: the theme no longer uses remark-toc or remark-collapse. They
    // stay in package.json so a customised config importing them still builds,
    // and are removed in v8.
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeInlineToc,
        rehypeCallouts,
        rehypeTableWrapper,
      ],
    }),
    shikiConfig: {
      themes: { light: "min-light", dark: "night-owl" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      provider: fontProviders.google(),
      fallbacks: ["monospace"],
      weights: [300, 400, 500, 600, 700],
      styles: ["normal", "italic"],
      formats: ["woff", "ttf"],
    },
  ],
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});

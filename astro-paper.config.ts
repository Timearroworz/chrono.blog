import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://chrono.sarl/",
    title: "Chrono Drift",
    description: "Face the Sin, Save the E.G.O.",
    author: "Chrono 时箭",
    profile: "https://chrono.sarl/about/",
    ogImage: "lain.jpg",
    lang: "en",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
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
    { name: "mail",     url: "mailto:chrono@aster.cx" },
    { name: "telegram", url: "https://t.me/Timearrowbot" },
  ],
});

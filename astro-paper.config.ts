import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://chrono.sarl/",
    title: "Chrono Drift",
    description: "Face the Sin, Save the E.G.O.",
    author: "Chrono 时箭",
    profile: "https://chrono.sarl/about/",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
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
      url: "https://github.com/Timearroworz/chrono.blog/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "mail",     url: "mailto:chrono@aster.cx" },
    { name: "telegram", url: "https://t.me/Timearrowbot" },
  ],
  shareLinks: [
    { name: "whatsapp",  url: "https://wa.me/?text=" },
    { name: "facebook",  url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",         url: "https://x.com/intent/post?url=" },
    { name: "telegram",  url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",      url: "mailto:?subject=See%20this%20post&body=" },
  ],
});

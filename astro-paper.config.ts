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
    timezone: "Asia/Shanghai", // 若不在东八区可自行修改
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
    // matrix 通常不在默认图标枚举里；确认 src/types/config.ts 支持后再取消注释
    // { name: "matrix",   url: "https://matrix.to/#/@timearrow:chat.lomia.uk" },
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

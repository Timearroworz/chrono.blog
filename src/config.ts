// 如果原文件顶部有 defineConfig 等 import / 类型引入，请保留原来的引入与 export default 包裹写法
export default {
  site: {
    website: "https://chrono.sarl/", // 换成你的 Cloudflare 实际地址（自定义域名或 *.workers.dev）
    author: "Chrono 时箭",
    profile: "https://chrono.sarl/about/", // 同样换成你的实际地址
    desc: "时箭的博客 · Face the Sin, Save the E.G.O.",
    title: "Chrono Drift", // 想在标签页带上副标题的话可改为 "Chrono Drift - 时箭的博客"
    lang: "zh-CN", // 从 Fuwari 的 zh_CN 改为标准连字符格式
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
    },
    search: "pagefind",
    toc: true,
  },
  // 字段名（href / linkTitle / icon 等）和可用图标请对照原文件的类型定义保留一致
  socials: [
    {
      name: "Mail",
      href: "mailto:chrono@aster.cx",
      linkTitle: "给 Chrono 时箭 发邮件",
      icon: "mail",
    },
    {
      name: "Telegram",
      href: "https://t.me/Timearrowbot",
      linkTitle: "Telegram",
      icon: "telegram",
    },
    {
      name: "Matrix",
      href: "https://matrix.to/#/@timearrow:chat.lomia.uk",
      linkTitle: "Matrix",
      icon: "matrix", // 注意：内置图标库里可能没有 matrix，如构建报错先注释此条或改用自定义图标
    },
  ],
  shareLinks: [],
};

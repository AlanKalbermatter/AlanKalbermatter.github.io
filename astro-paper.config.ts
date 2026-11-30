import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://alankalbermatter.github.io/",
    title: "I'm not a lion, I swear",
    description:
      "Field notes on AI engineering. Sources linked, failures included.",
    author: "Alan Kalbermatter",
    profile: "https://github.com/AlanKalbermatter",
    // No file in public/ under this name, so the generated /og.png is used.
    ogImage: "og-default.png",
    lang: "en",
    timezone: "America/Argentina/Buenos_Aires",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 5,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/AlanKalbermatter/AlanKalbermatter.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/AlanKalbermatter" },
    // TODO(alan): add LinkedIn once you confirm the profile URL
    // { name: "linkedin", url: "https://www.linkedin.com/in/<handle>/" },
  ],
  shareLinks: [
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});

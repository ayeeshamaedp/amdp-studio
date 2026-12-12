/* =========================================================================
   NEW-SITE CONTENT — text for the studio-style portfolio.
   Projects, reels, experience and contact details come from data.js
   (shared with your other portfolio), so edit those there.
   ========================================================================= */

window.STUDIO = {
  wordmark: "ayeesha mae",

  hero: "A marketing & creative director working across brand, social, web and video.",

  // Hero "flags" — the waving images at the top of the page
  heroImages: ["assets/adesso-cover.webp", "assets/church-momentum.webp", "assets/dolce-cover.webp"],

  // The big statement under the hero. Words in [[double brackets|#/work/slug]] become underlined links.
  statement:
    "I’m a marketing and creative director based in Quezon City, partnering with brands at the moments that matter: launching, growing or starting again. Recently that meant [[Adesso|#/work/adesso]], [[Which Real Estate Agent|#/work/which-real-estate-agent]], and [[Church Graphics|#/work/church-graphics]].",

  services: [
    { title: "Brand & Campaigns", img: "assets/adesso-cover.webp", to: "#/work/adesso",
      items: ["Brand Strategy", "Logo & Visual Identity", "Campaign Creative", "Print & Out-of-Home", "Packaging"] },
    { title: "Social Media & Content", img: "assets/nooch-cover.webp", to: "#/work/nooch",
      items: ["Content Strategy & Calendars", "Social Graphics & Carousels", "Meta Ads", "Email Campaigns (Klaviyo)", "KPI & Performance Reports"] },
    { title: "Websites & UI/UX", img: "assets/wrea-site.webp", to: "#/work/which-real-estate-agent",
      items: ["UX Research", "UI Design in Figma", "Landing Pages", "WordPress · Webflow · Elementor", "HTML/CSS Templates"] },
    { title: "Video & Reels", img: "assets/reels-cover.webp", to: "#reels",
      items: ["Short-form Video", "Reels Editing", "Motion Graphics", "Generative AI Video (Higgsfield)"] },
    { title: "AI & Automation", img: "assets/odyssey-cover.webp", to: "#about",
      items: ["AI Workflow Automation", "AI Agents (Claude, ChatGPT)", "Automated KPI Reporting", "Email & Browser Automation"] }
  ],

  // Order of the Works list. Slugs come from data.js projects, plus the case study below.
  works: ["adesso", "church-graphics", "which-real-estate-agent", "divine", "nooch", "dolce-far-niente", "odyssey"],

  caseStudy: {
    slug: "which-real-estate-agent", title: "Which Real Estate Agent", tags: "RESEARCH · UX · UI · MARKETING",
    cover: "assets/wrea-site.webp",
    blurb: "A full-funnel design engagement combining research, UX, UI and marketing strategy for a real estate agent-matching platform — built to convert visitors into qualified leads without sacrificing usability.",
    role: "Director of Marketing / UI-UX", client: "Australia · 2024"
  },

  socials: [
    { label: "Behance", key: "behance" },
    { label: "LinkedIn", key: "linkedin" },
    { label: "Canva", key: "canva" }
  ]
};

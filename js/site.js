/* =========================================================================
   NEW-SITE CONTENT — text for the studio-style portfolio.
   Projects, reels, experience and contact details come from data.js
   (shared with your other portfolio), so edit those there.
   ========================================================================= */

window.STUDIO = {
  wordmark: "ayeesha mae",
  city: "QUEZON CITY, PH",
  timeZone: "Asia/Manila",

  /* ---------------- Home ---------------- */
  hero: "A marketing & creative director working across brand, social, web and video.",
  heroImages: ["assets/adesso-cover.webp", "assets/church-momentum.webp", "assets/dolce-cover.webp"],
  // Words in [[double brackets|/link]] become underlined links.
  statement:
    "I’m a marketing and creative director based in Quezon City, partnering with brands at the moments that matter: launching, growing or starting again. Recently that meant [[Adesso|/works/adesso]], [[Which Real Estate Agent|/works/which-real-estate-agent]], and [[Church Graphics|/works/church-graphics]].",

  /* ---------------- What I do (home accordion + services page) ----------------
     intro: {{keyword}} gets a hover card; its text comes from `terms` below. */
  services: [
    { id: "brand", title: "Brand & Campaigns", img: "assets/adesso-cover.webp",
      items: ["Brand Strategy", "Logo & Visual Identity", "Campaign Creative", "Print & Out-of-Home", "Packaging"],
      intro: "Most projects start with {{brand strategy}}: who the brand is and how it sounds. From there I build a {{visual identity}}, carry it into {{campaigns}} across print and out-of-home, and onto {{packaging}}.",
      rows: [
        { name: "Identity", line: "Logo, colour, type and a simple brand guide", details: "Logo suite, colour palette, typography, brand voice notes and a short guide your team can follow." },
        { name: "Campaign", line: "A launch or seasonal campaign, start to finish", details: "Concept, key visual, copy, and every format you need — social, print, OOH and digital ads." },
        { name: "Packaging", line: "Labels, boxes and bags that sell on the shelf", details: "Packaging layouts, dielines prep, mockups and print-ready files." }
      ],
      also: "Event graphics, merch, stationery, presentation decks, brand refreshes.",
      works: ["adesso", "divine", "nooch"] },
    { id: "social", title: "Social Media & Content", img: "assets/nooch-cover.webp",
      items: ["Content Strategy & Calendars", "Social Graphics & Carousels", "Meta Ads", "Email Campaigns (Klaviyo)", "KPI & Performance Reports"],
      intro: "Good social starts with a {{content strategy}}, then a steady rhythm of {{carousels}} and posts, {{Meta ads}} that earn their spend, {{email}} that gets opened — and {{KPI reports}} that show what worked.",
      rows: [
        { name: "Monthly content", line: "Calendar, graphics and captions every month", details: "Editorial calendar, on-brand graphics and carousels, captions and scheduling." },
        { name: "Ads & email", line: "Meta ads and Klaviyo email campaigns", details: "Ad creative and testing, email design and flows, all built to convert." },
        { name: "Reporting", line: "Clear KPI and performance reports", details: "Monthly reports across Instagram and Facebook with what to do next." }
      ],
      also: "Community management, influencer briefs, social audits.",
      works: ["church-graphics", "nooch", "odyssey"] },
    { id: "web", title: "Websites & UI/UX", img: "assets/wrea-site.webp",
      items: ["UX Research", "UI Design in Figma", "Landing Pages", "WordPress · Webflow · Elementor", "HTML/CSS Templates"],
      intro: "Websites that convert start with {{UX research}}, become clear {{UI design}} in Figma, and get built as fast {{landing pages}} or full sites on {{WordPress or Webflow}}.",
      rows: [
        { name: "Landing page", line: "One focused page that turns visits into leads", details: "Structure, copy, design and build, with forms and analytics connected." },
        { name: "Website", line: "A full marketing site you can update yourself", details: "Sitemap, UX, UI in Figma, build on WordPress or Webflow, SEO basics." },
        { name: "UX audit", line: "Find what's stopping people from converting", details: "Review, recommendations and redesigned key screens." }
      ],
      also: "Email templates, HTML/CSS templates, site maintenance.",
      works: ["which-real-estate-agent", "odyssey", "adesso"] },
    { id: "video", title: "Video & Reels", img: "assets/reels-cover.webp",
      items: ["Short-form Video", "Reels Editing", "Motion Graphics", "Generative AI Video (Higgsfield)"],
      intro: "Short-form that stops the scroll: {{reels editing}}, {{motion graphics}} and {{AI video}} made with Higgsfield, cut for each platform.",
      rows: [
        { name: "Reels", line: "Edited reels for Instagram, TikTok and Facebook", details: "Editing, captions, music, hooks and CTAs, delivered in every ratio." },
        { name: "AI video ads", line: "On-brand video ads made with generative AI", details: "Prompting, shot selection, edit and captions — fast and affordable." }
      ],
      also: "Thumbnails, motion logos, event recaps.",
      works: ["divine", "nooch", "church-graphics"] },
    { id: "ai", title: "AI & Automation", img: "assets/odyssey-cover.webp",
      items: ["AI Workflow Automation", "AI Agents (Claude, ChatGPT)", "Automated KPI Reporting", "Email & Browser Automation"],
      intro: "Less busywork, more creative time: {{AI workflows}} and {{AI agents}} that handle emails, scheduling and {{reporting}} for you.",
      rows: [
        { name: "Workflow setup", line: "Automate a repetitive task end to end", details: "Map the task, build the workflow with Claude or ChatGPT, and hand it over documented." }
      ],
      also: "AI-assisted design production, prompt libraries for teams.",
      works: ["which-real-estate-agent", "church-graphics", "adesso"] }
  ],

  terms: {
    "brand strategy": "The thinking before the design: who the brand is for, where it stands and how it speaks.",
    "visual identity": "Logo, colours, type and imagery that make the brand instantly recognisable.",
    "campaigns": "One idea carried across every channel — social, print, out-of-home and ads.",
    "packaging": "Labels, boxes and bags designed to stand out and sell.",
    "content strategy": "What to post, for whom, and why — planned in a calendar you can follow.",
    "carousels": "Swipeable posts that teach, sell or tell a story slide by slide.",
    "Meta ads": "Paid Facebook and Instagram ads, designed and tested to earn their spend.",
    "email": "Klaviyo campaigns and flows that people actually open.",
    "KPI reports": "Monthly numbers in plain language, with what to do next.",
    "UX research": "Understanding users and competitors before drawing a single screen.",
    "UI design": "Clean, clickable screens designed in Figma.",
    "landing pages": "Single focused pages built to turn visitors into leads.",
    "WordPress or Webflow": "Sites you can update yourself, no developer needed.",
    "reels editing": "Hooks, pacing, captions and music cut for each platform.",
    "motion graphics": "Animated type and graphics that make edits feel premium.",
    "AI video": "Generative video ads made with Higgsfield — fast, on brand, affordable.",
    "AI workflows": "Repeat tasks automated with Claude and ChatGPT.",
    "AI agents": "Assistants connected to your inbox and tools that do the legwork.",
    "reporting": "KPI reports pulled and written up automatically."
  },

  /* ---------------- Works ---------------- */
  works: ["adesso", "church-graphics", "which-real-estate-agent", "divine", "nooch", "dolce-far-niente", "odyssey"],
  // Short descriptions shown on hover and on each project page — edit freely.
  blurbs: {
    "adesso": "A playful identity for Adesso — logo, packaging and social assets that make every cookie moment feel like now.",
    "church-graphics": "Event key visuals and social graphics for church conferences, youth nights and worship events.",
    "divine": "A campaign across out-of-home, social and film, built around one simple, confident idea.",
    "nooch": "Packaging, social and film for Nooch — bold colour and appetite appeal on every shelf and feed.",
    "dolce-far-niente": "An editorial poster series celebrating the sweetness of doing nothing.",
    "odyssey": "Brand, app screens and social for Odyssey, a mental-health and coaching app."
  },
  caseStudy: {
    slug: "which-real-estate-agent", title: "Which Real Estate Agent", tags: "RESEARCH · UX · UI · MARKETING",
    cover: "assets/wrea-site.webp",
    blurb: "A full-funnel design engagement combining research, UX, UI and marketing strategy for a real estate agent-matching platform — built to convert visitors into qualified leads without sacrificing usability.",
    role: "Director of Marketing / UI-UX", client: "Australia · 2024"
  },

  /* ---------------- About ---------------- */
  aboutIntro: "Ayeesha Mae is an independent [[marketing|/services#social]] and [[creative director|/services#brand]] in Quezon City, Philippines, taking brands from the first sketch to the finished campaign.",
  aboutMore: "Over 9 years I’ve led brand, social, web and video work for nonprofits, real estate, e-commerce and wellness brands — in Australia, Canada, the US and at home. Every project starts in the sketchbook, and you talk directly to the person doing the work.",
  markText: "This is my mark, as it first appeared in the sketchbook. I draw by hand first, because a pencil makes you decide what matters before software makes everything look finished.",
  markText2: "AMDP — my initials, Ayeesha Mae Davalos Panotolan. Short enough to sign on anything.",
  // Working hours in Quezon City time (24h) for the time-zone chart.
  workHours: [9, 18],
  clientsWhere: "Australia, Canada, the United States, the Philippines",
  howRemote: "Email, WhatsApp, Google Meet — a reply within one working day",

  /* ---------------- Contact ---------------- */
  interests: ["Branding", "Social media", "Website / UI-UX", "Video & reels", "Not sure yet"],

  socials: [
    { label: "Behance", key: "behance" },
    { label: "LinkedIn", key: "linkedin" },
    { label: "Canva", key: "canva" }
  ]
};

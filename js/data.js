/* =========================================================================
   SITE CONTENT — edit this file to update text, links and images.
   Everything on the site reads from here, so you rarely need to touch
   app.js or the HTML.
   ========================================================================= */

window.SITE = {
  name: "Ayeesha Mae Panotolan",
  role: "DIRECTOR OF MARKETING & CREATIVE",
  email: "sheydpanotolan@gmail.com",
  phone: "0997 084 5769",
  phoneHref: "tel:+639970845769",
  location: "Metro Manila, Philippines",
  links: {
    behance: "https://www.behance.net/ayeeshamaedp",
    linkedin: "https://www.linkedin.com/in/ayeeshamaedp/",
    // Fill these in when you have them; empty links fall back to Behance.
    canva: "https://smm-ayeesha.my.canva.site/portfolio",
    figmaPrototype: "https://www.figma.com/proto/BshqjV222yLnnf1I8ysnAA/Graphics-Portfolio-2026",
    caseStudyLive: "https://whichrealestateagent.com.au/",
    caseStudyFigma: "https://www.figma.com/proto/k5MWaEk1B8ymOatEOKa8Fd/UI-UX-design-case-study"
  },

  /* ---------- Desktop icons (x / y are positions on a 1440×900 desktop, laid out in a tidy grid) ---------- */
  icons: [
    { type: "folder", label: "Graphic Design", x: 110, y: 150, peek: "assets/adesso-cover.webp", to: "#/work/graphic-design" },
    { type: "folder", label: "UI-UX Design", x: 110, y: 270, peek: "assets/odyssey-cover.webp", to: "#/work/ui-ux" },
    { type: "folder", label: "Video Reels", x: 110, y: 390, peek: "assets/reels-cover.webp", to: "#/reels" },
    { type: "file", label: "about.txt", ext: "TXT", x: 230, y: 150, to: "#/about" },
    { type: "file", label: "resume.pdf", ext: "PDF", x: 230, y: 270, to: "#/resume" },
    { type: "photo", label: "ayeesha.jpg", x: 1234, y: 150, img: "assets/ayeesha-2027.webp", to: "#/about" },
    { type: "file", label: "wrea-case-study.fig", ext: "FIG", x: 230, y: 510, to: "https://www.figma.com/proto/k5MWaEk1B8ymOatEOKa8Fd/UI-UX-design-case-study" },
    { type: "file", label: "contact.txt", ext: "TXT", x: 230, y: 390, to: "#/contact" },
    { type: "folder", label: "Archive 2017–26", x: 110, y: 510, peek: "assets/dolce-cover.webp", to: "#/work/graphic-design" },
    { type: "photo", label: "adesso.png", x: 1114, y: 150, img: "assets/adesso-cover.webp", to: "#/work/graphic-design/adesso" },
    { type: "photo", label: "nooch.png", x: 1114, y: 270, img: "assets/nooch-cover.webp", to: "#/work/graphic-design/nooch" },
    { type: "photo", label: "dolce.png", x: 1114, y: 390, img: "assets/dolce-cover.webp", to: "#/work/graphic-design/dolce-far-niente" },
    { type: "photo", label: "odyssey.png", x: 1234, y: 390, img: "assets/odyssey-cover.webp", to: "#/work/graphic-design/odyssey" },
    { type: "photo", label: "divine-ooh.jpg", x: 1234, y: 270, img: "assets/divine-cover.webp", to: "#/work/graphic-design/divine" }
  ],

  /* Mobile home grid (order + short labels) */
  mobileIcons: [
    { type: "folder", label: "Graphic", peek: "assets/adesso-cover.webp", to: "#/work/graphic-design" },
    { type: "folder", label: "UI-UX", peek: "assets/odyssey-cover.webp", to: "#/work/ui-ux" },
    { type: "folder", label: "Reels", peek: "assets/reels-cover.webp", to: "#/reels" },
    { type: "file", label: "about.txt", ext: "TXT", to: "#/about" },
    { type: "file", label: "resume.pdf", ext: "PDF", to: "#/resume" },
    { type: "photo", label: "ayeesha.jpg", img: "assets/ayeesha-2027.webp", to: "#/about" },
    { type: "file", label: "contact.txt", ext: "TXT", to: "#/contact" },
    { type: "folder", label: "Archive", peek: "assets/dolce-cover.webp", to: "#/work/graphic-design" }
  ],

  /* Nav dial, clockwise from the top */
  dial: [
    { label: "WORK", to: "#/work" },
    { label: "ABOUT", to: "#/about" },
    { label: "EXPERIENCE", to: "#/experience" },
    { label: "REELS", to: "#/reels" },
    { label: "CONTACT", to: "#/contact" }
  ],

  /* ---------- ~/work ---------- */
  workFolders: [
    { n: "01", title: "Graphic Design", tags: "BRAND · SOCIAL · PRINT", img: "assets/adesso-cover.webp", to: "#/work/graphic-design" },
    { n: "02", title: "UI/UX Design", tags: "WEB · PRODUCT · CONVERSION", img: "assets/odyssey-cover.webp", to: "#/work/ui-ux" },
    { n: "03", title: "Video / Reels", tags: "REAL ESTATE · BRANDING · SOCIAL", img: "assets/reels-cover.webp", to: "#/reels" }
  ],

  /* ---------- Graphic design projects ---------- */
  projects: [
    { slug: "adesso", n: "01", title: "Adesso", tags: "BRAND IDENTITY · CAFÉ", cover: "assets/adesso-cover.webp",
      items: [{"src": "assets/adesso-cover.webp", "h": 780}, {"src": "assets/ac99949ab79501ea.webp", "h": 694}, {"src": "assets/78cc6e834a3df460.webp", "h": 694}, {"src": "assets/b2d218aa1d3423d2.webp", "h": 594}, {"src": "assets/8ab00dad49ca0bd3.webp", "h": 694}, {"src": "assets/619a20c93538bdd5.webp", "h": 694}, {"src": "assets/5c7861b644c7b57c.webp", "h": 399}, {"src": "assets/4485a257e1281cb1.webp", "h": 694}, {"src": "assets/3d83b8d14880bb77.webp", "h": 694}] },
    { slug: "church-graphics", n: "02", title: "Church Graphics", tags: "CHURCH · EVENTS · SOCIAL", cover: "assets/church-cover.webp", layout: "grid",
      items: [{"src": "assets/church-intimos.webp", "w": 1236, "h": 1372}, {"src": "assets/church-2027-events.webp", "w": 1296, "h": 1740}, {"src": "assets/church-momentum.webp", "w": 1272, "h": 1736}, {"src": "assets/church-not-lucky.webp", "w": 1240, "h": 964}, {"src": "assets/church-chosen-generation.webp", "w": 816, "h": 632}] },
    { slug: "divine", n: "03", title: "Divine", tags: "CAMPAIGN · OOH · FILM", cover: "assets/divine-cover.webp",
      items: [{"src": "assets/6d0f4fedd1c809cd.webp", "h": 585}, {"src": "assets/reels-cover.webp", "h": 586, "film": true}, {"src": "assets/e8ee797a69bf4420.webp", "h": 1300}, {"src": "assets/fceaa8ff8852c57b.webp", "h": 586, "film": true}, {"src": "assets/bdc3361ea50334af.webp", "h": 586, "film": true}, {"src": "assets/587afc73ff6deae2.webp", "h": 1040}, {"src": "assets/1d11cc4556f92171.webp", "h": 1040, "film": true}, {"src": "assets/bd8c02cfdc5c2566.webp", "h": 586, "film": true}, {"src": "assets/2a6d707175debc47.webp", "h": 1300, "film": true}, {"src": "assets/117435a22269b5b9.webp", "h": 1300}, {"src": "assets/divine-cover.webp", "h": 586}, {"src": "assets/83486314e23243fb.webp", "h": 586}] },
    { slug: "nooch", n: "04", title: "Nooch", tags: "PACKAGING · SOCIAL · FILM", cover: "assets/nooch-cover.webp",
      items: [{"src": "assets/bd351bbe1e488cb9.webp", "h": 586}, {"src": "assets/f7e5f0d6afdbd895.webp", "h": 586, "film": true}, {"src": "assets/d4c25005dada2a32.webp", "h": 575, "film": true}, {"src": "assets/nooch-cover.webp", "h": 1163}, {"src": "assets/9ba8dc6bebe0d702.webp", "h": 1164}, {"src": "assets/2763468c410a31ed.webp", "h": 575, "film": true}, {"src": "assets/4a76775bec1bdf7f.webp", "h": 577}, {"src": "assets/8c3fc2983ce02d42.webp", "h": 1021}, {"src": "assets/e1cfd906faa4b0ac.webp", "h": 1020, "film": true}, {"src": "assets/3397a9966dbf9cee.webp", "h": 575, "film": true}, {"src": "assets/7728fe6b0a33accc.webp", "h": 1021, "film": true}, {"src": "assets/0723dd12aa820220.webp", "h": 1020}, {"src": "assets/a433d62935666696.webp", "h": 576}] },
    { slug: "dolce-far-niente", n: "05", title: "Dolce Far Niente", tags: "POSTER SERIES · EDITORIAL", tileTags: "POSTER SERIES", cover: "assets/dolce-cover.webp",
      items: [{"src": "assets/dolce-cover.webp", "h": 743}, {"src": "assets/013ab04c679e1682.webp", "h": 1456}, {"src": "assets/ccf97b0f9a167736.webp", "h": 743}, {"src": "assets/65e23c7aa2b1d0eb.webp", "h": 743}] },
    { slug: "odyssey", n: "06", title: "Odyssey", tags: "BRAND · APP · SOCIAL", cover: "assets/odyssey-cover.webp",
      items: [{"src": "assets/0dc0424600ff4391.webp", "h": 585}, {"src": "assets/fb1b54149137d314.webp", "h": 1460}, {"src": "assets/6e2242cc3eb15783.webp", "h": 588}, {"src": "assets/838b8280f25805ec.webp", "h": 585}, {"src": "assets/odyssey-cover.webp", "h": 693}] }

  ],

  /* ---------- Experience ---------- */
  roles: [
    { dates: "MAY 2017 — PRESENT", title: "Marketing & Creative Specialist", company: "Freelance", where: "Remote · CA / US / AU",
      details: [
        "Lead end-to-end marketing and creative projects — strategy, content, design, web, copywriting and performance reporting — for nonprofit, real estate, e-commerce and wellness brands.",
        "AI Automation: design and run AI-powered workflows with Claude and ChatGPT that automate recruiting emails, team scheduling, KPI performance reports and design production.",
        "Recruitment Operations: automated a creative studio's hiring communications end to end — screening notices, assessments and follow-ups to 180+ candidates through AI agents connected to Gmail.",
        "Generative AI Video: produce on-brand short-form video ads with Higgsfield, from prompting and shot selection through editing, captions and CTAs."
      ] },
    { dates: "MAR 2026 — SEP 2026", title: "Art Director", company: "AMP Studio Co.", where: "Remote · Full-time",
      details: [
        "Directed creative projects from strategy and concept through final execution.",
        "Managed remote creative team operations, priorities, reviews and quality standards.",
        "Developed and ran content creator and graphic design assessments for recruitment."
      ] },
    { dates: "MAY 2025 — MAR 2026", title: "Forms Designer", company: "Lonewolf Real Estate Technology", where: "BGC, Taguig, PH",
      details: [
        "Designed the full range of real estate forms and documents for transactions on Lonewolf's platform.",
        "Converted source paperwork into clean, standardised digital forms; maintained the document library."
      ] },
    { dates: "AUG 2024 — MAY 2025", title: "Digital Marketing Specialist", company: "Move Origin", where: "Australia · Remote",
      details: [ "Social media operations, editorial calendars, graphics, carousels, video and conversion-focused email campaigns." ] },
    { dates: "FEB 2024 — AUG 2024", title: "Director of Marketing & Social Media Manager", company: "Which Real Estate Agent", where: "Australia · Remote",
      details: [ "Led marketing and social media operations; social campaigns; SEO to improve rankings, traffic and conversions." ] },
    { dates: "JAN 2024 — AUG 2024", title: "UI/UX Designer & Social Media Manager", company: "United Sleep Apnea", where: "Australia · Remote",
      details: [ "Marketing assets within healthcare brand guidelines; optimised website UI/UX for conversion." ] },
    { dates: "JAN 2023 — JAN 2024", title: "Template Developer", company: "Domain AU", where: "Australia · Hybrid",
      details: [ "HTML/CSS website templates with the design team using Adobe Creative Suite and front-end skills." ] }
  ],

  expertise: [
    { title: "Leadership & Strategy", text: "Marketing Strategy · Creative Direction · Art Direction · Brand Strategy & Management · Integrated Campaigns · Team Leadership · Creative Operations · Project Management · Client & Stakeholder Management" },
    { title: "Marketing", text: "Digital Marketing · Content Strategy · Social Media · Meta Ads · Lead Generation · SEO · Email (Klaviyo) · CRM · Analytics & KPI Reporting · Google Analytics" },
    { title: "AI & Automation", text: "AI Workflow Automation · AI Agents (Claude, ChatGPT) · Generative AI Video (Higgsfield) · Prompt Engineering · Email & Browser Automation · AI-Assisted Design & Reporting" },
    { title: "Creative & Production", text: "Graphic Design · Brand Identity · Real Estate Forms & Document Design · Print & Digital Ads · Short-Form Video · Motion Graphics · Copywriting · UI/UX · Landing Pages" },
    { title: "Tools", text: "Adobe Creative Suite · Figma · Canva · Klaviyo · Higgsfield · WordPress · Elementor · Webflow · HTML/CSS · Google Analytics · Meta Business Suite" }
  ],

  education: [
    { title: "Bachelor of Fine Arts and Design", sub: "Major in Advertising Arts · University of Santo Tomas, Manila", meta: "2019 – 2023 · CUM LAUDE" },
    { title: "Ministry IV, Ministry and Discipleship", sub: "Alphacrucis College, Australia", meta: "2024 – 2025" }
  ],
  certifications: [
    { title: "HubSpot Academy — Digital Marketing", meta: "2022" },
    { title: "Kurso PH — Social Media Management; Graphic Design: Canva, WordPress & Marketing", meta: "2023" },
    { title: "LinkedIn Learning — Advanced Content Marketing; UX Design and Research; Social Media Marketing for Small Business", meta: "2024" }
  ],
  volunteer: [
    { title: "Creative Designer, Event Coordinator & Technology Team", sub: "Favor Church Manila — creative content for events and campaigns, young adult events, website, livestreaming and network infrastructure.", meta: "DEC 2022 – PRESENT" },
    { title: "Operations Head", sub: "UST CFAD COMELEC — student election operations, voter registration, ballots and polling logistics.", meta: "AUG 2020 – FEB 2021" },
    { title: "Executive Associate to the PRO", sub: "UST UNESCO Club — co-organised events, workshops and conferences.", meta: "SEP 2021 – MAR 2022" }
  ],

  /* ---------- Reels ---------- */
  /* The first 6 show by default; "Show all" reveals the rest.
     post = the code in the Instagram link (instagram.com/p/CODE/).
     cover image = assets/reel-CODE.webp (a "-" in the code becomes "_").
     likes/comments are optional — leave them "" and the card says so. */
  reels: [
    { handle: "dawn.forkenbrock", post: "DXmPIdlzoXl", cat: "REAL ESTATE", likes: "329.1K", comments: "5.9K" },
    { handle: "stoltzco", post: "DavblSuxQo0", cat: "BRANDING", likes: "286.4K", comments: "1.4K" },
    { handle: "binvested", post: "Db7mQEkFh_P", cat: "REAL ESTATE", likes: "153.3K", comments: "259" },
    { handle: "wolfeofrealestate", post: "DZDQ1NAPoY4", cat: "REAL ESTATE", likes: "40.9K", comments: "901" },
    { handle: "gregzyn", post: "DeAX6P-isTp", cat: "OTHER", likes: "6.4K", comments: "122" },
    { handle: "viadellartecollections", post: "DaLJDrio8QL", cat: "BRANDING", likes: "180", comments: "1" },
    { handle: "tfcpeople", post: "DgTXvl1yl8s", cat: "CHURCH", likes: "5.4K", comments: "3" },
    { handle: "upcaustralia", post: "DTL9e6Ik4y3", cat: "CHURCH", likes: "5K", comments: "28" },
    { handle: "pmcc4wnova", post: "DgCHTLPB8GK", cat: "CHURCH", likes: "2.4K", comments: "4" },
    { handle: "elevation.raleigh", post: "DWMh3ZTADVI", cat: "CHURCH", likes: "612", comments: "25" },
    { handle: "cgc.chosengen", post: "De6He-MiY2q", cat: "CHURCH", likes: "211", comments: "0" },
    { handle: "levistance.official", post: "Dcuv6Swzaww", cat: "BRANDING", likes: "34K", comments: "70" },
    { handle: "ag.barista", post: "Dbf3JJlqe6u", cat: "BRANDING", likes: "33.1K", comments: "210" },
    { handle: "metahomegroupltd", post: "DaAO1n-stQV", cat: "REAL ESTATE", likes: "10.3K", comments: "25" },
    { handle: "precise.constructions", post: "DZeYvOMOsaT", cat: "REAL ESTATE", likes: "3.6K", comments: "29" },
    { handle: "thefamilybuilderspk", post: "DbfymWWDOCI", cat: "REAL ESTATE", likes: "", comments: "" },
    { handle: "urbanproperties.dxb", post: "DTsQbv4D0su", cat: "REAL ESTATE", likes: "", comments: "" },
    { handle: "heather_leal_waller", post: "DaV8AhQsml9", cat: "REAL ESTATE", likes: "", comments: "" },
    { handle: "tiara.carolinasrealestate", post: "DcI_UThBDBw", cat: "REAL ESTATE", likes: "", comments: "" },
    { handle: "theplatterdotco", post: "DbF9sz1p-K7", cat: "BRANDING", likes: "", comments: "" },
    { handle: "chitra.atelier", post: "DcwGDUjPDaV", cat: "BRANDING", likes: "", comments: "" },
    { handle: "sonnyacademia", post: "Dc_2hfJhG5q", cat: "SOCIAL MEDIA", likes: "", comments: "" },
    { handle: "tigrangertz", post: "DWKr5RzD6Aj", cat: "SOCIAL MEDIA", likes: "", comments: "" }
  ],
  reelFilters: ["ALL", "REAL ESTATE", "BRANDING", "CHURCH", "SOCIAL MEDIA", "OTHER"],
  films: [
    { title: "Divine — Video on Demand", img: "assets/fceaa8ff8852c57b.webp", to: "#/work/graphic-design/divine" },
    { title: "Divine — Case Study", img: "assets/reels-cover.webp", to: "#/work/graphic-design/divine" },
    { title: "Nooch — Brand Header", img: "assets/f7e5f0d6afdbd895.webp", to: "#/work/graphic-design/nooch" }
  ]
};

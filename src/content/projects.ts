export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  details: string[];
  stack: string[];
  links: ProjectLink[];
  /** 16:9 artwork in public/work. Projects without public screens use a typographic panel instead. */
  image?: { src: string; alt: string };
  figure?: { value: string; label: string; tone: "red" | "ink" };
  /** Shown wherever the artwork could be mistaken for a real product screen. */
  artworkNote?: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "jomlocal",
    title: "JomLocal",
    kind: "Trip planning app, co-founder",
    summary: "An AI-powered trip planner for Android and iOS that surfaces local places and travel experiences in Perlis, Malaysia.",
    details: [
      "Co-building the mobile app with React Native and Expo for both Android and iOS.",
      "Plans trips with AI and points travellers to hidden local gems instead of the usual stops.",
    ],
    stack: ["React Native", "Expo", "AI trip planning"],
    links: [{ label: "Visit jomlocal.com", href: "https://jomlocal.com" }],
    image: { src: "/work/jomlocal.webp", alt: "JomLocal website headline: Discover Perlis, Your Way" },
  },
  {
    slug: "rafeq",
    title: "Rafeq",
    kind: "Education website and its CRM",
    summary: "The public website for my education agency, and the CRM that runs the work behind it.",
    details: [
      "Website: an Arabic and English site where students search 16 partner universities and 1,690 programs in Malaysia, with study guides and a currency converter.",
      "CRM: an 11-stage student pipeline, private document storage behind policy-gated routes, and an append-only audit log.",
      "CRM: strict separation between Admin and Counsellor roles.",
      "CRM: 276 passing tests, with every authorization rule that allows something paired with a test that denies it.",
    ],
    stack: ["React", "Vite", "Laravel", "PostgreSQL", "Inertia"],
    links: [{ label: "Visit rafeq-edu.com", href: "https://rafeq-edu.com/" }],
    image: { src: "/work/rafeq.webp", alt: "Rafeq website headline: Your companion for studying in Malaysia and China, above a university search" },
  },
  {
    slug: "mada-erp",
    title: "MADA ERP",
    kind: "Business system for factories",
    summary: "One Arabic-first system that follows a factory from buying raw materials to paying salaries and seeing the profit.",
    details: [
      "Connects purchasing, stock, production, sales, accounting and payroll, so each step feeds the next instead of living in separate spreadsheets.",
      "Works out what each product really costs from its materials, labour, overhead and scrap.",
      "Every figure on the dashboard and income statement comes from posted accounting entries.",
      "Each role sees only what it needs: a production worker can open an order but never its costs, and the server enforces it.",
      "The live demo has two fictional Sudanese factories and eight roles to try, in Arabic or English. Its data resets every night.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
    links: [{ label: "Try the live demo", href: "https://mada-factory-demo.vercel.app/login" }],
    image: { src: "/work/mada-erp.webp", alt: "MADA ERP owner dashboard in Arabic with sales, costs, gross profit and cash" },
    artworkNote: "Demo version with fictional company data",
  },
  {
    slug: "baldguard-ai",
    title: "BaldGuard AI",
    kind: "Computer vision web app",
    summary: "A full-stack app that analyses scalp photos and never stores the images.",
    details: [
      "Privacy-first design: photos are analysed and never kept.",
      "Audited AI-assisted code against a written rules file, then added backend upload validation, safe error handling and an XSS fix.",
      "Removed fake fallback results and added a 24-test pytest suite.",
    ],
    stack: ["Next.js", "FastAPI", "OpenAI Vision", "Firebase Hosting"],
    links: [{ label: "View the code", href: "https://github.com/Ahmeed-Gado/-BaldAi" }],
    image: { src: "/work/baldguard-ai.webp", alt: "BaldGuard AI landing page with a Start Free Scan button" },
  },
  {
    slug: "unisiraj-app",
    title: "UniSIRAJ Student Portal",
    kind: "Redesign concept",
    summary: "A clickable prototype of a simpler student app, proposed to university management.",
    details: [
      "A mobile web prototype with a clean, simple interface for schedules, results and notifications.",
      "Proposed to UniSIRAJ management as a redesign of the current student app.",
    ],
    stack: ["Mobile web app", "Vercel"],
    links: [{ label: "Open the prototype", href: "https://unisiraj-student-app.vercel.app/#/login" }],
    image: { src: "/work/unisiraj-app.webp", alt: "UniSIRAJ student app prototype showing the lecture schedule on a phone" },
    artworkNote: "Independent redesign concept with demo data",
  },
  {
    slug: "velvet",
    title: "VELVET",
    kind: "Logistics and delivery marketplace",
    summary: "Orders, delivery and payments in one marketplace, with every major decision written down.",
    details: [
      "Documented through more than 100 architecture decision records.",
      "Security reviews caught an IDOR, a gap in MFA setup and a concurrency issue in the audit hash chain.",
    ],
    stack: ["Laravel", "PostgreSQL"],
    links: [],
    figure: { value: "100+", label: "architecture decision records", tone: "ink" },
  },
  {
    slug: "smart-parking",
    title: "Smart Parking System",
    kind: "Final year project",
    summary: "ESP32 sensors report each parking slot to a live web dashboard.",
    details: [
      "My final year project for the Bachelor of IT in Internet of Things.",
      "ESP32 hardware sends slot status to Firebase, and a web dashboard shows it live.",
    ],
    stack: ["ESP32", "Firebase", "Web dashboard"],
    links: [
      { label: "Open the dashboard", href: "https://unisiraj-parking-2026.web.app/parking" },
      { label: "View the code", href: "https://github.com/Ahmeed-Gado/UniSiraj-IOT-Prking-System" },
    ],
    image: { src: "/work/smart-parking.webp", alt: "Live parking dashboard showing five slots, A1 to A5" },
  },
];

export const moreProjects: Project[] = [
  {
    slug: "asia-surface",
    title: "Asia Surface & Coating",
    kind: "Client website in Odoo",
    summary: "An Odoo website for a thermal coating company that serves the oil and gas industry.",
    details: [
      "Built with Odoo Website during my internship at Ace Star Tech, starting from an Odoo template and customising it with injected code.",
      "Covers the company's coating services, the industries it supports, a component gallery and a quote request.",
    ],
    stack: ["Odoo Website", "Custom code injection"],
    links: [{ label: "Visit the website", href: "https://asti-my-proweld-2.odoo.com/" }],
    image: { src: "/work/asia-surface.webp", alt: "Asia Surface website headline: Thermal Coating and Surface Restoration for Oilfield Components" },
  },
  {
    slug: "ace-star-tech",
    title: "Ace Star Tech website",
    kind: "Company website",
    summary: "The company website I built during my internship.",
    details: ["Built with React, Vite, TypeScript and Tailwind CSS while interning at Ace Star Tech System Integration."],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Visit the website", href: "https://acetechsi.vercel.app/" }],
    image: { src: "/work/ace-star-tech.webp", alt: "Ace Star Tech about page headline: Bridging Singapore and Malaysia Through Technology" },
  },
  {
    slug: "acestartech-academy",
    title: "AceStarTech Academy",
    kind: "Education LMS",
    summary: "Full-stack features for a training platform.",
    details: ["Delivered full-stack features on the academy's learning platform during my internship."],
    stack: ["Full stack", "LMS"],
    links: [{ label: "Visit the academy", href: "https://acestartechacademy.com/" }],
    image: { src: "/work/acestartech-academy.webp", alt: "AceStarTech Academy home page headline: Master AI and Tech Skills That Matter" },
  },
  {
    slug: "saham",
    title: "Saham",
    kind: "Marketing agency website",
    summary: "An animated agency website in English and Arabic.",
    details: ["A marketing agency website with English and Arabic versions."],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    links: [{ label: "Visit the website", href: "https://saham-brown.vercel.app/en" }],
    image: { src: "/work/saham.webp", alt: "Saham website headline: We turn ideas into brands that grow and succeed" },
  },
  {
    slug: "smart-email-assistant",
    title: "Smart Email Assistant",
    kind: "Workflow automation",
    summary: "Sorts email by intent, summarises it and sends alerts to Telegram.",
    details: ["Classifies incoming email by intent, writes an AI summary and routes alerts through a Telegram bot.", "Syncs results to Google Sheets."],
    stack: ["n8n", "LLM automation", "Telegram bot", "Google Sheets"],
    links: [],
    image: { src: "/work/smart-email-assistant.webp", alt: "Illustration of the email pipeline from inbox to Telegram and Google Sheets" },
    artworkNote: "Concept illustration, not a product screen",
  },
  {
    slug: "environmental-monitoring",
    title: "Environmental Monitoring",
    kind: "IoT sensor network",
    summary: "Soil moisture and temperature sensors feeding a live dashboard.",
    details: ["ESP32 sensor nodes send soil moisture, temperature and environmental readings to Firebase, with a live dashboard on top."],
    stack: ["ESP32", "Firebase", "IoT sensors"],
    links: [{ label: "Watch the demo", href: "https://drive.google.com/file/d/12IJpIFa0GA-EXn1jf09J1EbPtijJbO1m/view" }],
    image: { src: "/work/environmental-monitoring.webp", alt: "Illustration of field sensors beside monitoring dashboards" },
    artworkNote: "Concept illustration, not a photograph of the build",
  },
  {
    slug: "car-speed-detection",
    title: "Car Speed Detection",
    kind: "Embedded hardware",
    summary: "Two IR sensors and a hardware timer measure the speed of a passing car.",
    details: ["An Arduino times a car between two infrared sensors and shows its speed on an LCD."],
    stack: ["Arduino", "Embedded C", "IR sensors", "LCD"],
    links: [],
    image: { src: "/work/car-speed-detection.webp", alt: "Wiring diagram: Arduino Uno, two IR sensors, a potentiometer and an LCD on a breadboard" },
  },
];

export const allProjects: Project[] = [...featuredProjects, ...moreProjects];

export const findProject = (slug: string) => allProjects.find((project) => project.slug === slug);

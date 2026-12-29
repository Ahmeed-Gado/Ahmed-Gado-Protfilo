export type Role = {
  title: string;
  company: string;
  href?: string;
  period: string;
  place: string;
  current: boolean;
  points: string[];
};

export const roles: Role[] = [
  {
    title: "Software Developer Intern",
    company: "Ace Star Tech System Integration",
    href: "https://acetechsi.vercel.app/",
    period: "Mar 2026 – Sep 2026",
    place: "Johor Bahru, on-site",
    current: false,
    points: [
      "Built the CRM and HRM modules of ACENOVA, a production ERP SaaS platform, with React, TypeScript, Node.js, Express and PostgreSQL.",
      "Integrated HRM attendance with the IoT Agent module, so palm vein scanner data reaches the HR workflow end to end.",
      "Built a client website in Odoo for Asia Surface & Coating Technology, customising an Odoo template with injected code, and explored other Odoo modules with a senior colleague.",
      "Cleaned customers' product sheets and invoices in Excel so they could be uploaded into ACENOVA's product and accounting modules.",
      "Implemented role-based access control and worked with the engineering supervisor on a student lifecycle state machine.",
      "Built the company website and delivered full-stack features on AceStarTech Academy.",
    ],
  },
  {
    title: "Full Stack Development Intern",
    company: "SaiKet Systems",
    period: "Feb 2026 – Mar 2026",
    place: "Remote",
    current: false,
    points: ["Built frontend and backend features in a remote team, working to a shared Git and pull-request workflow."],
  },
  {
    title: "Founder",
    company: "Rafeq Edu",
    href: "https://rafeq-edu.com",
    period: "2025 – Present",
    place: "Remote, team of four",
    current: true,
    points: ["Run a consultancy guiding Arab students to universities in Malaysia and China, and build its website and internal CRM."],
  },
  {
    title: "Co-Founder",
    company: "JomLocal",
    href: "https://jomlocal.com",
    period: "2025 – Present",
    place: "Perlis, remote",
    current: true,
    points: ["Co-building an AI-powered trip planning app for Android and iOS that surfaces authentic travel experiences in Perlis."],
  },
];

export const education = {
  degree: "Bachelor of IT in Internet of Things",
  school: "UniSIRAJ, Perlis",
  period: "Sep 2022 – 2026",
  honour: "Dean's List",
  project: "Final year project: Smart Parking System, built with ESP32, Firebase and a live web dashboard.",
};

export type Certificate = { title: string; issuer: string; year: string; image: string; href: string; verifiable: boolean };

const coursera = (code: string) => `https://www.coursera.org/account/accomplishments/verify/${code}`;

export const certificates: Certificate[] = [
  { title: "Build Intelligent Agents Using DeepSeek & n8n", issuer: "Board Infinity, Coursera", year: "2026", image: "/certificates/board-infinity.webp", href: coursera("QGTJA5CKXZXR"), verifiable: true },
  { title: "Introduction to the Internet of Things and Embedded Systems", issuer: "UC Irvine, Coursera", year: "2026", image: "/certificates/uc-irvine.webp", href: coursera("G2DIGBX18F8C"), verifiable: true },
  { title: "Introduction and Programming with IoT Boards", issuer: "POSTECH, Coursera", year: "2025", image: "/certificates/postech.webp", href: coursera("OPBM49DCW6TP"), verifiable: true },
  // The certificate is dated 24 July 2025.
  { title: "Introduction to Internet of Things", issuer: "Cisco Networking Academy", year: "2025", image: "/certificates/cisco.webp", href: "/certificates/cisco.webp", verifiable: false },
];

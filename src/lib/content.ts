// All portfolio content lives here, mirrored from the CV — no invented claims.

export const profile = {
  name: "Ali Javed",
  title: "Full-Stack Software Engineer",
  location: "Islamabad, Pakistan",
  availability: "Open to relocation & remote",
  email: "alijavedaz2@gmail.com",
  github: "https://github.com/alijavedcodes",
  linkedin: "https://www.linkedin.com/in/alijaved-aj",
  cv: "/Ali_Javed_CV.pdf",
  // hero one-liner: one clear sentence (detail lives below the fold)
  lede:
    "I build production web & mobile apps and ship real AI/LLM features — used by tens of thousands of users.",
  // full summary, straight from the CV (used for metadata / longer contexts)
  summary:
    "Full-stack engineer with 3+ years building production systems end-to-end — backend, web, and mobile — with a focus on performance and shipping real AI/LLM features. Built and scaled live software used by tens of thousands of users across Node.js/TypeScript, Java/Spring Boot, React, Next.js, and React Native.",
};

export type Project = {
  name: string;
  kind: string;
  description: string;
  tech: string[];
  image?: string;
  demo?: string;
  code?: string;
  note?: string;
  caseStudy?: string; // internal route to a full case-study page
};

// Finesa live-demo config — used by the case-study page's embedded app.
export const finesaDemo = {
  appUrl: "https://dev.finesa.app", // Finesa dev-tier web app (demo data; no trailing slash)
  password: "Test@1234", // shared demo password
  accounts: [
    { role: "Client", email: "alijavedmember@gmail.com" },
    { role: "Provider", email: "alijavedprovider@gmail.com" },
  ],
  // repo is private — no public Code link
};

export const projects: Project[] = [
  {
    name: "Face-Shape Detector",
    kind: "Live demo",
    description:
      "A computer-vision web app that classifies face shape from a single photo using OpenCV and dlib 81-point landmarks, then recommends flattering hairstyles. Returns a calibrated confidence blend and flags tilted/turned photos.",
    tech: ["Python", "OpenCV", "dlib", "Gradio", "Docker", "Render"],
    image: "/work/face-shape.jpg",
    demo: "https://face-shape-detector-7o8r.onrender.com",
    code: "https://github.com/alijavedcodes/face-shape-detector",
  },
  {
    name: "Finesa",
    kind: "Startup product",
    description:
      "A cross-platform salon-booking platform for Pakistan — one codebase running native iOS, Android, and web. Appointment booking, availability & service management, typo-tolerant search, and a cash-first billing engine: customers pay salons directly while the platform tracks commission in an auditable ledger. Built end-to-end: design system, API, database, and AWS infra.",
    tech: ["React Native (Expo)", "React Native Web", "Express", "MongoDB Atlas", "AWS"],
    caseStudy: "/projects/finesa",
    note: "iOS · Android · Web",
  },
];

export const experience = {
  company: "Insight Technology",
  context: "Confidant Health — large, live US telehealth platform (tens of thousands of users)",
  period: "Mar 2023 – Present · Islamabad, Pakistan",
  stack: ["Java / Spring Boot", "Node.js", "React", "React Native", "OpenAI", "MongoDB"],
  role: "Software Engineer",
  rolePeriod: "Sep 2023 – Present",
  bullets: [
    {
      metric: "20× faster",
      text: "Cut a complex, data-heavy API from 20s to under 1s by re-architecting the MongoDB aggregation — filter-before-join and paginated lookups.",
    },
    {
      metric: "Scheduling",
      text: "Built an end-to-end scheduling system handling hundreds of appointments a month: availability, multi-path booking, recurring series, live video sessions (OpenTok), and billing (insurance, claims, invoices).",
    },
    {
      metric: "AI / LLM",
      text: "Shipped production AI features — a document-understanding pipeline (vision + RAG) processing 300+ clinical documents/week, an AI member assistant, and real-time voice & SMS (Retell + OpenAI).",
    },
    {
      metric: "10 min → 1 click",
      text: "Automated provider workflows (orders, prescriptions, authorizations) into external systems via browser automation.",
    },
    {
      metric: "60+ screens",
      text: "Shipped a production React Native app (iOS & Android) in ~3 months with a 2-engineer team — video sessions, secure chat (Sendbird), scheduling, and payments.",
    },
  ],
  also:
    "Also built FHIR/HL7 + HIPAA health-data exchange (TEFCA/QHIN) for Selfiie, and a multi-tenant EHR with OpenAI-generated SOAP notes for Insight EMR.",
  intern:
    "Started as an intern (Mar 2023) building React & Node features on the platform — hired full-time within six months.",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "AI / LLM", items: ["OpenAI", "LangChain / LangGraph", "RAG & vector search", "Retell", "Prompt engineering"] },
  { group: "Frontend", items: ["React", "Next.js", "React Native (CLI & Expo)", "TypeScript", "Tailwind", "MUI"] },
  { group: "Backend", items: ["Node.js (Express / Hapi)", "Java / Spring Boot", "REST APIs", "Microservices", "WebSockets"] },
  { group: "Data & Cloud", items: ["MongoDB (aggregation & perf tuning)", "PostgreSQL", "AWS", "Docker", "CI/CD"] },
  { group: "Integrations", items: ["Stripe", "Twilio", "OpenTok", "Sendbird", "FHIR / HL7", "HIPAA"] },
];

export const about = {
  bio: "I'm a full-stack engineer focused on shipping reliable production software and turning AI/LLM into real product features. I work across the whole stack — backend, web, and mobile — and care about performance, clarity, and clean delivery.",
  education: {
    school: "NUML University",
    degree: "BSc Software Engineering",
    detail: "2021 – 2025 · CGPA 3.53",
  },
  beyond: {
    title: "Grow Positive — YouTube",
    text: "Grew a personal channel to 35,000+ subscribers and ~$2,000+/month at peak. Self-taught audience growth, content production, and consistency.",
  },
};

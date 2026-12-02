export const LINKS = {
  calendly: "https://calendly.com/devowise",
  email: "contact@devowise.com",
  site: "https://www.devowise.com",
  contra: "https://contra.com/devowise",
};

export const slugOf = (url) => url.split("/").filter(Boolean).pop();

export const GROUP_PATH = {
  Services: "services",
  Platforms: "platforms",
  Industries: "industries",
  Solutions: "solutions",
  Resources: "resources",
  "Blog Categories": "blog",
};

export const HERO = {
  eyebrow: "Because Your Success Is Our Story",
  title: "We design and build AI-powered digital products that scale businesses.",
  sub: "Devowise is a product and design studio crafting SaaS, AI systems, and high-performance web experiences.",
  ctaPrimary: "Free Brainstorming Session",
  ctaSecondary: "See How We Build",
  stats: [
    { value: 14, suffix: "+", label: "Products Shipped" },
    { value: 4, pad: true, label: "Projects Ongoing" },
    { value: 4.9, suffix: "/5", decimals: 1, label: "Client Satisfaction" },
    { value: 99.8, suffix: "%", decimals: 1, label: "On-Time Delivery" },
  ],
};


export const CAPABILITIES = [
  {
    icon: "ai",
    title: "AI Systems & AI Agents",
    desc: "Production-grade AI features and autonomous agents wired into your real workflows, with evals, guardrails, and observability, not weekend demos.",
  },
  {
    icon: "saas",
    title: "SaaS & Web Applications",
    desc: "End-to-end SaaS and web apps engineered for scale, from auth and billing to multi-tenant data models and edge performance that compounds as you grow.",
  },
  {
    icon: "design",
    title: "UX/UI & Design Systems",
    desc: "Product-led UX and reusable design systems that unify your surface area across web, mobile, and marketing, so every team ships faster with a consistent brand.",
  },
  {
    icon: "auto",
    title: "Automation & Integrations",
    desc: "Custom automations, internal tools, and API integrations that connect your stack end-to-end and remove repetitive ops work from your team's plate.",
  },
  {
    icon: "web",
    title: "Framer / Webflow Websites",
    desc: "Framer and Webflow builds for marketing sites, product pages, portfolios, storefronts, and content-heavy platforms, fast, CMS-driven, and easy for your team to own.",
  },
  {
    icon: "strategy",
    title: "Product Strategy",
    desc: "Discovery, scoping, and roadmapping sessions that sharpen your positioning and de-risk the build before a single line of code or pixel is committed.",
  },
];

export const STACK = {
  eyebrow: "Technology Stack",
  title: "Modern tools we ship with, every day.",
  sub: "A cross-section of the frameworks, platforms, and services powering our web, mobile, and AI builds.",
  tools: [
    "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "TanStack", "Remix", "Vite",
    "Vue", "Svelte", "Astro", "Tailwind CSS", "Sass", "Framer", "Webflow", "Figma",
    "LottieFiles", "GSAP", "Three.js", "Storybook", "shadcn", "Radix UI", "Prisma", "Supabase",
    "Firebase", "PostgreSQL", "MySQL", "MongoDB", "Redis", "PlanetScale", "Vercel", "Netlify",
    "Cloudflare", "AWS", "Google Cloud", "Docker", "Kubernetes", "GitHub", "GitLab", "Expo",
    "React Native", "Flutter", "Swift", "Kotlin", "Python", "Django", "FastAPI", "OpenAI",
    "Anthropic", "Hugging Face", "LangChain", "Pinecone", "Stripe", "Twilio", "Sentry", "PostHog",
    "Algolia", "Clerk", "Auth0", "Shopify",
  ],
};

export const CERTS = {
  eyebrow: "Certifications",
  title: "Officially certified across the tools we ship with.",
  sub: "Recognized partners and experts across leading product, design, and AI platforms.",
  items: [
    { name: "Framer Expert", desc: "Certified by Framer as highly skilled." },
    { name: "LottieFiles × Framer Expert", desc: "Certified by LottieFiles × Framer as highly skilled." },
    { name: "Kajabi Expert", desc: "Certified by Kajabi as highly skilled." },
    { name: "Ideogram Partner", desc: "Certified by Ideogram as highly skilled." },
    { name: "MagicPath Expert", desc: "Certified by MagicPath as highly skilled." },
    { name: "Kit Expert", desc: "Certified by Kit as highly skilled." },
    { name: "Anything Expert", desc: "Certified by Anything as highly skilled." },
    { name: "Lovart Expert", desc: "Certified by Lovart as highly skilled." },
    { name: "React Certified", desc: "Verified proficiency building production React applications." },
    { name: "Next.js Certified", desc: "Verified proficiency shipping Next.js apps at scale." },
    { name: "Node.js Certified", desc: "Verified proficiency with Node.js server runtimes and APIs." },
    { name: "TypeScript Certified", desc: "Verified proficiency across large TypeScript codebases." },
    { name: "Tailwind CSS Certified", desc: "Verified proficiency with Tailwind design systems." },
    { name: "Webflow Expert", desc: "Certified by Webflow for building production sites and CMS-driven experiences." },
    { name: "Shopify Partner", desc: "Recognized Shopify partner shipping storefronts and custom themes." },
    { name: "Vercel Certified", desc: "Verified proficiency deploying edge and serverless apps on Vercel." },
  ],
};

export const WORK = {
  eyebrow: "Case Studies & Impact",
  title: "AI automation systems we’ve built and the results they delivered.",
  cta: "Start a project",
  contraCta: "View full portfolio on Contra",
  projects: [
    {
      name: "Real Estate AI Lead Qualification & No-Show Recovery",
      tags: ["n8n", "OpenAI", "Twilio"],
      desc: "n8n + OpenAI real estate funnel that scores leads (Hot/Warm/Nurture), triggers Gmail/Twilio outreach, and recovers no-shows.",
      diagramType: "pipeline",
      hue: 0,
    },
    {
      name: "AI Clinic Voice Intake & Vapi Call Engine",
      tags: ["Vapi AI", "HubSpot", "n8n"],
      desc: "Dual-workflow clinic automation pairing HubSpot lead deduplication with Vapi AI outbound voice calls, retries, and Slack alerts.",
      diagramType: "agent",
      hue: 1,
    },
    {
      name: "Real Estate KPI & Bonus Engine",
      tags: ["GoHighLevel", "CRM", "Analytics"],
      desc: "GoHighLevel KPI dashboard tracking 14 live acquisition metrics, 3-tier bonus automation, and stalled-deal alerts.",
      diagramType: "system",
      hue: 2,
    },
    {
      name: "HVAC Voice AI & Lead Engine",
      tags: ["Retell AI", "n8n", "ServiceTitan"],
      desc: "Full-stack AI lead engine with dual Retell AI voice agents, long-memory SMS follow-up, and ServiceTitan dispatch sync.",
      diagramType: "agent",
      hue: 3,
    },
    {
      name: "Healthcare WhatsApp Patient Agent",
      tags: ["OpenAI", "WhatsApp", "GoHighLevel"],
      desc: "24/7 WhatsApp AI patient agent that qualifies enquiries, books clinic appointments, and escalates clinical questions.",
      diagramType: "pipeline",
      hue: 4,
    },
    {
      name: "AI Receptionist for Home Trades",
      tags: ["Voice AI", "Scheduling", "SMS"],
      desc: "24/7 AI voice receptionist for plumbers, electricians, and trade teams that captures missed calls and books dispatch.",
      diagramType: "agent",
      hue: 5,
    },
    {
      name: "Service Pipeline & Quote CRM",
      tags: ["GoHighLevel", "Pipelines", "Automation"],
      desc: "Structured GoHighLevel CRM pipeline with custom client/service fields and automated quoting for field services.",
      diagramType: "system",
      hue: 6,
    },
    {
      name: "Carpet Cleaning CRM Snapshot",
      tags: ["GoHighLevel", "Snapshot", "Multi-Channel"],
      desc: "Ready-to-deploy GoHighLevel CRM snapshot with pre-built pipelines, booking calendars, and automated follow-ups.",
      diagramType: "system",
      hue: 7,
    },
  ],
};

export const PROJECT_DETAILS = {
  "real-estate-ai-lead-qualification-no-show-recovery": {
    tagline: "An end-to-end Real Estate AI Lead Capture, Qualification, and No-Show Recovery system engineered by Devowise on n8n, OpenAI, Gmail, Twilio, and Google Calendar.",
    overview: "Captures buyer, seller, investor, and brokerage leads via form triggers, normalizes and deduplicates records in Google Sheets, and uses OpenAI to score urgency, budget, timeline, and financing readiness (0–100) into Hot, Warm, or Nurture tiers.",
    challenge: "Real estate teams lose high-intent buyer and seller inquiries when manual follow-up lags, calendar bookings go unverified, and missed appointments slip through without structured recovery.",
    solution: "Routes Hot leads instantly to Slack, Gmail, and Twilio SMS/WhatsApp, runs timed 2-day and 5-day nurture sequences, verifies Google Calendar bookings, dispatches appointment reminders, and triggers automated no-show recovery plus error logging.",
    tools: ["n8n", "OpenAI", "Twilio", "Gmail", "Google Calendar", "Slack"],
    results: "Instant sub-minute response for Hot leads, automated 2-day and 5-day nurture cadences, verified calendar bookings with reminder protection, and zero dropped no-shows.",
  },
  "ai-clinic-voice-intake-vapi-call-engine": {
    tagline: "A production AI Clinic Voice Intake and Vapi Call Automation system engineered by Devowise across n8n, HubSpot, Vapi AI, Slack, and Google Sheets.",
    overview: "Validates inbound clinic leads with strict E.164 phone normalization, deduplicates contacts across HubSpot by external ID, phone, and email, and immediately triggers outbound Vapi AI voice qualification calls with full CRM context.",
    challenge: "Clinics miss inbound patient inquiries during peak hours and struggle with duplicate CRM records, inconsistent follow-up attempts, and unlogged call outcomes.",
    solution: "Processes Vapi end-of-call structured outcomes in real time—scheduling timed 15-minute and 60-minute retries for no-answer or voicemail (up to 3 attempts), enforcing Do-Not-Contact flags, escalating Hot Leads to Slack, and logging every call to Google Sheets.",
    tools: ["n8n", "Vapi AI", "HubSpot", "Slack", "Google Sheets", "Twilio"],
    results: "Automated outbound voice qualification within seconds of lead submission, zero duplicate HubSpot contacts, deterministic 3-attempt retry logic, and complete call telemetry in Google Sheets.",
  },
  "real-estate-kpi-bonus-engine": {
    tagline: "A real-time GoHighLevel KPI and bonus calculation system engineered by Devowise for multi-role real estate acquisition teams.",
    overview: "Built directly inside GoHighLevel, this Devowise system tracks 14 live metrics across 6 acquisition, research, and dispositions roles—eliminating manual spreadsheets and automatically calculating 3-tier performance bonuses.",
    challenge: "Multi-role acquisition teams waste hours reconciling CRM activity in spreadsheets, making bonus payouts opaque and delaying visibility into stalled deals.",
    solution: "Automated pipeline triggers, stalled-deal detection, role-based reporting dashboards, and weekly leadership summaries run continuously in production with zero manual CRM upkeep.",
    tools: ["GoHighLevel", "Webhooks", "n8n", "PostgreSQL"],
    results: "14 live KPIs tracked automatically, instant 3-tier bonus calculation, proactive stalled-deal alerts, and zero manual reporting overhead.",
  },
  "hvac-voice-ai-lead-engine": {
    tagline: "A production voice AI and SMS reactivation engine built by Devowise across GoHighLevel, n8n, Retell AI, ServiceTitan, and Twilio.",
    overview: "Designed for high-volume HVAC and home service operators, this Devowise system pairs two specialized voice agents with a long-memory SMS engine to qualify inbound leads and convert form fills into booked jobs 24/7.",
    challenge: "HVAC operators lose urgent service calls after hours and struggle to reactivate unbooked web leads without dedicated call-center staff.",
    solution: "n8n orchestrates real-time webhook routing between Twilio voice/SMS, Retell AI conversational agents, GoHighLevel pipelines, and ServiceTitan dispatch scheduling with full reactivation loops.",
    tools: ["Retell AI", "n8n", "GoHighLevel", "Twilio", "OpenAI"],
    results: "24/7 inbound voice and SMS lead qualification, seamless ServiceTitan job booking, and automated reactivation of dormant estimates.",
  },
  "healthcare-whatsapp-patient-agent": {
    tagline: "A round-the-clock WhatsApp AI patient intake and appointment booking system built by Devowise on GoHighLevel, n8n, and OpenAI.",
    overview: "Cutting patient lead response times from hours to minutes, this Devowise healthcare agent answers practical clinic questions, qualifies prospective patients on WhatsApp, and books appointments automatically.",
    challenge: "Prospective patients messaging clinics on WhatsApp expect immediate answers, while front-desk teams cannot safely triage clinical questions manually at all hours.",
    solution: "Deterministic escalation guardrails hand conversations straight to clinic staff the moment a message turns clinical, while GoHighLevel and n8n keep calendar availability and follow-ups synced.",
    tools: ["OpenAI", "n8n", "GoHighLevel", "Twilio"],
    results: "Response times cut from hours to minutes, 24/7 automated appointment booking, and safe instant handoff on clinical inquiries.",
  },
  "ai-receptionist-for-home-trades": {
    tagline: "An always-on AI voice receptionist built by Devowise for plumbing, electrical, and field trade businesses.",
    overview: "Every missed call after hours or on a job site is captured, qualified by service type and urgency, and booked directly onto the dispatch calendar without a human receptionist picking up.",
    challenge: "Plumbers, electricians, and field technicians miss high-value emergency calls while on active jobs, losing revenue to faster-answering competitors.",
    solution: "Low-latency voice orchestration, structured job-intake schemas, and instant SMS confirmations sync directly with GoHighLevel and field service calendars.",
    tools: ["Vapi AI", "Twilio", "GoHighLevel", "n8n"],
    results: "Zero missed after-hours calls, structured urgency triage, and instant dispatch calendar booking with SMS confirmation.",
  },
  "service-pipeline-quote-crm": {
    tagline: "A fast-launch GoHighLevel CRM and quoting system engineered by Devowise for residential, commercial, and council service teams.",
    overview: "Replaces ad-hoc lead tracking with a clean end-to-end pipeline from new enquiry to completed job, capturing client type, service category, and job value automatically at every stage.",
    challenge: "Growing field service companies outgrow spreadsheets quickly, leading to lost quotes, inconsistent follow-up, and poor visibility across residential and commercial accounts.",
    solution: "Pre-configured GoHighLevel stages, custom field schemas, and automated quote workflows built to go live in days without disrupting active field operations.",
    tools: ["GoHighLevel", "n8n", "Twilio"],
    results: "Full pipeline visibility from enquiry to completion, structured quote tracking, and live deployment in under a week.",
  },
  "carpet-cleaning-crm-snapshot": {
    tagline: "A turnkey GoHighLevel CRM snapshot built by Devowise for rapid deployment across carpet cleaning and local service operators.",
    overview: "Eliminates weeks of manual CRM setup by packaging proven pipelines, custom fields, booking calendars, and multi-channel follow-up sequences into a single one-click deployment.",
    challenge: "Local service operators joining coaching or franchise programs spend weeks rebuilding identical CRM pipelines, forms, and follow-up automations from scratch.",
    solution: "Modular GoHighLevel snapshot architecture with pre-wired SMS/email triggers, review requests, and pipeline automations ready for immediate onboarding.",
    tools: ["GoHighLevel", "Twilio", "Stripe"],
    results: "One-click CRM provisioning, standardized booking and review flows, and weeks of setup time eliminated per operator.",
  },
};

export const PROCESS = {
  eyebrow: "Process",
  title: "A structured pipeline, not a pitch deck.",
  steps: [
    { n: "01", title: "Discover", desc: "Product strategy, technical scoping, and success metrics." },
    { n: "02", title: "Design", desc: "Design systems and interfaces engineered for scale." },
    { n: "03", title: "Build", desc: "Ship production software with modern, tested foundations." },
    { n: "04", title: "Scale", desc: "Iterate on data, optimize performance, growth, and revenue." },
  ],
};

export const ENGAGEMENTS = {
  eyebrow: "Engagements",
  title: "Three ways to engage, all senior, all shipping.",
  sub: "Pick the shape that matches your stage. Every engagement is principal-led with weekly demos and a shared board.",
  plans: [
    { name: "Sprint", time: "2–4 weeks", desc: "Focused build for a landing page, MVP feature, or AI prototype. Fixed scope, fast turnaround." },
    { name: "Partnership", time: "1–3 months", desc: "Full product engagements, design system, app build, launch. Weekly demos, shared Linear." },
    { name: "Retainer", time: "Ongoing", desc: "Embedded team for iteration, growth, and scaling. Dedicated capacity, senior only." },
  ],
};

export const ABOUT = {
  eyebrow: "About",
  p1: "Devowise is a small, senior team building AI and product systems for companies that take software seriously.",
  p2: "We focus on the intersection of engineering, design, and AI, shipping infrastructure, interfaces, and automation that hold up under real load. Every engagement is led by principals. No account managers, no ceremony.",
};

export const FAQ = {
  eyebrow: "FAQ",
  title: "Questions, answered.",
  items: [
    {
      q: "How long does a typical project take?",
      a: "Sprints ship in 2–4 weeks. Full product engagements run 4–12 weeks depending on scope. We share a milestone plan before kickoff.",
    },
    {
      q: "What does an engagement cost?",
      a: "Sprints start at $6k. Full builds typically range $15k–$60k. Retainers are monthly. We scope pricing after a discovery call.",
    },
    {
      q: "Do you work with early-stage startups?",
      a: "Yes, a good portion of our work is with pre-seed to Series A teams. We help sharpen scope so you spend the least amount to prove the most.",
    },
    {
      q: "Which stack do you build on?",
      a: "React / Next / TanStack, TypeScript, Postgres, edge runtimes, and modern AI infrastructure (OpenAI, Anthropic, vector DBs). Framer & Webflow for marketing sites.",
    },
    {
      q: "Do we own the code and IP?",
      a: "Yes. All source code, designs, and IP transfer to you at project close. We keep no rights beyond a portfolio credit unless you prefer otherwise.",
    },
    {
      q: "How do we get started?",
      a: "Book a 30-minute call. We'll align on the problem, scope, and next steps. If there's a fit, we send a proposal within 72 hours.",
    },
  ],
};

export const CLIENTS = [
  ["Al Ghurair", "alghurair.com"],
  ["Al Jouf", "aljouf.com"],
  ["Weatherbys", "weatherbys.com"],
  ["Bestseller", "bestseller.com"],
  ["fäm Master Agency", "fam.ae"],
  ["Interwood", "interwood.pk"],
  ["Nestlé", "nestle.com"],
  ["Under Armour", "underarmour.com"],
];

export const logoDev = (domain) =>
  `https://img.logo.dev/${domain}?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&format=png&size=64&retina=true`;

export const BYTECORP_PILLARS = [
  {
    id: "ai-data",
    label: "AI & Data",
    color: "#dc3514",
    headline: "Production AI systems, built to ship.",
    desc: "From custom LLM architectures to high-throughput data lakes: we build deterministic AI pipelines with evals, guardrails, and real-time observability.",
    tag: "Verified & Audited",
    items: [
      { num: "01", title: "Applied Machine Learning", desc: "Fine-tuned models, autonomous agents, and inference routing built for speed and strict latency budgets." },
      { num: "02", title: "Data Engineering & Analytics", desc: "Real-time streaming pipelines, vector indexing, and scalable lakehouse architectures that never break." },
      { num: "03", title: "AI Consultancy & Strategy", desc: "Technical discovery, AI readiness audits, and proof-of-value scoping before spending months on engineering." }
    ],
    slug: "/services/autonomous-ai-agents"
  },
  {
    id: "design",
    label: "Design",
    color: "#e86eac",
    headline: "Product Design users actually adopt.",
    desc: "Interfaces that build trust and turn every interaction into revenue. Tokenized design systems and UX flows crafted for production scale.",
    tag: "UX / UI & Systems",
    items: [
      { num: "01", title: "UX Design Consultancy", desc: "User research, cognitive journey mapping, and interactive wireframing that remove friction from complex workflows." },
      { num: "02", title: "UI Design & Design Systems", desc: "Figma design libraries, token handoffs, and pixel-perfect component architectures ready for production." },
      { num: "03", title: "Brand Design Consultancy", desc: "Visual identities, typography systems, and high-conversion brand experiences that command market authority." }
    ],
    slug: "/services/branding-ui-ux-web-development"
  },
  {
    id: "engineering",
    label: "Engineering",
    color: "#93e3ae",
    headline: "Web, Mobile, and SaaS, built to scale.",
    desc: "Full-stack cloud engineering on React 19, Next.js, and edge networks. Modular, tested codebases engineered for institutional-grade reliability.",
    tag: "Full-Stack & Cloud",
    items: [
      { num: "01", title: "Web & Mobile App Development", desc: "Cross-platform mobile apps and edge web platforms built for 60fps responsiveness and zero-downtime." },
      { num: "02", title: "MVP Design & Development", desc: "Rapid 4-to-6 week sprints from technical scoping to working software in the hands of real users." },
      { num: "03", title: "DevOps & Cloud Infrastructure", desc: "Kubernetes, Docker, automated CI/CD pipelines, and multi-region AWS/GCP clusters." },
      { num: "04", title: "QA & Automated Testing", desc: "End-to-end regression test suites, penetration testing, and continuous verification on every PR." }
    ],
    slug: "/services/saas-development"
  }
];

export const BYTECORP_PROCESS = {
  eyebrow: "Our Process",
  title: "A structured pipeline, not a pitch deck.",
  sub: "We think before we build — that's why our products ship. Every engagement starts with understanding the problem, not opening a text editor.",
  steps: [
    {
      num: "01",
      title: "Discovery",
      phase: "Phase 01 · Weeks 1–2",
      desc: "Define the problem before solving it. Business goals, user needs, and technical constraints mapped into a focused product brief.",
      deliverables: ["Product Requirements Document", "System Architecture Blueprint", "Technical Feasibility Study", "Sprint Roadmap"]
    },
    {
      num: "02",
      title: "Design",
      phase: "Phase 02 · Weeks 2–4",
      desc: "Architect the system before writing code. UX flows, system architecture, and data models worked out before the build phase begins.",
      deliverables: ["Figma Interactive Prototype", "Design System & Tokens", "Component Library", "User Journey Flowmaps"]
    },
    {
      num: "03",
      title: "Build",
      phase: "Phase 03 · Weeks 4–10",
      desc: "Ship working software, sprint by sprint. CI/CD, code review, and automated testing from day one. No slide decks — only software.",
      deliverables: ["Production-Grade Codebase", "API & Database Schema", "Automated E2E Test Suite", "Multi-Tenant Cloud Deploy"]
    },
    {
      num: "04",
      title: "Scale",
      phase: "Phase 04 · Continuous",
      desc: "Handed over ready for 10× growth. Performance hardening, security audits, observability, and documentation built in.",
      deliverables: ["Observability & Logging", "Cost Optimization Report", "Performance SLA Guarantee", "Dedicated Support"]
    }
  ]
};

export const BYTECORP_TESTIMONIALS = {
  eyebrow: "Client Stories & Trust",
  title: "Don't Take Our Word For It.",
  sub: "What founders, CTOs, and product directors say about working with our product engineering team.",
  items: [
    {
      quote: "Devowise engineered our entire AI data pipeline and recruitment matching engine from scratch. They shipped a production system in weeks that now processes tens of thousands of records flawlessly.",
      author: "Tariq Al-Mansoor",
      role: "Co-Founder & CTO",
      company: "JobFit AI",
      metric: "10x Faster Hiring Cycles"
    },
    {
      quote: "Unlike agencies that just build pretty mockups, Devowise engineers real systems that hold up under institutional load. Their design system and Next.js engineering elevated our product to Series A readiness.",
      author: "Elena Rostova",
      role: "VP of Product",
      company: "MindMesh Global",
      metric: "Seamless Q3 Launch"
    },
    {
      quote: "From day one, their senior engineers worked directly with our team with zero bureaucracy. They hardened our prototypes into production-grade financial software with bulletproof security.",
      author: "Marcus Chen",
      role: "Head of Engineering",
      company: "PrismPay Fintech",
      metric: "99.99% Uptime in Production"
    }
  ]
};

export const BYTECORP_STUDIO = {
  eyebrow: "From Our Studio",
  title: "Our ideas take shape in Our Studio as well.",
  sub: "When we are not building for clients, we engineer our own internal products, open-source AI tools, and digital ventures.",
  products: [
    {
      name: "BuildShip Automation",
      tag: "Venture Product",
      desc: "Low-code backend visual workflow builder powered by AI for rapid API orchestration and data jobs.",
      stats: "15k+ Active Builders"
    },
    {
      name: "Lumina AI Agent Engine",
      tag: "Open Source",
      desc: "Deterministic agent state machines with automatic guardrails, tool calls, and fallback execution.",
      stats: "3.2k GitHub Stars"
    },
    {
      name: "BatchQ Data Pipeline",
      tag: "SaaS Spinout",
      desc: "Real-time AI competitor intelligence and large-scale web research extraction engine.",
      stats: "1M+ Records Daily"
    }
  ]
};

export const BYTECORP_WAVES = {
  eyebrow: "Global Impact",
  title: "Always making Waves Globally.",
  sub: "Partnering with visionary founders and product teams worldwide.",
  stats: [
    { value: "14+", label: "Products Shipped", sub: "Production systems delivered on time" },
    { value: "24/7", label: "Production Monitoring", sub: "Automated evals, alerts, and uptime guardrails" },
    { value: "99.8%", label: "On-Time SLA Delivery", sub: "Zero compromise on quality and commitments" },
    { value: "4.9 / 5", label: "Client Satisfaction", sub: "Across all verified client evaluations" }
  ]
};

export const SERVICE_DOMAINS = [
  {
    id: "data-ai",
    label: "Data & AI Systems",
    desc: "Autonomous agents, model evaluation pipelines, and production AI hardening.",
    icon: "ai",
  },
  {
    id: "saas-platforms",
    label: "Full-Stack SaaS & Platforms",
    desc: "High-concurrency React 19 / Next.js architectures, mobile apps, and edge infrastructure.",
    icon: "saas",
  },
  {
    id: "design-growth",
    label: "Product Design & Systems",
    desc: "Design tokens, conversion systems, modern CMS platforms, and ongoing maintenance.",
    icon: "design",
  },
];

export const SERVICES = [
  {
    icon: "ai",
    slug: "autonomous-ai-agents",
    title: "Autonomous AI Agents & RAG Systems",
    domain: "data-ai",
    domainLabel: "Data & AI",
    desc: "Production multi-agent workflows, enterprise RAG pipelines, and voice/chat automation built for reliability.",
    tagline: "Design and deploy deterministic AI agents, retrieval pipelines, and tool-calling workflows that execute real business operations.",
    diagramType: "pipeline",
    tools: ["OpenAI", "Anthropic", "Python", "LangChain", "Pinecone", "PostgreSQL"],
    deliverables: ["Multi-Agent Orchestrator", "Hybrid RAG Pipeline", "Guardrails & Eval Suite", "Observability Dashboard"],
    capabilities: [
      {
        index: "01",
        title: "Multi-Agent Workflow Orchestration",
        desc: "Stateful agent loops, tool-calling routers, and human-in-the-loop escalation paths engineered for predictable execution.",
      },
      {
        index: "02",
        title: "Hybrid RAG & Vector Retrieval",
        desc: "Semantic + keyword indexing, dynamic reranking, and low-latency knowledge retrieval across Pinecone and pgvector.",
      },
      {
        index: "03",
        title: "Deterministic Guardrails & Tool Safety",
        desc: "Strict schema validation, permission-scoped API execution, and fallback routing that prevent silent failures.",
      },
      {
        index: "04",
        title: "Real-Time Evals & Cost Telemetry",
        desc: "Continuous accuracy benchmarks, latency tracing, and per-tenant token cost observability in production.",
      },
    ],
  },
  {
    icon: "shield",
    slug: "ai-prototype-hardening",
    title: "AI Prototype Hardening",
    domain: "data-ai",
    domainLabel: "Data & AI",
    desc: "Turn AI-generated MVPs into production-grade software. Scope and timeline are confirmed after a technical review.",
    tagline: "Transform fragile prototypes, v0 experiments, and wrapper scripts into resilient, scalable systems with deterministic guardrails.",
    diagramType: "agent",
    tools: ["Python", "FastAPI", "OpenAI", "Anthropic", "Pinecone", "Docker"],
    deliverables: ["Hardened Backend Service", "Evals & Test Suite", "Structured Output Schemas", "Production Deployment"],
    capabilities: [
      {
        index: "01",
        title: "Deterministic Guardrails & Fallbacks",
        desc: "Implement strict JSON schema enforcement, structured outputs, and tiered LLM fallback routing that prevent silent failures.",
      },
      {
        index: "02",
        title: "Vector Pipeline & RAG Optimization",
        desc: "Advanced chunking strategies, hybrid keyword/vector search, and low-latency cache layers with pgvector or Pinecone.",
      },
      {
        index: "03",
        title: "Automated Evaluation Framework",
        desc: "Continuous evals and regression benchmarks integrated directly into GitHub Actions to measure accuracy on every commit.",
      },
      {
        index: "04",
        title: "Production Containerization & Observability",
        desc: "Docker orchestration, structured logging, token usage tracking, and trace monitoring with OpenTelemetry and Sentry.",
      },
    ],
  },
  {
    icon: "chip",
    slug: "forward-deployed-ai-engineer",
    title: "Forward Deployed AI Engineer",
    domain: "data-ai",
    domainLabel: "Data & AI",
    desc: "Embed senior AI engineering into your production team, codebase, and delivery workflows.",
    tagline: "Accelerate your roadmap with senior AI engineers embedded directly in your GitHub, Slack, and sprint cycles.",
    diagramType: "agent",
    tools: ["TypeScript", "Python", "LangChain", "OpenAI", "Kubernetes", "GitHub"],
    deliverables: ["Weekly Shipped PRs", "Multi-Agent System", "Fine-Tuning Pipelines", "Internal Documentation"],
    capabilities: [
      {
        index: "01",
        title: "Direct Codebase Integration",
        desc: "Senior builders pushing reviewed, production-ready PRs directly to your repository with zero handoff friction.",
      },
      {
        index: "02",
        title: "Autonomous Agents & Tool Invocation",
        desc: "Designing multi-agent loops, state machines, and reliable external API execution with error recovery strategies.",
      },
      {
        index: "03",
        title: "Model Fine-Tuning & Context Distillation",
        desc: "Custom embeddings, prompt optimization, and dataset curation for domain-specific accuracy and reduced inference latency.",
      },
      {
        index: "04",
        title: "Team Upskilling & Architecture Playbooks",
        desc: "Best practices, code reviews, and architectural patterns shared with your full-time engineering team to compound velocity.",
      },
    ],
  },
  {
    icon: "cloud",
    slug: "elastic-infrastructure",
    title: "Elastic Infrastructure",
    domain: "data-ai",
    domainLabel: "Data & AI",
    desc: "Cost-optimized AWS/GCP ecosystems. Unit economics, not guesswork.",
    tagline: "High-throughput serverless architectures and auto-scaling compute tailored to AI workloads and spike traffic.",
    diagramType: "pipeline",
    tools: ["AWS", "Google Cloud", "Cloudflare", "Docker", "Kubernetes", "Redis"],
    deliverables: ["Infrastructure as Code", "Auto-scaling Clusters", "Cost Dashboard", "Multi-Region Redundancy"],
    capabilities: [
      {
        index: "01",
        title: "Serverless & Edge Compute Routing",
        desc: "Dynamic edge routing for low latency global distribution and minimal idle server costs across AWS, GCP, and Cloudflare.",
      },
      {
        index: "02",
        title: "Model Inference Throttling & Batching",
        desc: "Queue systems (Kafka/SQS) and rate-limit managers that protect against unexpected API surges and model quota exhaustion.",
      },
      {
        index: "03",
        title: "Multi-Cloud Cost Reduction",
        desc: "Optimizing data egress, caching static responses, and cutting cloud bills by up to 60% without sacrificing speed.",
      },
      {
        index: "04",
        title: "High-Availability Disaster Recovery",
        desc: "Multi-region failover, automated snapshots, and uptime SLAs engineered for mission-critical customer operations.",
      },
    ],
  },
  {
    icon: "saas",
    slug: "saas-development",
    title: "SaaS Development",
    domain: "saas-platforms",
    domainLabel: "SaaS & Platforms",
    desc: "Scalable SaaS platforms built for institutional-grade traffic and security.",
    tagline: "Complete cloud-native SaaS systems engineered with multi-tenant data models, billing, and rock-solid auth.",
    diagramType: "system",
    tools: ["React", "Next.js", "TypeScript", "PostgreSQL", "Stripe", "Prisma"],
    deliverables: ["Multi-Tenant Backend", "Stripe Billing Portal", "Admin Dashboard", "Security Architecture"],
    capabilities: [
      {
        index: "01",
        title: "Multi-Tenant Architecture",
        desc: "Isolated tenant data boundaries, permission matrices, and scalable database schemas ready for enterprise SOC2 compliance.",
      },
      {
        index: "02",
        title: "Subscription & Billing Engines",
        desc: "Complex Stripe billing, usage-based metering, invoices, tax handling, and tiered seat management built into the core.",
      },
      {
        index: "03",
        title: "High-Throughput REST & GraphQL APIs",
        desc: "Clean API endpoints with rate limiting, Swagger/OpenAPI docs, and webhook triggers for seamless customer integrations.",
      },
      {
        index: "04",
        title: "Telemetry & Product Analytics",
        desc: "Deep instrumentation with PostHog and Sentry for real-time customer behavioral insights and pro-active error resolution.",
      },
    ],
  },
  {
    icon: "code",
    slug: "next-js-platform-engineering",
    title: "Next.js Platform Engineering",
    domain: "saas-platforms",
    domainLabel: "SaaS & Platforms",
    desc: "High-concurrency web platforms and robust API orchestration.",
    tagline: "Engineered on modern React 19 and Next.js for sub-second page loads and seamless real-time data sync.",
    diagramType: "system",
    tools: ["Next.js", "React", "TypeScript", "Vercel", "Tailwind CSS", "Redis"],
    deliverables: ["Full-Stack Next.js App", "Edge API Layer", "Type-safe Schemas", "Vitals Optimization"],
    capabilities: [
      {
        index: "01",
        title: "Server Components & Edge Rendering",
        desc: "Harnessing React Server Components and ISR for near-instant Time to First Byte (TTFB) and optimal SEO performance.",
      },
      {
        index: "02",
        title: "Optimistic UI & Cache Orchestration",
        desc: "Zero-lag user feedback using TanStack Query, server actions, and distributed Redis caches across global edge regions.",
      },
      {
        index: "03",
        title: "Type-Safe Full-Stack Contracts",
        desc: "End-to-end type safety from database models to frontend components with TypeScript, eliminating runtime runtime bugs.",
      },
      {
        index: "04",
        title: "LCP & Core Web Vitals Optimization",
        desc: "Top-tier Core Web Vitals scores guaranteed on both mobile and desktop screens to boost ranking and conversions.",
      },
    ],
  },
  {
    icon: "mobile",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    domain: "saas-platforms",
    domainLabel: "SaaS & Platforms",
    desc: "Secure iOS/Android apps with production-grade AI features.",
    tagline: "Native-quality React Native & Expo applications delivered to both app stores with shared codebase velocity.",
    diagramType: "system",
    tools: ["React Native", "Expo", "TypeScript", "Firebase", "Supabase", "PostgreSQL"],
    deliverables: ["iOS & Android Apps", "Store Submission Support", "Offline Sync Layer", "Push Notification Setup"],
    capabilities: [
      {
        index: "01",
        title: "Cross-Platform Native Experience",
        desc: "60fps animations, intuitive gesture navigation, and native device hardware access built with modern Expo workflows.",
      },
      {
        index: "02",
        title: "Offline-First Sync & Local Storage",
        desc: "Seamless offline functionality with optimistic updates and robust background sync conflict resolution.",
      },
      {
        index: "03",
        title: "Push Notifications & Deep Linking",
        desc: "Targeted re-engagement loops with granular user preferences and universal links that deep-link straight into key screens.",
      },
      {
        index: "04",
        title: "App Store & Play Store Publishing",
        desc: "Automated CI/CD with EAS, handling certificates, review guidelines, and seamless over-the-air (OTA) updates.",
      },
    ],
  },
  {
    icon: "web",
    slug: "web-full-stack",
    title: "Web & Full-Stack",
    domain: "saas-platforms",
    domainLabel: "SaaS & Platforms",
    desc: "End-to-end web platforms, dashboards, Shopify commerce, and API-first architectures.",
    tagline: "Bespoke web applications, administrative command centers, and custom headless e-commerce systems.",
    diagramType: "system",
    tools: ["Next.js", "Node.js", "Shopify", "Tailwind CSS", "PostgreSQL", "PostHog"],
    deliverables: ["Custom Web Application", "Admin Command Center", "Database Schema", "CI/CD Setup"],
    capabilities: [
      {
        index: "01",
        title: "Custom Admin Dashboards",
        desc: "Data visualization, role-based controls, export pipelines, and administrative workflows that keep operations effortless.",
      },
      {
        index: "02",
        title: "Headless E-Commerce & Checkout",
        desc: "Shopify custom storefronts and lightning-fast modern checkout flows that maximize average order value.",
      },
      {
        index: "03",
        title: "Third-Party Stack Integrations",
        desc: "Bi-directional sync with CRMs, ERPs, payment processors, and external webhooks for a frictionless operating rhythm.",
      },
      {
        index: "04",
        title: "Security & Role-Based Access (RBAC)",
        desc: "Fine-grained permissions, encrypted secrets, and automated security scans protecting customer data at all times.",
      },
    ],
  },
  {
    icon: "design",
    slug: "branding-ui-ux-web-development",
    title: "Branding, UI/UX & Web Development",
    domain: "design-growth",
    domainLabel: "Product Design",
    desc: "Branding and logo design, UI/UX, website design and development, landing pages, and Framer / Webflow / Kajabi builds — one team from identity to launch.",
    tagline: "A unified studio process taking your product from identity and design tokens to high-converting production sites.",
    diagramType: "design",
    tools: ["Figma", "Framer", "Webflow", "React", "Storybook", "Tailwind CSS"],
    deliverables: ["Brand Identity Book", "Figma Design System", "High-Fidelity Prototypes", "Production CMS Site"],
    capabilities: [
      {
        index: "01",
        title: "Brand Identity & Visual Foundations",
        desc: "Logos, type scale, color theory, iconography, and comprehensive style guides that establish immediate market authority.",
      },
      {
        index: "02",
        title: "Product-Led UX & User Journeys",
        desc: "Wireframing, customer journey mapping, and usability testing to eliminate onboarding friction and guide intent.",
      },
      {
        index: "03",
        title: "Modular Design Systems in Figma",
        desc: "Atomic design component libraries, auto-layout variants, and token handoffs ensuring design and code remain in sync.",
      },
      {
        index: "04",
        title: "Pixel-Perfect Webflow & Framer Builds",
        desc: "Interactive marketing platforms, CMS-driven pages, and scroll-driven micro-interactions that your marketing team can manage.",
      },
    ],
  },
  {
    icon: "strategy",
    slug: "seo-conversion-optimisation",
    title: "SEO & Conversion Optimisation",
    domain: "design-growth",
    domainLabel: "Product Design",
    desc: "Search visibility and conversion rate optimisation, measured — not guessed.",
    tagline: "Engineer every page to attract high-intent organic visitors and systematically turn clicks into paying customers.",
    diagramType: "design",
    tools: ["PostHog", "Google Cloud", "Next.js", "Vercel", "Tailwind CSS", "Algolia"],
    deliverables: ["SEO Architecture Audit", "CRO Wireframes", "Schema Markup Implementation", "Conversion Tracking"],
    capabilities: [
      {
        index: "01",
        title: "Technical SEO & Schema Markup",
        desc: "Semantic HTML5, structured JSON-LD schemas, robots configuration, and crawl budget optimization for top search results.",
      },
      {
        index: "02",
        title: "Conversion Funnel & Dropoff Analysis",
        desc: "Heatmaps, session replays, and form completion tracking to uncover conversion leaks and improve signup velocity.",
      },
      {
        index: "03",
        title: "A/B Testing & Micro-Copy Iteration",
        desc: "Systematic testing of headlines, call-to-actions, and page structure to drive measurable lifts in customer acquisition.",
      },
      {
        index: "04",
        title: "Search Intent Keyword Architecture",
        desc: "Targeting high-intent enterprise keywords with high-ranking topic cluster pages that outpace competitors.",
      },
    ],
  },
  {
    icon: "auto",
    slug: "website-redesign-maintenance",
    title: "Website Redesign & Maintenance",
    domain: "design-growth",
    domainLabel: "Product Design",
    desc: "Redesigns, refreshes, and ongoing maintenance that keep your site fast, secure, and current.",
    tagline: "Re-architect legacy web experiences into sleek, high-performing flagships that stay up-to-date.",
    diagramType: "design",
    tools: ["Next.js", "Framer", "Webflow", "Cloudflare", "GitHub", "Vercel"],
    deliverables: ["Complete Site Redesign", "Zero-Downtime Migration", "Speed Optimization", "Monthly Retainer SLA"],
    capabilities: [
      {
        index: "01",
        title: "Legacy Code & UX Refactoring",
        desc: "Modernizing outdated frameworks, eliminating tech debt, and upgrading accessibility across all viewport sizes.",
      },
      {
        index: "02",
        title: "Continuous Speed & Security Audits",
        desc: "Proactive dependency patching, vulnerability scans, and performance tuning that guarantee high availability.",
      },
      {
        index: "03",
        title: "Content Architecture & CMS Migrations",
        desc: "Restructuring blog posts, case studies, and assets into manageable headless CMS collections with no broken URLs.",
      },
      {
        index: "04",
        title: "Dedicated Monthly SLA Support",
        desc: "Guaranteed rapid turnaround for new landing pages, feature tweaks, and growth experiments with a senior team.",
      },
    ],
  },
];


export const SITUATIONS = [
  { route: "Fix it", num: "01", quote: "“The MVP works, but I do not trust it.”", desc: "Get an AI-powered architecture readiness report before real users, scale, or diligence finds the gap.", start: "Autonomous AI Agents & RAG", to: "/services/autonomous-ai-agents", timing: "Start now" },
  { route: "Fix it", num: "02", quote: "“We built it with AI tools — now it needs to be production-grade.”", desc: "Scope and timeline are confirmed after a technical review, then we harden it for real traffic.", start: "AI Prototype Hardening", to: "/services/ai-prototype-hardening", timing: "Review first" },
  { route: "Build it right", num: "03", quote: "“We are starting a new product.”", desc: "Scoping, architecture and design decisions made while they are still inexpensive to change.", start: "SaaS Development", to: "/services/saas-development", timing: "Before implementation" },
  { route: "Build it right", num: "04", quote: "“Traffic is growing and the platform is creaking.”", desc: "High-concurrency web platforms and robust API orchestration that hold up past the demo.", start: "Next.js Platform Engineering", to: "/services/next-js-platform-engineering", timing: "Before scale" },
  { route: "Keep shipping", num: "05", quote: "“Senior review is the delivery bottleneck.”", desc: "Embed senior AI engineering into your production team, codebase, and delivery workflows.", start: "Forward Deployed AI Engineer", to: "/services/forward-deployed-ai-engineer", timing: "Ongoing continuity" },
  { route: "Keep shipping", num: "06", quote: "“Cloud costs are eating the margin.”", desc: "Cost-optimized AWS/GCP ecosystems. Unit economics, not guesswork.", start: "Elastic Infrastructure", to: "/services/elastic-infrastructure", timing: "Monthly engagement" },
];

const d = (slug) => `https://www.devowise.com/${slug}`;

export const DIRECTORY = {
  eyebrow: "Explore Devowise",
  title: "Every service, platform, industry, and guide.",
  sub: "A full directory of what we do and who we build for. Jump straight to a page.",
  groups: [
    {
      name: "Services", all: d("services"),
      items: SERVICES.map((s) => [s.title, d(`services/${s.slug}`)]),
    },
    {
      name: "Platforms", all: d("platforms"),
      items: [
        ["MindMesh", d("platforms/mindmesh")],
        ["JobFit AI", d("platforms/jobfit-ai")],
        ["BatchQ", d("platforms/batchq")],
        ["PrismPay", d("platforms/prismpay")],
        ["Clay", d("platforms/clay")],
        ["VELTO", d("platforms/velto")],
        ["Archon", d("platforms/archon")],
        ["GoPlay", d("platforms/goplay")],
        ["NOIRÈVE", d("platforms/noireve")],
      ],
    },
    {
      name: "Industries", all: d("industries"),
      items: [
        ["SaaS", d("industries/saas")],
        ["AI Startups", d("industries/ai-startups")],
        ["Healthcare", d("industries/healthcare")],
        ["Real Estate", d("industries/real-estate")],
        ["Restaurants", d("industries/restaurants")],
        ["Law Firms", d("industries/law-firms")],
        ["Finance", d("industries/finance")],
        ["E-commerce", d("industries/ecommerce")],
        ["Education", d("industries/education")],
        ["Travel", d("industries/travel")],
        ["Marketing Agencies", d("industries/marketing-agencies")],
        ["Construction", d("industries/construction")],
        ["Interior Design", d("industries/interior-design")],
        ["Coaches & Consultants", d("industries/coaches-consultants")],
      ],
    },
    {
      name: "Solutions", all: d("solutions"),
      items: [
        ["Website Not Converting?", d("solutions/website-not-converting")],
        ["Website Redesign Services", d("solutions/website-redesign")],
        ["Slow Website Optimisation", d("solutions/slow-website-optimisation")],
        ["Startup Website Design", d("solutions/startup-website-design")],
        ["MVP Design Services", d("solutions/mvp-design")],
        ["Improve Website Conversion", d("solutions/improve-conversion")],
        ["Build a Brand From Scratch", d("solutions/build-brand-scratch")],
        ["Modern Website Design", d("solutions/modern-website-design")],
        ["Mobile Responsive Website", d("solutions/mobile-responsive-website")],
        ["Custom Business Website", d("solutions/custom-business-website")],
      ],
    },
    {
      name: "Resources", all: d("resources"),
      items: [
        ["Framer vs Webflow: An Honest Comparison", d("resources/framer-vs-webflow")],
        ["Shopify vs WooCommerce: Which Should You Choose?", d("resources/shopify-vs-woocommerce")],
        ["Website Cost Guide 2026", d("resources/website-cost-guide")],
        ["Branding Checklist: Everything a Real Brand Needs", d("resources/branding-checklist")],
        ["Website Launch Checklist", d("resources/website-launch-checklist")],
        ["UX Best Practices for Product Teams", d("resources/ux-best-practices")],
        ["Website SEO Checklist", d("resources/website-seo-checklist")],
      ],
    },
    {
      name: "Blog Categories", all: d("blog"),
      items: [
        ["Branding", d("blog/category/branding")],
        ["UI/UX", d("blog/category/ui-ux")],
        ["Web Design", d("blog/category/web-design")],
        ["Development", d("blog/category/development")],
        ["Framer", d("blog/category/framer")],
        ["Webflow", d("blog/category/webflow")],
        ["Shopify", d("blog/category/shopify")],
        ["Kajabi", d("blog/category/kajabi")],
        ["SEO", d("blog/category/seo")],
        ["CRO", d("blog/category/cro")],
        ["AI", d("blog/category/ai")],
        ["Startups", d("blog/category/startups")],
        ["Marketing", d("blog/category/marketing")],
      ],
    },
  ],
};

export const STUDIO = {
  eyebrow: "About the studio",
  lines: ["Small team.", "Senior only.", "No ceremony."],
  p: "We are a small, senior team building AI and product systems for companies that take software seriously. We focus on the intersection of engineering, design and AI — shipping infrastructure, interfaces and automation that hold up under real load.",
  points: [
    "100% senior talent — no juniors learning on your budget",
    "Every engagement led by a principal, start to finish",
    "Working software demoed to you every single week",
    "All code, designs and IP transfer to you at close",
    "No account managers. No ceremony. Direct line to the builders.",
  ],
  img: "/team/studio.jpg",
};

export const DECISION_AID = {
  popup: {
    title: "Before you commit to another build sprint…",
    sub: "Get a senior view of the constraint, the evidence you have, and the next decision that removes the most risk.",
    primary: "Choose your starting point",
    secondary: "Book a technical review",
    note: "No email required for this decision aid. Dismiss once and this popup stays closed for the session.",
  },
  eyebrow: "Free decision aid",
  title: "The decision checks",
  sub: "Four signals behind a sound next decision",
  checks: [
    { t: "A clear outcome", d: "Make this visible before choosing the delivery path." },
    { t: "Known critical path", d: "Make this visible before choosing the delivery path." },
    { t: "Evidence you can inspect", d: "Make this visible before choosing the delivery path." },
    { t: "An ownership and handoff plan", d: "Make this visible before choosing the delivery path." },
  ],
  note: "The right next step may be a focused review, not the largest engagement.",
  quizTitle: "Where to start",
  quizSub: "Which situation sounds most like today?",
  situations: [
    {
      q: "We need a landing page, MVP feature, or AI prototype — fast.",
      rec: "Sprint",
      detail: "A 2–4 week focused build. Fixed scope, fast turnaround.",
    },
    {
      q: "We're building a full product — design system, app build, launch.",
      rec: "Partnership",
      detail: "1–3 months of principal-led engagement. Weekly demos, shared Linear.",
    },
    {
      q: "We have a live product that needs iteration, growth, and scaling.",
      rec: "Retainer",
      detail: "Ongoing embedded team. Dedicated capacity, senior only.",
    },
    {
      q: "We're not sure what the real constraint is yet.",
      rec: "Technical review",
      detail: "A 30-minute senior review — get the evidence before committing to a path.",
    },
  ],
};

export const projectSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const CTA = {
  title: "Let's build something exceptional.",
  sub: "Have an idea or product? We help turn it into a scalable digital system.",
  call: "Book a Call",
};

export const FOOTER_LINKS = [
  ["Case Studies", d("case-studies")],
  ["Blog", d("blog")],
  ["All Services", d("services")],
  ["All Platforms", d("platforms")],
  ["All Industries", d("industries")],
  ["All Solutions", d("solutions")],
  ["All Resources", d("resources")],
];

export const PRODUCT_DETAILS = {
  mindmesh: {
    tags: ["AI", "Web"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/x5xlzdf4aw0pvv6x6jm2.avif",
    summary: "AI-enhanced travel & lifestyle publishing platform with editorial-grade UX and headless CMS.",
    lead: "An editorial-grade travel and lifestyle platform powered by AI for smarter discovery and personalization.",
    overview: "At Devowise Studios, we designed and developed MindMesh, a modern blogging platform combining engaging storytelling with high performance, headless Sanity CMS control, AI-generated visuals, and lightweight scroll-driven animations.",
    architecture: "Built on Next.js, TypeScript, Tailwind CSS, OpenAI, and Sanity CMS with full performance, accessibility, and SEO optimization across every device.",
    tools: ["Next.js", "TypeScript", "OpenAI", "Vercel", "Tailwind CSS", "Sanity"],
  },
  "jobfit-ai": {
    tags: ["AI", "SaaS"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/fhk5off99wsy4rtg6vms.avif",
    summary: "AI-powered recruitment platform matching candidates to roles at scale using LLM-based fit scoring.",
    lead: "A recruitment platform that matches talent to roles at scale using LLM-based signals.",
    overview: "JobFit AI streamlines hiring by matching candidates to opportunities using AI-powered resume analysis, skills evaluation, and contextual fit scoring—replacing brittle keyword filtering with transparent multidimensional rankings.",
    architecture: "Full-stack Next.js, Node.js, PostgreSQL, OpenAI, and LangChain pipeline connecting automated resume ingestion, structured candidate profiles, and recruiter dashboards over REST APIs.",
    tools: ["Next.js", "Node.js", "PostgreSQL", "OpenAI", "LangChain", "shadcn/ui"],
  },
  batchq: {
    tags: ["AI", "Data"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/pdzoosftnkoukdxpv2vw.avif",
    summary: "Real-time AI data pipeline automation processing thousands of competitor URLs with live web intelligence.",
    lead: "Real-time AI data pipelines that let engineering teams orchestrate, monitor, and scale jobs.",
    overview: "BatchQ transforms large-scale competitor research into a fully automated AI workflow—continuously ingesting URLs, running live AI web research, and enriching structured records with zero manual intervention.",
    architecture: "Controlled batch processing with intelligent throttling, custom TypeScript/Python workers, Kafka/ClickHouse streaming, and Kubernetes orchestration for reliable high-volume throughput.",
    tools: ["React", "TypeScript", "Python", "Kafka", "ClickHouse", "Kubernetes"],
  },
  prismpay: {
    tags: ["Fintech", "Product"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/dlrvk0otsfjri9rl4dge.avif",
    summary: "Next-generation fintech payment interface engineered for clarity, transaction visibility, and trust.",
    lead: "A next-generation payment interface designed for clarity, trust, and speed.",
    overview: "PrismPay makes digital transactions simple and transparent—combining research-driven UX strategy, clear status hierarchies, and a reusable card-based design system validated across desktop and mobile.",
    architecture: "Modular React, Framer, Stripe, and shadcn/ui component architecture built for rapid fintech feature expansion.",
    tools: ["Figma", "Framer", "React", "Stripe", "shadcn/ui"],
  },
  clay: {
    tags: ["Web", "Design"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/jlp1znzefqnqliegbqp6.avif",
    summary: "Modern real estate discovery platform with a scalable design system and dynamic CMS listings.",
    lead: "A refined real estate website with a design system built to scale.",
    overview: "Clay simplifies property discovery across large dynamic inventories with structured search, filtering, and listing templates designed for clarity and high conversion.",
    architecture: "Built on Next.js, Tailwind CSS, Sanity CMS, and Vercel with SEO-friendly page architecture and modular UI components.",
    tools: ["Next.js", "Tailwind CSS", "Sanity", "Vercel"],
  },
  velto: {
    tags: ["E-commerce", "Web"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/mzrsbth59bt0gxajcgpz.avif",
    summary: "Editorial luxury fashion storefront engineered to spotlight products and drive conversion.",
    lead: "A premium landing page built to convert luxury fashion shoppers.",
    overview: "VELTO blends editorial magazine aesthetics with conversion-focused UX, refined typography, and distraction-free product presentation for luxury apparel.",
    architecture: "Crafted with Framer, Figma, and Motion as a reusable component system ready for full e-commerce scale.",
    tools: ["Framer", "Figma", "Motion"],
  },
  archon: {
    tags: ["Web", "Framer"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/znlna13le5kwwwiinkz2.avif",
    summary: "Category-defining B2B architecture & interior design platform with minimalist grid systems.",
    lead: "A category-defining B2B site with a modern engineering foundation.",
    overview: "Archon puts large-format architectural projects center stage using minimalist grid layouts, generous whitespace, and a cohesive typographic hierarchy.",
    architecture: "Engineered with Next.js, TypeScript, Tailwind CSS, and Framer Motion for fast, responsive storytelling and lead generation.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  goplay: {
    tags: ["Mobile", "Product"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/mqv7xfz9jzeln20n2jnm.avif",
    summary: "Mobile-first outdoor sports venue booking and community discovery app for iOS and Android.",
    lead: "A mobile-first outdoor sports booking product designed for daily use.",
    overview: "GoPlay makes discovering, booking, and joining local sports activities effortless—uniting venue reservations, player matching, and personalized recommendations in one mobile product.",
    architecture: "Built on React Native, Expo, Node.js, and PostgreSQL with Redis caching and ML-driven activity recommendations.",
    tools: ["React Native", "Expo", "Node.js", "PostgreSQL"],
  },
  noireve: {
    tags: ["Brand", "E-commerce"],
    img: "https://media.contra.com/image/upload/q_auto,w_1100/lfzbmz09gzhnj32ru1wx.avif",
    summary: "Luxury French beauty & skincare digital flagship built with editorial storytelling.",
    lead: "A brand experience for a French luxury beauty and skincare house.",
    overview: "NOIRÈVE delivers an immersive editorial journey through brand philosophy, rituals, collections, and ingredients—balancing cinematic visuals with intuitive product discovery.",
    architecture: "Designed with Framer, Figma, and Motion using asymmetrical magazine layouts and AI-assisted visual production.",
    tools: ["Framer", "Figma", "Motion"],
  },
};

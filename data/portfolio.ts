// All site content lives here. Edit this file to update the portfolio.
// In text fields, wrap words in **double asterisks** to give them a highlighter mark.

export const profile = {
  name: "Vedant Sahu",
  tagline: "Software Engineer · Computer Science at IIIT Nagpur",
  status: "open to SDE roles",
  location: "Nagpur, India",
  email: "sahuvedant06@gmail.com",
  phone: "+91-9131197684",
  resume: "/Vedant_Sahu_Resume.pdf",
  // Put a photo at public/photo.jpg (or .png / .webp) and it shows up as a polaroid automatically.
  photoCaption: "hi, that's me",
};

export const links = [
  { label: "GitHub", handle: "vedantsahu06", href: "https://github.com/vedantsahu06" },
  { label: "LinkedIn", handle: "vedant-sahu", href: "https://www.linkedin.com/in/vedant-sahu-84409a327/" },
  { label: "LeetCode", handle: "150+ solved", href: "https://leetcode.com/u/FlspTa9Pqs/" },
];

export const about = [
  "Hey, I'm Vedant — a software engineer and full-stack developer who enjoys building **systems that scale and don't break**.",
  "I work across backend engineering, APIs, and agentic AI, with a focus on turning ideas into reliable, production-ready software. I believe the best way to learn is by building, experimenting, and understanding how things work under the hood.",
  "**SIH 2025 Winner** · Former Engineering Intern at Teckybot",
  "Currently open to SDE opportunities.",
];

export const quickFacts = [
  { label: "focus", value: "Backend · distributed systems · storage" },
  { label: "building", value: "RaftKV, a key-value store in Go" },
  { label: "won", value: "Smart India Hackathon 2025" },
  { label: "main stack", value: "Go, TypeScript, Node.js, PostgreSQL" },
  { label: "based in", value: "Nagpur, India" },
  { label: "open to", value: "SDE roles" },
];

export const education = {
  school: "Indian Institute of Information Technology, Nagpur",
  degree: "B.Tech in Computer Science and Engineering",
  years: "2024 – 2028",
  cgpa: "9.09",
  cgpaNote: "up to Sem IV",
};

export type Shot = {
  src: string;
  alt: string;
  caption?: string;
  /** "cover" crops to the frame (site screenshots); "contain" shows the whole image (slides). */
  fit?: "cover" | "contain";
};

export const experience = [
  {
    role: "Software Developer Intern",
    company: "Teckybot",
    dates: "Jan 2026 – Jul 2026",
    summary:
      "Core technical team for the official Bharat Teck League (BTL) 2026 platform, a nationwide hackathon management system, from development to production.",
    points: [
      "Built full-stack features with Next.js, Node.js, Express.js and PostgreSQL: authentication, registrations, team management, dashboards, admin workflows and submissions.",
      "Load-tested auth, registration and public read endpoints with k6: stable at **100 concurrent users with zero failures** on Render and Supabase free tiers.",
      "Fixed high-concurrency database bottlenecks with **connection pool tuning**, and sped up registration with background queues and faster password hashing.",
      "Kept releases stable with **185 passing automated tests** across the backend.",
      "Integrated Razorpay payments with webhooks and AWS S3 storage; handled deployments and releases on Vercel, Render and Supabase.",
    ],
    links: [] as { label: string; href: string }[],
    lor: "https://drive.google.com/file/d/1IBmOnrgqAxCkoRiaU4oIB184Sl2riHXT/view",
    stack: ["Next.js", "Node.js", "Express", "PostgreSQL", "k6", "AWS S3", "Razorpay"],
    shots: [
      { src: "/projects/btl-1.webp", alt: "Bharat Teck League 2026 home page", caption: "BTL 2026 home page" },
      { src: "/projects/btl-2.webp", alt: "BTL 2026 event timeline", caption: "event timeline" },
    ] as Shot[],
  },
];

export type Project = {
  name: string;
  kind: string;
  status: string;
  blurb: string;
  points: string[];
  stack: string[];
  live?: string;
  github?: string;
  /** Screenshots to show (click to open the gallery). */
  shots?: Shot[];
  /** Hand-drawn architecture sketch, used when there are no screenshots. */
  sketch?: "copilot" | "raft" | "prashikshan";
  /** One-line fact on the sticky note stuck to the picture. */
  note: string;
  noteColor: "yellow" | "pink" | "blue" | "green";
  /** Featured projects get a one-line summary under the description. */
  oneLiner?: string;
};

export const projects: Project[] = [
  {
    name: "RaftKV",
    kind: "A distributed key-value store built from first principles",
    status: "in progress",
    blurb:
      "A persistent, log-structured key-value database in Go, designed around **crash consistency**, concurrent access and Raft-based replication.",
    oneLiner:
      "Building the internals of a database: from durable writes and memory management to crash recovery and distributed consensus.",
    points: [
      "Custom **WAL** with CRC32C checksums and group commit.",
      "Skip-list Memtable with tombstones, generation switching and immutable ReadViews.",
      "**SSTables** with block checksums and sparse indexes, published atomically via a Manifest.",
      "**Crash recovery** with WAL replay, safe WAL cleanup and fail-stop on partial writes.",
      "Tested crash scenarios, concurrent reads/writes and recovery paths.",
      "Next: Raft replication; the architecture is designed for it.",
    ],
    stack: ["Go", "Storage engine", "LSM-Tree", "WAL", "Raft consensus (planned)", "Concurrency"],
    github: "https://github.com/vedantsahu06/RaftKV",
    sketch: "raft",
    note: "WAL → memtable → SSTables",
    noteColor: "green",
    // Describe Raft replication as implemented only once Phase 3 and integration are complete.
  },
  {
    name: "Placement Copilot",
    kind: "Agentic AI placement assistant",
    status: "completed",
    blurb:
      "Reviews resumes, researches real job postings, finds skill gaps, builds learning roadmaps and runs mock interviews, with a LangGraph multi-agent copilot on top.",
    points: [
      "Five agents (resume, job market, ATS, learning, interview) run as **one streamed LangGraph graph** after a resume upload; the Gemini steps run in parallel.",
      "Deterministic code owns the facts: parsing with a 249-skill taxonomy, scores and skill gaps are computed in tested Python, and every Gemini claim is **checked against them before it is stored**.",
      "Supervisor copilot with approval-gated actions (human in the loop) and long-term memory in MongoDB.",
      "Production-minded: JWT with rotating refresh tokens, per-user isolation, rate limits and LLM budgets, and CI running pytest, mypy, Vitest and Playwright.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Gemini", "ChromaDB", "MongoDB", "React", "Docker"],
    github: "https://github.com/vedantsahu06/PlacementCopilot",
    sketch: "copilot",
    shots: [
      { src: "/projects/copilot-upload.webp", alt: "Resume upload screen", caption: "resume intake" },
      { src: "/projects/copilot-agents.webp", alt: "Career agents screen: five agents in one run", caption: "five agents, one run" },
      { src: "/projects/copilot-chat.webp", alt: "Multi-agent copilot chat", caption: "multi-agent copilot" },
    ],
    note: "facts from code, words from the LLM",
    noteColor: "yellow",
  },
  {
    name: "SUVIDHA",
    kind: "Unified smart civic service kiosk · MeitY × C-DAC",
    status: "top 40 of 750+ · national",
    blurb:
      "One kiosk for electricity, gas and municipal services. Built for the **C-DAC Smart City Challenge 2026**, a national challenge under the Ministry of Electronics and IT (MeitY), Government of India, where our team **cleared multiple elimination rounds to finish in the top 40 of 750+ teams**.",
    points: [
      "Bill payments, complaints and document upload in **22+ Indian languages**, with voice input and accessibility modes for blind, elderly and differently-abled citizens.",
      "Offline-first: an IndexedDB queue keeps the kiosk working on weak networks and syncs when it reconnects.",
      "WhatsApp bot for pre-visit document checks, OTP and offline Aadhaar eKYC, AI complaint routing with SLA tracking, and bill anomaly detection.",
      "Microservices (auth, bill pay, complaints, documents) behind an API gateway, on PostgreSQL, Redis and MongoDB, containerised for Kubernetes.",
    ],
    stack: ["React", "Microservices", "PostgreSQL", "Redis", "MongoDB", "Docker", "Kubernetes"],
    live: "https://suvidha-teal.vercel.app",
    shots: [
      { src: "/projects/suvidha-1.webp", alt: "SUVIDHA kiosk landing page", caption: "landing page" },
      { src: "/projects/suvidha-2.webp", alt: "Why India needs SUVIDHA section", caption: "the problem" },
      { src: "/projects/suvidha-3.webp", alt: "SUVIDHA features: engineered for scale", caption: "features" },
    ],
    note: "top 40 / 750+ teams, national round ✓",
    noteColor: "blue",
  },
  {
    name: "Prashikshan",
    kind: "Internship platform · SIH 2025",
    status: "national winner",
    blurb:
      "An NEP-compliant internship platform that won Smart India Hackathon 2025. I built its LLM-powered modules.",
    points: [
      "Gemini-powered **skill-gap analysis**, learning roadmaps, portfolio generation and internship recommendations.",
      "Industry trend analysis over large internship datasets.",
      "REST APIs, authentication, internship tracking, automated reports and faculty dashboards on Express.js and PostgreSQL.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Gemini API"],
    github: "https://github.com/parvatisanthosh/GapBridgers-Prashikshan",
    sketch: "prashikshan",
    note: "won SIH 2025 ★",
    noteColor: "pink",
  },
  {
    name: "Evotrix",
    kind: "Blockchain voting system",
    status: "live on Sepolia",
    blurb: "Elections run by a smart contract on Ethereum's Sepolia testnet: multi-authority control, one vote per voter, results nobody can edit.",
    points: [
      "Voting opens only after **every authority has verified**; authorities can also suspend voting in an emergency.",
      "Deterministic voter addresses derived from Aadhaar numbers, with double voting blocked on-chain.",
      "Live vote counts and an immutable winner declaration with tie handling; every action is auditable on the chain.",
    ],
    stack: ["Solidity", "Next.js", "TypeScript", "Ethers.js", "Hardhat", "MetaMask"],
    live: "https://evotrix.vercel.app",
    github: "https://github.com/vedantsahu06/Evotrix",
    shots: [{ src: "/projects/evotrix-1.webp", alt: "Evotrix voting dApp home page", caption: "voting dApp" }],
    note: "Solidity · Sepolia",
    noteColor: "yellow",
  },
];

export const skills = [
  { group: "Languages", items: ["Go", "TypeScript", "JavaScript", "Python", "SQL", "Solidity", "C++", "C", "HTML"] },
  { group: "Backend & databases", items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets", "PostgreSQL", "MongoDB", "Redis"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { group: "AI / LLM", items: ["LLM integration", "RAG", "Embeddings", "ChromaDB", "LangChain", "LangGraph", "Pydantic"] },
  { group: "Tools & cloud", items: ["Git", "Linux", "Docker", "AWS (EC2, S3)", "Vercel", "Render", "k6", "Postman", "Hardhat"] },
  { group: "Core CS", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

// Achievements and events you took part in. `big: true` gets the red circle.
export const achievements = [
  {
    event: "Smart India Hackathon 2025",
    result: "National Winner",
    detail: "Conducted by the Government of India. We built Prashikshan; I worked on its LLM modules.",
    project: "Prashikshan",
    big: true,
  },
  {
    event: "C-DAC Smart City Challenge 2026 (SUVIDHA), MeitY, Government of India",
    result: "Top 40 of 750+ teams, nationwide",
    detail: "National challenge by C-DAC under MeitY. Team Code Warriors cleared multiple elimination rounds with SUVIDHA, a unified civic service kiosk.",
    project: "SUVIDHA",
    big: true,
  },
  {
    event: "Bharat Teck League 2026",
    result: "Built the platform",
    detail: "Not a participant: I was on the team that built and ran the platform for this nationwide hackathon.",
    project: null,
    big: false,
  },
  {
    event: "LeetCode",
    result: "150+ problems solved",
    detail: "Data structures and algorithms practice.",
    project: null,
    big: false,
  },
];

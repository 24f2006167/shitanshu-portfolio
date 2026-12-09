export type ProjectDomain = "AI / ML" | "Full-Stack" | "3D & Simulation" | "Data Science";

export interface PipelineStage {
  step: string;
  label: string;
  detail: string;
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  domain: ProjectDomain;
  year: string;
  status: "Live" | "Research" | "Complete";
  featured?: boolean;
  metricValue: string;
  metricUnit: string;
  problem: string;
  solution: string;
  result: string;
  summary: string;
  challenge: string;
  architecture: PipelineStage[];
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
  layerKey: "nlp" | "fullstack" | "spatial" | "data";
}

export interface TimelineItem {
  id: string;
  period: string;
  category: "Education" | "Hackathon" | "Milestone";
  title: string;
  organization: string;
  description: string;
  metric?: string;
}

export const PROFILE = {
  name: "Shitanshu Chaurasiya",
  fullName: "Shitanshu Jayprakash Chaurasiya",
  handle: "24f2006167",
  role: "AI systems & full-stack engineering",
  subhead:
    "BS Data Science at IIT Madras — building production NLP models, hybrid search engines, and 3D web platforms.",
  education: "BS in Data Science & Applications, IIT Madras (Expected 2028)",
  location: "Mumbai, Maharashtra, India",
  email: "24f2006167@ds.study.iitm.ac.in",
  personalEmail: "dpeeuiit2024@gmail.com",
  phone: "+91 6388190956",
  links: {
    github: "https://github.com/24f2006167",
    linkedin: "https://www.linkedin.com/in/shitanshu-chaurasiya-417009339/",
    huggingface: "https://huggingface.co/Shitanshu06",
    website: "https://shitanshu-portfolio.vercel.app",
  },
  stats: [
    { label: "Public repos", numericValue: 30, decimals: 0, value: "30", unit: "repos" },
    { label: "2026 contributions", numericValue: 252, decimals: 0, value: "252", unit: "commits" },
    { label: "DeBERTa MAP@3", numericValue: 1.0, decimals: 4, value: "1.0000", unit: "score" },
    { label: "Python share", numericValue: 79.49, decimals: 2, value: "79.49", unit: "%" },
  ],
};

export const SYSTEM_LAYERS = [
  {
    id: "nlp" as const,
    name: "NLP & Transformers",
    description: "DeBERTa-v3 fine-tuning, Gradio inference, text classification",
    count: "4",
    unit: "models",
    accentLabel: "Cluster 01 · Helical Manifold",
  },
  {
    id: "fullstack" as const,
    name: "Full-Stack & Search",
    description: "Next.js, FastAPI, Hybrid RRF (BM25 + pgvector), Redis, JWT",
    count: "6",
    unit: "systems",
    accentLabel: "Cluster 02 · Retrieval Lattice",
  },
  {
    id: "spatial" as const,
    name: "Geospatial & 3D",
    description: "Three.js, React Three Fiber, SAR CV detection, Lagrangian drift",
    count: "3",
    unit: "engines",
    accentLabel: "Cluster 03 · Bathymetric Ridge",
  },
  {
    id: "data" as const,
    name: "Data & MLOps",
    description: "PyTorch, scikit-learn, GitHub Actions CI/CD, Docker, Vercel",
    count: "17",
    unit: "repos",
    accentLabel: "Cluster 04 · Telemetry Datum",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "jobfit-ai",
    title: "JobFit AI",
    tagline: "Resume-to-Job Matcher & 4-Pillar ATS Diagnostic Engine",
    domain: "Full-Stack",
    year: "2026",
    status: "Live",
    featured: true,
    metricValue: "4-Pillar",
    metricUnit: "ATS + RRF",
    problem:
      "Keyword-only ATS checkers miss semantic skill equivalents, while pure vector search overlooks exact tool requirements.",
    solution:
      "Built a Hybrid RRF retrieval engine fusing BM25 lexical scoring with pgvector dense embeddings, plus a Google XYZ bullet enhancer.",
    result:
      "Live 0–100 ATS diagnostic platform with explainable skill-gap reports deployed on Vercel with FastAPI & Redis.",
    summary:
      "Hybrid retrieval engine combining BM25 lexical matching with dense pgvector embeddings via Reciprocal Rank Fusion, paired with a 0–100 ATS diagnostic scanner and Google XYZ bullet enhancer.",
    challenge:
      "Standard keyword-only ATS checkers miss semantic skill equivalents, while pure vector search overlooks exact tool/certification matches required by technical recruiters.",
    architecture: [
      {
        step: "01",
        label: "Parse & Normalize",
        detail: "Extracts structured sections, experience bullets, and skill entities from uploaded resumes and target job descriptions.",
        tech: ["FastAPI", "Python", "Pydantic"],
      },
      {
        step: "02",
        label: "Hybrid RRF Retrieval",
        detail: "Runs parallel BM25 lexical scoring and dense vector similarity in PostgreSQL pgvector, fusing rankings via Reciprocal Rank Fusion.",
        tech: ["BM25", "pgvector", "PostgreSQL"],
      },
      {
        step: "03",
        label: "4-Pillar ATS Diagnostic",
        detail: "Scores alignment across Skills, Impact, Formatting, and Role Fit (0–100) with explainable gap breakdowns and Google XYZ rewrites.",
        tech: ["Next.js 14", "TypeScript", "Redis"],
      },
      {
        step: "04",
        label: "CI/CD & Deployment",
        detail: "Containerized backend services with automated GitHub Actions pipelines and edge-cached Next.js frontend on Vercel.",
        tech: ["Docker", "GitHub Actions", "Vercel"],
      },
    ],
    stack: ["Next.js 14", "FastAPI", "BM25", "pgvector", "Redis", "PostgreSQL", "Docker", "TypeScript"],
    liveUrl: "https://jobfit-ai-gilt.vercel.app",
    repoUrl: "https://github.com/24f2006167/jobfit-ai",
    layerKey: "fullstack",
  },
  {
    id: "smart-mcq-solver",
    title: "Smart MCQ Solver — DeBERTa-v3",
    tagline: "Multi-Model DeBERTa-v3 (0.4B & 0.2B) MCQ Answering Engine",
    domain: "AI / ML",
    year: "2026",
    status: "Live",
    featured: true,
    metricValue: "1.0000",
    metricUnit: "MAP@3",
    problem:
      "Single-model transformers struggle with subtle distractor options in analytical multiple-choice questions under strict ranking metrics.",
    solution:
      "Fine-tuned DeBERTa-v3-large (0.4B) and base (0.2B) checkpoints in PyTorch with calibrated logit ensembling and contextual pairing.",
    result:
      "Achieved a perfect 1.0000 MAP@3 score on the IIT Madras TDS evaluation and shipped a live Gradio 5.x HuggingFace Space.",
    summary:
      "Fine-tuned DeBERTa-v3-large (0.4B) and base (0.2B) contextual ensemble for multiple-choice reasoning, achieving a perfect 1.0000 MAP@3 score on the IIT Madras TDS evaluation and deployed with Gradio 5.x.",
    challenge:
      "Single-model transformers struggle with subtle distractor options in technical and analytical multiple-choice questions under strict ranking metrics.",
    architecture: [
      {
        step: "01",
        label: "Context Conditioning",
        detail: "Formats question stems, passage context, and candidate options into structured multiple-choice token pairs.",
        tech: ["Transformers", "DeBERTa-v3"],
      },
      {
        step: "02",
        label: "Dual-Scale Fine-Tuning",
        detail: "Trains DeBERTa-v3-large (0.4B) and base (0.2B) checkpoints in PyTorch with calibrated cross-entropy loss.",
        tech: ["PyTorch", "HuggingFace"],
      },
      {
        step: "03",
        label: "Ensemble Ranking",
        detail: "Blends calibrated logits across checkpoints to produce top-3 ranked predictions at 1.0000 MAP@3.",
        tech: ["Python", "NumPy"],
      },
      {
        step: "04",
        label: "Gradio 5.x Space",
        detail: "Serves real-time interactive inference and confidence distributions on HuggingFace Spaces.",
        tech: ["Gradio 5.x", "HF Spaces"],
      },
    ],
    stack: ["PyTorch", "DeBERTa-v3", "Transformers", "HuggingFace", "Gradio 5.x", "Python"],
    liveUrl: "https://huggingface.co/spaces/Shitanshu06/smart-mcq-solver",
    repoUrl: "https://github.com/24f2006167/Smart-MCQ-Solver-DeBERTa",
    layerKey: "nlp",
  },
  {
    id: "oceanguard-ai",
    title: "OceanGuard AI",
    tagline: "Marine Oil Spill Detection, MetOcean Backtracking & AIS Attribution",
    domain: "3D & Simulation",
    year: "2026",
    status: "Live",
    featured: true,
    metricValue: "5-Stage",
    metricUnit: "pipeline",
    problem:
      "Attributing marine oil spills requires bridging noisy satellite radar imagery, ocean current physics, and sparse vessel transponder logs.",
    solution:
      "Engineered a 5-stage pipeline combining Sentinel-1 SAR CV detection, reverse Lagrangian drift simulation, and AIS trajectory fusion.",
    result:
      "Built for SIH26143 (SamadhanLabs) with explainable vessel attribution dossiers and a live Next.js interface on Vercel.",
    summary:
      "Built for SIH26143 (SamadhanLabs): a five-stage geospatial pipeline that detects slicks from Sentinel-1 SAR imagery, runs reverse Lagrangian drift, and matches historical AIS vessel trajectories.",
    challenge:
      "Identifying the responsible vessel after a marine oil spill requires bridging satellite radar imagery, ocean current physics, and sparse maritime transponder logs.",
    architecture: [
      {
        step: "01",
        label: "SAR AI/CV Detect",
        detail: "Processes Sentinel-1 C-Band SAR amplitude imagery with adaptive thresholding, speckle reduction, and polygon extraction.",
        tech: ["Python", "Computer Vision", "SAR"],
      },
      {
        step: "02",
        label: "MetOcean Backtrack",
        detail: "Simulates reverse Lagrangian particle drift against wind and ocean current fields to estimate spill origin windows.",
        tech: ["Physics Sim", "MetOcean"],
      },
      {
        step: "03",
        label: "AIS Match & Rank",
        detail: "Cross-references historical AIS vessel tracks with backtracked polygons using multi-factor evidence fusion.",
        tech: ["AIS Telemetry", "Geospatial"],
      },
      {
        step: "04",
        label: "Attribution Dossier",
        detail: "Generates explainable attribution scores and interactive visual evidence for maritime investigators.",
        tech: ["Next.js", "Vercel"],
      },
    ],
    stack: ["Python", "SAR CV", "Lagrangian Drift", "AIS Analytics", "Next.js", "Vercel"],
    liveUrl: "https://oilspils.vercel.app",
    repoUrl: "https://github.com/24f2006167/Oilspils",
    layerKey: "spatial",
  },
  {
    id: "nexvora",
    title: "Nexvora Career Platform",
    tagline: "AI Developer Career Platform & Online Coding Judge",
    domain: "Full-Stack",
    year: "2026",
    status: "Live",
    metricValue: "1,000+",
    metricUnit: "DSA problems",
    problem:
      "Developer prep tools fragment code execution, structured DSA roadmaps, and mock interviews across disconnected apps.",
    solution:
      "Architected a unified Next.js 16 + FastAPI workspace with an embedded Monaco editor, JWT auth, and PostgreSQL 16 tracking.",
    result:
      "Live career platform hosting 1,000+ DSA problems, a 34-day curriculum, and 6 role-specific roadmaps.",
    summary:
      "End-to-end developer preparation platform featuring a 1,000+ problem online judge, Monaco code editor with real-time execution, a 34-day DSA curriculum, 6 role roadmaps, and mock interviews.",
    challenge:
      "Combining low-latency code execution, structured curriculum tracking, and AI interview feedback in a single cohesive developer workspace.",
    architecture: [
      {
        step: "01",
        label: "Workspace UI",
        detail: "App Router frontend in Next.js 16 & React 19 embedding Monaco Editor for multi-language code authoring.",
        tech: ["Next.js 16", "React 19", "Monaco Editor"],
      },
      {
        step: "02",
        label: "FastAPI Judge & Auth",
        detail: "REST APIs with JWT authentication handling problem submissions, test-case grading, and roadmap state.",
        tech: ["FastAPI", "JWT", "TypeScript"],
      },
      {
        step: "03",
        label: "Relational Persistence",
        detail: "PostgreSQL 16 schema storing user progress across 34-day sprints, 6 role tracks, and submission histories.",
        tech: ["PostgreSQL 16", "SQL"],
      },
    ],
    stack: ["Next.js 16", "React 19", "FastAPI", "PostgreSQL 16", "Monaco Editor", "JWT Auth", "TypeScript"],
    liveUrl: "https://career-platform-backend.vercel.app",
    repoUrl: "https://github.com/24f2006167/career-platform-backend",
    layerKey: "fullstack",
  },
  {
    id: "railpulse",
    title: "RailPulse",
    tagline: "Event-Driven Railway Operations & Disruption Management Platform",
    domain: "3D & Simulation",
    year: "2026",
    status: "Complete",
    metricValue: "Real-Time",
    metricUnit: "event bus",
    problem:
      "Cascading delays across interconnected railway corridors require correlating heterogeneous track, platform, and weather events.",
    solution:
      "Designed an event-driven simulation engine modeling trains, stations, and weather anomalies with AI-assisted decision support.",
    result:
      "Real-time incident correlation and downstream delay prediction architecture.",
    summary:
      "Simulated railway operations platform modeling trains, stations, platforms, tracks, and weather events through an event-driven architecture for real-time disruption correlation and AI-assisted decision support.",
    challenge:
      "Cascading delays across interconnected railway corridors require correlating heterogeneous operational, track, and weather events in real time.",
    architecture: [
      {
        step: "01",
        label: "Telemetry Simulator",
        detail: "Simulates trains, station platforms, track segments, and weather anomalies emitting structured operational events.",
        tech: ["Python", "Simulation"],
      },
      {
        step: "02",
        label: "Event Correlation",
        detail: "Processes event streams to detect route conflicts, platform bottlenecks, and cascading delay propagation.",
        tech: ["Event-Driven", "State Machine"],
      },
      {
        step: "03",
        label: "AI Decision Support",
        detail: "Surfaces predicted downstream impacts and rerouting recommendations to operations dashboards.",
        tech: ["AI Inference", "REST API"],
      },
    ],
    stack: ["Python", "Event-Driven Architecture", "Real-Time Simulation", "AI Decision Support"],
    repoUrl: "https://github.com/24f2006167/RailPulse",
    layerKey: "spatial",
  },
  {
    id: "arcade-tracker",
    title: "STS Arcade Tracker",
    tagline: "Google Skills Arcade Leaderboard & 3D Hex-Node Globe",
    domain: "3D & Simulation",
    year: "2026",
    status: "Live",
    metricValue: "3D WebGL",
    metricUnit: "R3F globe",
    problem:
      "Static Google Skills Boost profiles lack historical point tracking and competitive cohort leaderboards.",
    solution:
      "Built a Next.js 14 + Supabase tracker with public profile ingestion, snapshot history, and a React Three Fiber hex-node globe.",
    result:
      "Live leaderboard deployed on Vercel with automated badge tier parsing and 3D WebGL visualization.",
    summary:
      "Public Google Skills Boost profile scraper and historical points/badges tracker featuring an interactive 3D hex-node globe hero built with React Three Fiber and backed by Supabase.",
    challenge:
      "Turning static cloud-skill badge counts into a live competitive leaderboard with historical snapshots and responsive WebGL 3D visuals.",
    architecture: [
      {
        step: "01",
        label: "Profile Ingestion",
        detail: "Fetches public Google Skills Boost profiles, parses badge tiers, and computes Arcade point totals.",
        tech: ["Next.js 14", "TypeScript"],
      },
      {
        step: "02",
        label: "Snapshot History",
        detail: "Persists profile snapshots and leaderboard rankings in Supabase PostgreSQL.",
        tech: ["Supabase", "PostgreSQL"],
      },
      {
        step: "03",
        label: "3D Hex-Node Globe",
        detail: "Renders an interactive Three.js / React Three Fiber hex-node globe hero with smooth frame-rate budgeting.",
        tech: ["Three.js", "React Three Fiber"],
      },
    ],
    stack: ["Next.js 14", "TypeScript", "Three.js", "React Three Fiber", "Supabase", "Vercel"],
    liveUrl: "https://arcade-tracker-pink.vercel.app",
    repoUrl: "https://github.com/24f2006167/Arcade-Tracker",
    layerKey: "spatial",
  },
  {
    id: "vehicle-parking-v2",
    title: "Vehicle Parking App V2",
    tagline: "Multi-Role Parking Lot & Reservation System",
    domain: "Full-Stack",
    year: "2026",
    status: "Complete",
    metricValue: "RBAC",
    metricUnit: "multi-role",
    problem:
      "Coordinating concurrent parking spot reservations, release workflows, and admin lot controls across roles.",
    solution:
      "Implemented a Vue frontend paired with Python Flask/FastAPI REST APIs, token auth, and SQLite persistence.",
    result:
      "Complete multi-role parking management system with user booking and superuser analytics.",
    summary:
      "Full-stack vehicle parking management platform with user and superuser roles, real-time spot availability tracking, reservation lifecycle, and analytics dashboards.",
    challenge:
      "Coordinating concurrent spot reservations, release workflows, and role-based administrative controls cleanly across frontend and backend.",
    architecture: [
      {
        step: "01",
        label: "Vue Dashboard",
        detail: "Responsive single-page interface for spot booking, release, and admin lot configuration.",
        tech: ["Vue", "JavaScript", "CSS"],
      },
      {
        step: "02",
        label: "Python API & RBAC",
        detail: "Flask / FastAPI REST endpoints enforcing user and superuser permissions with token auth.",
        tech: ["Python", "Flask", "SQLite"],
      },
    ],
    stack: ["Vue", "Python", "Flask", "FastAPI", "SQLite", "JavaScript"],
    repoUrl: "https://github.com/24f2006167/Vehicle_parking_app_V2",
    layerKey: "fullstack",
  },
  {
    id: "customer-segmentation",
    title: "Customer Segmentation & Retail Analytics",
    tagline: "Clustering Pipelines & Commercial KPI Dashboards",
    domain: "Data Science",
    year: "2025",
    status: "Complete",
    metricValue: "K-Means",
    metricUnit: "clustering",
    problem:
      "Raw campaign and transaction tables obscure distinct customer personas and revenue drivers.",
    solution:
      "Built feature engineering and unsupervised clustering pipelines in Python with scikit-learn, Pandas, and Seaborn.",
    result:
      "Actionable customer segment profiles and commercial KPI visualizations.",
    summary:
      "End-to-end exploratory analysis and unsupervised customer segmentation across income, spending behavior, and demographics, paired with retail sales KPI reporting.",
    challenge:
      "Translating raw campaign and transaction tables into actionable customer personas and revenue drivers.",
    architecture: [
      {
        step: "01",
        label: "Feature Engineering",
        detail: "Cleans demographic and spending distributions, handling outliers and scaling features for clustering.",
        tech: ["Python", "Pandas", "NumPy"],
      },
      {
        step: "02",
        label: "Segmentation & Viz",
        detail: "Applies clustering algorithms and exports KPI dashboards for marketing targeting.",
        tech: ["scikit-learn", "Matplotlib", "Seaborn"],
      },
    ],
    stack: ["Python", "Pandas", "scikit-learn", "Matplotlib", "Seaborn", "Jupyter"],
    repoUrl: "https://github.com/24f2006167/marketing-customer-segmentation-dashboard",
    layerKey: "data",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Data Analysis with Python",
    issuer: "Cognitive Class",
    year: "2026",
  },
  {
    title: "Introduction to Data Analytics",
    issuer: "Simplilearn SkillUp",
    year: "2026",
  },
  {
    title: "Introduction to Cognos Analytics",
    issuer: "Cognitive Class",
    year: "2026",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "iitm-bs",
    period: "2024 — Expected 2028",
    category: "Education",
    title: "BS in Data Science & Applications",
    organization: "Indian Institute of Technology Madras",
    description:
      "Core coursework in Machine Learning, Statistics, Algorithms, Database Systems, and Modern Application Development.",
    metric: "IIT Madras",
  },
  {
    id: "kaggle-nlp",
    period: "2026",
    category: "Milestone",
    title: "Kaggle Comment Category Prediction",
    organization: "Kaggle Competition",
    description:
      "Built text classification pipelines achieving 0.83766 public score and 0.82809 private score.",
    metric: "0.83766 Public · 0.82809 Private",
  },
  {
    id: "sih-oceanguard",
    period: "2026-08",
    category: "Hackathon",
    title: "OceanGuard AI — Marine Spill Attribution",
    organization: "SIH26143 · SamadhanLabs",
    description:
      "Engineered a 5-stage Sentinel-1 SAR detection, MetOcean reverse Lagrangian drift, and AIS vessel trajectory fusion pipeline.",
    metric: "5-Stage Pipeline",
  },
  {
    id: "deberta-map3",
    period: "2026",
    category: "Milestone",
    title: "DeBERTa-v3 Multi-Model MCQ Solver",
    organization: "IIT Madras TDS Evaluation · HuggingFace",
    description:
      "Fine-tuned DeBERTa-v3-large (0.4B) and base (0.2B) ensemble, achieving a perfect evaluation score and deploying on Gradio 5.x.",
    metric: "1.0000 MAP@3",
  },
  {
    id: "production-ship",
    period: "2026-08 — 2026-12",
    category: "Milestone",
    title: "Full-Stack AI & 3D Web Deployments",
    organization: "GitHub @24f2006167",
    description:
      "Shipped JobFit AI (Hybrid RRF + 4-Pillar ATS), Nexvora Career Platform (1,000+ DSA problems), RailPulse, and STS Arcade Tracker.",
    metric: "252 Commits · 30 Repos",
  },
];

export const SCAN_LOG = [
  { date: "2026-12", target: "GitHub Profile @24f2006167", domain: "Activity", metric: "252", unit: "commits", live: true },
  { date: "2026-10", target: "NEXUS-GRID", domain: "Systems", metric: "Active", unit: "repo", live: true },
  { date: "2026-09", target: "RailPulse", domain: "Simulation", metric: "Event-Driven", unit: "arch", live: false },
  { date: "2026-09", target: "STS Arcade Tracker", domain: "3D / Next.js", metric: "R3F", unit: "Vercel", live: true },
  { date: "2026-08", target: "OceanGuard AI (SIH26143)", domain: "SAR / Geospatial", metric: "5-Stage", unit: "Vercel", live: true },
  { date: "2026-08", target: "JobFit AI", domain: "Hybrid RRF / ATS", metric: "pgvector", unit: "Vercel", live: true },
  { date: "2026-08", target: "Nexvora Career Platform", domain: "Full-Stack / DSA", metric: "1,000+", unit: "problems", live: true },
  { date: "2026", target: "Smart MCQ Solver DeBERTa-v3", domain: "NLP / PyTorch", metric: "1.0000", unit: "MAP@3", live: true },
];

export const STACK_GROUPS = [
  {
    category: "Languages",
    items: ["Python (79.49%)", "TypeScript", "JavaScript", "SQL", "C++"],
  },
  {
    category: "AI, ML & NLP",
    items: ["PyTorch", "Transformers (DeBERTa-v3)", "HuggingFace", "scikit-learn", "Gradio 5.x", "Tableau", "Cognos Analytics"],
  },
  {
    category: "Backend & Data",
    items: ["FastAPI", "Flask", "PostgreSQL 16", "pgvector", "Redis", "Supabase", "JWT Auth"],
  },
  {
    category: "Frontend & 3D",
    items: ["Next.js 16", "React 19", "Vue", "Tailwind CSS", "Three.js", "React Three Fiber"],
  },
  {
    category: "Infra & MLOps",
    items: ["Docker", "GitHub Actions", "Vercel", "Linux", "CI/CD Pipelines"],
  },
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  whoami: [
    "name       : Shitanshu Chaurasiya (@24f2006167)",
    "education  : BS in Data Science & Applications — IIT Madras",
    "focus      : Production AI/ML Systems, NLP Fine-Tuning, Full-Stack & 3D Web",
    "location   : India",
  ],
  "projects --live": [
    "01  JobFit AI               -> https://jobfit-ai-gilt.vercel.app",
    "02  Smart MCQ Solver        -> https://huggingface.co/spaces/Shitanshu06/smart-mcq-solver  [MAP@3: 1.0000]",
    "03  OceanGuard AI           -> https://oilspils.vercel.app",
    "04  Nexvora Career Platform -> https://career-platform-backend.vercel.app",
    "05  STS Arcade Tracker      -> https://arcade-tracker-pink.vercel.app",
  ],
  "stack --ml": [
    "models     : DeBERTa-v3-large (0.4B), DeBERTa-v3-base (0.2B), RoBERTa",
    "retrieval  : Hybrid RRF (BM25 + pgvector dense embeddings)",
    "frameworks : PyTorch, HuggingFace Transformers, scikit-learn, Gradio 5.x",
    "vision/sim : Sentinel-1 SAR CV, Reverse Lagrangian Drift, AIS Trajectory Fusion",
  ],
  "stack --web": [
    "frontend   : Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Vue",
    "3d/motion  : Three.js, React Three Fiber, Framer Motion",
    "backend    : FastAPI, Flask, PostgreSQL 16, Redis, Supabase, JWT Auth",
    "devops     : Docker, GitHub Actions, Vercel, Linux",
  ],
  contact: [
    "student    : 24f2006167@ds.study.iitm.ac.in",
    "personal   : dpeeuiit2024@gmail.com",
    "phone      : +91 6388190956",
    "github     : https://github.com/24f2006167",
    "linkedin   : https://www.linkedin.com/in/shitanshu-chaurasiya-417009339/",
    "huggingface: https://huggingface.co/Shitanshu06",
  ],
};

export const PROFILE = {
  name: "Matheesha Herath",
  handle: "MatheeshaDanindu",
  location: "Sri Lanka",
  email: "matheeshadanindu@gmail.com",
  phone: "+94 76 365 1960",
  degree: "BSc (Hons) in Information Technology",
  university: "University of Kelaniya",
  graduation: "Expected Nov 2026",
  links: {
    github: "https://github.com/MatheeshaDanindu",
    linkedin: "https://www.linkedin.com/in/matheesha-herath",
    trailblazer: "https://www.salesforce.com/trailblazer/matheeshaherath",
  },
  lenses: {
    balanced: {
      id: "balanced",
      label: "Balanced (Ops + Dev)",
      shortLabel: "Balanced",
      headline: "IT Undergraduate · Systems, Enterprise Platforms & Software Builder",
      summary:
        "Final-year BSc (Hons) IT student at the University of Kelaniya and former Software Engineer Intern at CodeTerriers. Experienced across Salesforce enterprise modules, full-stack web & SQL systems, Python pipelines, and collaborative Git workflows.",
      statusText: "Open to IT Ops & Software Roles",
      highlightSkills: ["Salesforce", "PostgreSQL", "Node.js", "React", "Python", "Git"],
    },
    ops: {
      id: "ops",
      label: "IT Ops & Platforms",
      shortLabel: "IT Ops & Platforms",
      headline: "IT Undergraduate · Enterprise Platform Ops, Databases & Reliability",
      summary:
        "Final-year IT undergraduate with hands-on Salesforce platform configuration (Experience Cloud, Flow Builder, HRMS modules), relational database administration (PostgreSQL, MySQL), REST API workflows, and shell/MPI experiment scripting.",
      statusText: "Targeting IT Ops / Platform Support",
      highlightSkills: ["Experience Cloud", "Flow Builder", "PostgreSQL", "MySQL", "Shell Scripts", "Git PRs"],
    },
    swe: {
      id: "swe",
      label: "Software Engineering",
      shortLabel: "Software Dev",
      headline: "IT Undergraduate · Full-Stack, Mobile, Python & Interactive XR Developer",
      summary:
        "Final-year IT undergraduate and former Software Engineer Intern building production-style web apps (React, Node.js, PostgreSQL), mobile apps (Android, Flutter), geospatial deep learning pipelines (PyTorch), and WebXR/Unity experiences.",
      statusText: "Targeting Junior Software / Dev Roles",
      highlightSkills: ["React", "Node.js", "Java / Android", "PyTorch", "Unity / C#", "Apex / LWC"],
    },
  },
};

export const TELEMETRY_ITEMS = [
  { key: "AVAILABILITY", value: "Graduating Nov 2026 · Open Now", tone: "emerald" },
  { key: "LOCATION", value: "Sri Lanka (On-site / Remote)", tone: "neutral" },
  { key: "INTERNSHIP", value: "CodeTerriers Pvt Ltd (2025–2026)", tone: "cyan" },
  { key: "CERTIFICATIONS", value: "3x Salesforce Certified", tone: "amber" },
  { key: "PUBLICATION", value: "DRC 2026 · PRISMA 2020 SLR", tone: "neutral" },
];

export const SKILL_MODULES = [
  {
    code: "MOD-01",
    title: "Platforms, Ops & Tooling",
    opsRelevant: true,
    items: [
      "Salesforce Apex & LWC",
      "Experience Cloud",
      "Flow Builder",
      "Agentforce",
      "Salesforce DX",
      "Shell Scripts & MPI",
      "Git & PR Workflows",
      "KPI Dashboards",
    ],
  },
  {
    code: "MOD-02",
    title: "Backend, APIs & Databases",
    opsRelevant: true,
    items: [
      "Node.js & Express",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Firebase Realtime DB",
      "PHP",
      "Flask",
      "Stripe & Email Workflows",
    ],
  },
  {
    code: "MOD-03",
    title: "Frontend, Mobile & XR",
    opsRelevant: false,
    items: [
      "JavaScript & React",
      "Java (Android / Swing)",
      "Dart & Flutter",
      "HTML5, CSS3 & Bootstrap",
      "Three.js & WebXR",
      "A-Frame & AR.js",
      "Unity & C#",
    ],
  },
  {
    code: "MOD-04",
    title: "Data, ML & Media",
    opsRelevant: false,
    items: [
      "Python",
      "PyTorch",
      "NumPy & pandas",
      "scikit-learn",
      "GeoPandas & Rasterio",
      "Matplotlib",
      "Premiere Pro & After Effects",
    ],
  },
];

export const PROJECTS = [
  {
    id: "nuwaraeliya-cabs",
    index: "01",
    title: "Nuwaraeliya Cabs",
    year: "2025",
    category: "web-systems",
    categoryLabel: "Web & Systems",
    roleType: "Full-Stack & Workflows",
    opsPriority: 1,
    swePriority: 1,
    repo: "https://github.com/MatheeshaDanindu/nuwaraeliya-cabs",
    summary:
      "Multi-role cab booking platform covering customer, driver, and administrator workflows backed by PostgreSQL.",
    highlights: [
      "Built React frontend and Express REST API for vehicle browsing, bookings, and role-specific dashboards.",
      "Implemented overlapping-booking validation and vehicle availability checks to protect data integrity.",
      "Integrated Stripe advance payments, email notifications, FullCalendar scheduling, and Chart.js reporting.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Stripe", "FullCalendar", "Chart.js"],
  },
  {
    id: "erp-system",
    index: "02",
    title: "C Square ERP",
    year: "2025",
    category: "enterprise-ops",
    categoryLabel: "Enterprise & Ops",
    roleType: "Operations & Reporting",
    opsPriority: 2,
    swePriority: 5,
    repo: "https://github.com/MatheeshaDanindu/erp_system",
    summary:
      "Customer, item, and invoice management ERP with SQL-join reporting and input validation.",
    highlights: [
      "Developed customer and item CRUD workflows backed by database-driven category and district lookups.",
      "Implemented invoice, invoice-item, and inventory reports using SQL joins and date-range filters.",
      "Added form and input validation across operational data entry screens.",
    ],
    stack: ["PHP", "MySQL", "Bootstrap", "JavaScript", "SQL Joins"],
  },
  {
    id: "parallel-susy",
    index: "03",
    title: "Parallel Classification (SUSY)",
    year: "2026",
    category: "python-hpc",
    categoryLabel: "Python & HPC",
    roleType: "Team Project · Systems",
    opsPriority: 3,
    swePriority: 6,
    repo: "https://github.com/ChathurK/Parallel-Classification-Using-the-SUSY-Dataset",
    summary:
      "Sequential vs. MPI-parallel k-nearest-neighbour benchmarking pipeline on the SUSY dataset.",
    highlights: [
      "Configured experiment process counts and updated the runner scripts for reproducible parallel runs.",
      "Maintained repository hygiene by excluding heavy dataset files from version control and documenting source files.",
      "Supported performance comparison across sequential and distributed MPI execution configurations.",
    ],
    stack: ["C", "MPI", "Python", "Shell Scripts", "Git"],
  },
  {
    id: "pawsy-inventory",
    index: "04",
    title: "PAWSY Inventory System",
    year: "2024",
    category: "enterprise-ops",
    categoryLabel: "Enterprise & Ops",
    roleType: "Team Project · Ops & Repo",
    opsPriority: 4,
    swePriority: 8,
    repo: "https://github.com/MatheeshaDanindu/petshop_management",
    summary:
      "Inventory, user account, and stock reporting application built via structured Git branches and PRs.",
    highlights: [
      "Implemented inventory search and editing workflows for pet shop stock and user account records.",
      "Reorganised frontend and backend directory structure for clearer maintainability.",
      "Delivered navigation and user-management updates through Git feature branches and pull requests.",
    ],
    stack: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap", "Git PRs"],
  },
  {
    id: "landslide-mapping",
    index: "05",
    title: "Landslide Susceptibility Mapping",
    year: "2026",
    category: "python-hpc",
    categoryLabel: "Python & HPC",
    roleType: "Research & ML Pipeline",
    opsPriority: 6,
    swePriority: 2,
    repo: "https://github.com/MatheeshaDanindu/Landslide-Forecasting-System",
    summary:
      "Geospatial deep learning pipeline combining Sentinel-2 imagery and terrain derivatives with Flask inference.",
    highlights: [
      "Built preprocessing for cloud masking, spectral indices, terrain features, rasterisation, and spatial cross-validation.",
      "Implemented U-Net and DeepLabV3+ segmentation models with Focal-Dice loss and precision/recall/F1/IoU/ROC-AUC metrics.",
      "Added a Flask inference demo and documented the boundary between susceptibility mapping and live forecasting.",
    ],
    stack: ["Python", "PyTorch", "GeoPandas", "Rasterio", "scikit-learn", "Flask"],
  },
  {
    id: "arcane-chemistry",
    index: "06",
    title: "Arcane Chemistry (WebXR)",
    year: "2026",
    category: "mobile-xr",
    categoryLabel: "Mobile & XR",
    roleType: "Interactive Browser AR",
    opsPriority: 8,
    swePriority: 3,
    repo: "https://github.com/MatheeshaDanindu/arcane-chemistry",
    summary:
      "Marker-based and markerless browser AR alchemy experience using Three.js, WebXR hit testing, and A-Frame.",
    highlights: [
      "Implemented marker-based 3D spellbook with tap-to-open interaction and touch page-turning gestures.",
      "Built markerless object placement via Three.js and WebXR hit testing with raycasting ingredient selection.",
      "Created potion-brewing state machine with ingredient validation, reaction history, particles, and audio feedback.",
    ],
    stack: ["JavaScript", "Three.js", "WebXR", "A-Frame", "AR.js", "glTF"],
  },
  {
    id: "vr-crime-scene",
    index: "07",
    title: "Crime Scene Investigation VR",
    year: "2026",
    category: "mobile-xr",
    categoryLabel: "Mobile & XR",
    roleType: "Team Project · Unity VR",
    opsPriority: 9,
    swePriority: 4,
    repo: "https://github.com/MishelLiyanage/VR_App",
    summary:
      "Unity Universal Render Pipeline VR environment with reusable prefabs, lighting, physics joints, and spatial audio.",
    highlights: [
      "Packaged investigation environment (briefing board, evidence table, shelving, cabinet) as a reusable prefab.",
      "Wrote C# MonoBehaviour scripts for coroutine light flickering and HingeJoint-triggered door audio.",
      "Configured lighting, materials, ambient audio, and collisions via merged team pull requests.",
    ],
    stack: ["Unity", "C#", "URP", "Prefabs", "Physics Joints", "AudioSource"],
  },
  {
    id: "tummy-yummy",
    index: "08",
    title: "TummyYummy Android",
    year: "2024",
    category: "mobile-xr",
    categoryLabel: "Mobile & XR",
    roleType: "Team Project · Android",
    opsPriority: 7,
    swePriority: 7,
    repo: "https://github.com/samodawijesooriya/TummyYummy",
    summary:
      "Firebase-backed Android recipe application with review workflows and native system share intents.",
    highlights: [
      "Implemented recipe sharing via Android ACTION_SEND Intents using live recipe details loaded from Firebase.",
      "Built review Java models, adapters, and dialog/item layouts alongside recipe view, edit, and delete updates.",
      "Collaborated via Git commits and merged feature pull requests within a multi-screen team app.",
    ],
    stack: ["Java", "Android Studio", "XML", "Firebase Realtime DB", "Intents"],
  },
  {
    id: "flutter-calculator",
    index: "09",
    title: "Flutter Calculator",
    year: "2024",
    category: "mobile-xr",
    categoryLabel: "Mobile & XR",
    roleType: "Mobile Utility",
    opsPriority: 10,
    swePriority: 9,
    repo: "https://github.com/MatheeshaDanindu/calculator_flutter",
    summary:
      "Cross-platform Flutter calculator supporting expression evaluation, scientific operations, and error handling.",
    highlights: [
      "Designed responsive Material interface with StatefulWidget expression entry and result display.",
      "Supported factorial, square root, percentage, and decimal input with graceful invalid-operation feedback.",
    ],
    stack: ["Dart", "Flutter", "Material Widgets", "expressions"],
  },
  {
    id: "cake-fantasy",
    index: "10",
    title: "Cake Fantasy Desktop POS",
    year: "2024",
    category: "enterprise-ops",
    categoryLabel: "Enterprise & Ops",
    roleType: "7-Member Team · Java",
    opsPriority: 5,
    swePriority: 10,
    repo: null,
    summary:
      "Desktop inventory, billing, customer, and supplier management application built in Java Swing and MySQL.",
    highlights: [
      "Collaborated in a 7-member team covering inventory tracking, billing, customers, and supplier workflows.",
      "Contributed Swing graphical interfaces and automated PDF invoice generation using iText with MySQL persistence.",
    ],
    stack: ["Java", "Swing", "MySQL", "iText PDF"],
  },
];

export const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    company: "CodeTerriers Private Limited",
    domain: "Salesforce Development & Enterprise Systems",
    period: "2025 – 2026",
    bullets: [
      "Developed and improved HRMS modules using Apex and Lightning Web Components (LWC) to support internal data management.",
      "Configured and customised Salesforce Experience Cloud sites for client-facing portal functionality.",
      "Designed analytics dashboards to report project key performance indicators (KPIs).",
    ],
  },
];

export const PUBLICATION = {
  title:
    "The Illusion of Clarity: A Systematic Literature Review on Cognitive Load and Error Detection in Visual vs. Text-Based Logic among Early Career Practitioners",
  authors: "Matheesha Herath & Chalani Oruthotaarachchi",
  venue: "Published and presented at DRC 2026",
  summary:
    "PRISMA 2020-guided synthesis of 30 studies examining visual vs. textual logic representations, cognitive load, and error detection.",
};

export const CERTIFICATIONS = [
  {
    name: "Salesforce Certified Platform App Builder",
    year: "2026",
    badge: "APP BUILDER",
  },
  {
    name: "Salesforce Certified Agentforce Specialist",
    year: "2025",
    badge: "AGENTFORCE",
  },
  {
    name: "Salesforce Certified Platform Foundations",
    year: "2025",
    badge: "FOUNDATIONS",
  },
];

export const EDUCATION = [
  {
    institution: "University of Kelaniya",
    program: "BSc Honours in Information Technology",
    period: "2023 – Present (Expected Nov 2026)",
  },
  {
    institution: "Dharmaraja College Kandy",
    program: "GCE A/L: Combined Maths, Physics, ICT · O/L: 9 As",
    period: "2013 – 2022",
  },
];

export const ACHIEVEMENTS = [
  "First Runner-Up — J'PURA EXPO EXPOGENIUS QUEST (2023)",
  "Finalist — CodeTerriers Salesforce Hackfest",
  "Provincial Finalist — IEEE INSL, Colombo North Region",
  "Co-Chair, Walk for Hope — University of Kelaniya Leo Club (2023–2025)",
  "Member — Inventors Club (2023–2024) & Rotaract Club (2023–2025)",
  "Freelance Video Editor, Motion Graphics Designer & YouTube Creator",
];

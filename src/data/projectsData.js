export const projectCategories = [
  "All",
  "In Development",
  "Frontend",
  "Full-Stack Personal",
  "PWA",
];

export const projectsList = [
  {
    id: "tanstack-playground",
    slug: "tanstack-playground",
    title: "TanStack Playground — Interactive Learning Platform",
    shortTitle: "TanStack Playground",
    category: "Full-Stack Personal Project",
    filterGroup: "Full-Stack Personal",
    status: "In Development",
    concepts: [
      "Interactive Code Sandbox",
      "TanStack Ecosystem",
      "In-Browser Execution",
      "Dual-Pane IDE UI",
      "JWT Authentication",
    ],
    summary:
      "Interactive browser-based learning and code execution platform for mastering 13 TanStack libraries with a Monaco editor, live Sandpack sandboxes, and Spring Boot persistence.",
    description:
      "An actively developed full-stack educational platform built to explore the TanStack library ecosystem through real, editable, multi-file React and TypeScript sandboxes. Developers can experiment directly in an embedded Monaco editor, run code instantaneously inside an isolated CodeSandbox Sandpack preview, toggle network latency or HTTP error simulations, and optionally sign in to sync progress and bookmarks with a Spring Boot and PostgreSQL backend.",
    problemStatement:
      "Learning an interconnected ecosystem like TanStack from static documentation alone makes it difficult to see how caching, stale times, virtualization, routing loaders, and error retries behave across realistic multi-file applications.",
    solution:
      "Built an interactive dual-pane learning workspace pairing collapsible lesson theory, a multi-file Monaco TypeScript editor, and live client-side Sandpack execution with simulation controls, a Ctrl+K command palette, and optional JWT-authenticated persistence via Spring Boot and Neon PostgreSQL.",
    highlights: [
      "13 modular TanStack tracks covering Query, Table, Router, Form, Virtual, Start, DB, Store, Pacer, Devtools, Ranger, Hotkeys, and AI",
      "Dual-pane workspace with collapsible theory panel, multi-file Monaco editor, and resizable split views",
      "Isolated client-side Sandpack execution engine with live preview, built-in console stream, and auto-recompile",
      "Interactive simulation controls for network delay, HTTP errors, retry counts, and cache invalidation",
      "Global Ctrl+K / Cmd+K command palette across all libraries, 54 curriculum topics, and API symbols",
      "Offline localStorage editing plus optional JWT-authenticated progress and bookmark sync",
    ],
    architecture: {
      summary:
        "React 19 + TypeScript SPA with in-browser Sandpack bundling paired with a Spring Boot 3.4.2 REST API and Neon Serverless PostgreSQL.",
      layers: [
        {
          label: "Frontend & Learning Workspace",
          detail:
            "React 19, TypeScript 5, Vite 8, TanStack Router, TanStack Query, Tailwind CSS v4, and Radix UI.",
        },
        {
          label: "Editor & Execution Engine",
          detail:
            "Monaco Editor (@monaco-editor/react) and CodeSandbox Sandpack for isolated in-browser TypeScript bundling.",
        },
        {
          label: "Backend & Data (Personal Project)",
          detail:
            "Spring Boot 3.4.2 (Java 21), Spring Security stateless JWT, Flyway migrations, and Neon PostgreSQL 16.",
        },
      ],
      note: "Currently in active development. Spring Boot is used in this personal learning project and is not part of my professional work experience.",
    },
    techStack: [
      "React 19",
      "TypeScript",
      "TanStack Router",
      "TanStack Query",
      "Monaco Editor",
      "Sandpack",
      "Tailwind CSS v4",
      "Spring Boot",
      "PostgreSQL (Neon)",
    ],
    demoUrl: "https://tanstack-playground.vercel.app/dashboard",
  },
  {
    id: "apex-finance",
    slug: "apex-finance",
    title: "ApexFinance — Personal Finance & Budget App",
    shortTitle: "ApexFinance",
    category: "Full-Stack Personal Project",
    filterGroup: "Full-Stack Personal",
    concepts: [
      "React Frontend",
      "Spring Boot REST API",
      "JWT Authentication",
      "Personal Finance Tracking",
      "Budget Alerts",
    ],
    summary:
      "Personal finance application for tracking accounts, income, expenses, transfers, budgets, and monthly cash flow.",
    description:
      "A full-stack personal project with a React frontend and Spring Boot REST API. The application provides account and transaction tracking, budget alerts, monthly cash-flow charts, CSV export, and JWT-based authentication. Spring Boot is used here in a personal project; it is not part of my professional work experience.",
    problemStatement:
      "Managing multiple financial accounts, tracking recurring income and expenses, and monitoring monthly category budgets across spreadsheets becomes error-prone and lacks timely visibility when spending approaches limits.",
    solution:
      "Built a dedicated React web client paired with a Spring Boot REST API and PostgreSQL database to centralize accounts, transactions, transfers, and budgets behind JWT authentication, complete with proactive threshold alerts and CSV exports.",
    highlights: [
      "Dashboard for accounts, income, expenses, and transfers with live balance updates",
      "Budget alerts at 80% and 100% of the configured budget",
      "Monthly cash-flow charts and transaction history",
      "CSV export for transaction records",
      "JWT login and protected frontend routes",
    ],
    architecture: {
      summary:
        "Separated client-server architecture with dedicated repositories for the React frontend and Spring Boot REST backend.",
      layers: [
        {
          label: "Frontend Client",
          detail: "React + Vite + Tailwind CSS SPA with protected routes and CSV export.",
        },
        {
          label: "Authentication",
          detail: "JWT-based login flow securing client routes and API requests.",
        },
        {
          label: "Backend & Data (Personal Project)",
          detail: "Java & Spring Boot REST API connected to PostgreSQL (Neon).",
        },
      ],
      note: "Spring Boot is used in this personal learning project and is not part of my professional work experience.",
    },
    techStack: [
      "React",
      "Tailwind CSS",
      "Vite",
      "Java",
      "Spring Boot",
      "REST API",
      "JWT",
      "PostgreSQL (Neon)",
    ],
    githubUrl: "https://github.com/TejasKarambe/finance-client",
    githubFrontendUrl: "https://github.com/TejasKarambe/finance-client",
    githubBackendUrl: "https://github.com/TejasKarambe/finance",
    demoUrl: "https://apex-finance-lilac.vercel.app/",
  },
  {
    id: "career-pulse",
    slug: "career-pulse",
    title: "CareerPulse — Job Application Tracker",
    shortTitle: "CareerPulse",
    category: "Frontend Project",
    filterGroup: "Frontend",
    concepts: [
      "Job Application Tracking",
      "Kanban Board",
      "Analytics",
      "Offline Storage",
    ],
    summary:
      "Job application tracker with a drag-and-drop pipeline, interview calendar, dashboard statistics, and local data portability.",
    description:
      "A frontend application for managing job applications through a visual pipeline. It includes application status tracking, interview scheduling, dashboard statistics, and JSON import/export, with local storage for offline use.",
    problemStatement:
      "Job seekers tracking dozens of active applications, interview dates, and stage transitions need a fast, structured interface that stays accessible offline without requiring account sign-up or external spreadsheets.",
    solution:
      "Designed an offline-first React SPA centered on a drag-and-drop application pipeline from Applied to Offer, supported by an interview calendar, summary statistics, and portable JSON import/export.",
    highlights: [
      "Drag-and-drop application pipeline from Applied to Offer",
      "Dashboard with application statistics",
      "Interview calendar",
      "JSON import and export",
      "Offline-capable local data storage",
    ],
    architecture: {
      summary:
        "Client-side React SPA persisting user records locally in IndexedDB with portable JSON serialization.",
      layers: [
        {
          label: "UI & Motion",
          detail: "React + Tailwind CSS interface with GSAP-powered interactive transitions.",
        },
        {
          label: "Local Persistence",
          detail: "IndexedDB storage enabling offline-capable access without a remote backend.",
        },
        {
          label: "Data Portability",
          detail: "JSON import and export workflows for backup and cross-device transfer.",
        },
      ],
    },
    techStack: ["React", "Tailwind CSS", "GSAP", "Vite", "IndexedDB"],
    githubUrl: "https://github.com/TejasKarambe/CareerPulse",
    demoUrl: "https://tejaskarambe.in/CareerPulse/",
  },
  {
    id: "typing-master",
    slug: "typing-master",
    title: "Typing Master — Typing Practice App",
    shortTitle: "Typing Master",
    category: "Frontend & PWA",
    filterGroup: "PWA",
    concepts: [
      "Typing Practice",
      "Progressive Lessons",
      "Analytics",
      "PWA",
    ],
    summary:
      "Installable offline typing practice app with structured lessons, a typing game, and performance analytics.",
    description:
      "A JavaScript-based typing practice application built as an installable Progressive Web App. It offers structured lessons, an interactive falling-words game, and analytics for typing speed, accuracy, and weak keys.",
    problemStatement:
      "Improving touch-typing speed and accuracy requires structured progression, targeted feedback on error-prone keys, and uninterrupted offline availability across practice sessions.",
    solution:
      "Built an installable Progressive Web App featuring 70+ structured typing lessons, an interactive falling-words arcade mode, and real-time WPM, accuracy, and weak-key analytics backed by local IndexedDB persistence.",
    highlights: [
      "More than 70 typing lessons",
      "Falling-words arcade game",
      "Typing speed and accuracy tracking",
      "Weak-key analytics",
      "Offline PWA support",
    ],
    architecture: {
      summary:
        "Zero-backend Progressive Web App combining Service Worker asset caching with IndexedDB progress storage.",
      layers: [
        {
          label: "Application Core",
          detail: "Modular JavaScript application bundled with Vite.",
        },
        {
          label: "Offline Capability",
          detail: "Service Workers enabling app installation and offline practice sessions.",
        },
        {
          label: "Progress & Metrics",
          detail: "IndexedDB persistence for lesson completion, speed, accuracy, and weak-key stats.",
        },
      ],
    },
    techStack: ["JavaScript", "Vite", "PWA", "Service Workers", "IndexedDB"],
    githubUrl: "https://github.com/TejasKarambe/TypingMaster",
    demoUrl: "https://tejaskarambe.in/TypingMaster/",
  },
];

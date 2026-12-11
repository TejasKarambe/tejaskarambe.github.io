export const projectCategories = [
  "All",
  "Frontend",
  "Full-Stack Personal",
  "PWA",
];

export const projectsList = [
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

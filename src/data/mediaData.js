/**
 * Centralized Media Registry
 * --------------------------
 * Add your images and videos into `public/media/...` and reference them here.
 * UI components automatically render images, videos (with controls), responsive grids,
 * lazy loading, and full-screen lightbox navigation without code changes.
 *
 * Media Item Shape:
 * {
 *   id: "unique-id",
 *   src: "/media/projects/apex-finance/dashboard.png", // or .mp4 / .webm
 *   type: "image" | "video",
 *   alt: "Accessible description",
 *   caption: "Optional caption shown below media and in lightbox",
 *   thumbnail: "/media/projects/apex-finance/dashboard-thumb.jpg", // optional poster/thumb
 * }
 */

export const profileMedia = {
  portrait: {
    // Set src to "/media/profile/portrait.jpg" once you add your photo to public/media/profile/
    src: "",
    alt: "Tejas Karambe — Software Engineer (Frontend)",
    caption: "Tejas Karambe · Pune, India",
  },
  resume: {
    path: "/media/profile/Tejas_Karambe_Resume.pdf",
    fileName: "Tejas_Karambe_Resume.pdf",
  },
};

export const experienceMedia = {
  "sdc-software-developer": [
    {
      id: "sdc-dashboard-uis",
      src: "/media/experience/DashboardUIs.mp4",
      type: "video",
      alt: "Video walkthrough of university ERP dashboards and module interfaces",
      caption: "Walkthrough of production ERP dashboard interfaces built with React, Material UI, and TanStack Query.",
    },
    {
      id: "sdc-staff-attendance",
      src: "/media/experience/StaffAttendance.png",
      type: "image",
      alt: "Staff attendance dashboard showing date range filters, attendance summary metrics, working-hours trend, and attendance records table",
      caption: "Staff attendance analytics and daily login/logout tracking view with date-range filters and charts.",
    },
    {
      id: "sdc-recruitment-process",
      src: "/media/experience/recruitmentprocess.png",
      type: "image",
      alt: "Recruitment requisition report displaying filterable register and 10-stage recruitment pipeline status tracker",
      caption: "Recruitment Requisition Report with school/status filtering and multi-stage hiring workflow tracker.",
    },
  ],
  "sdc-intern": [
    {
      id: "sdc-intern-staff-enrollment",
      src: "/media/experience/StaffEnrollementForm.png",
      type: "image",
      alt: "CampusERP Staff Enrollment form with staff search, official details, and basic identity fields",
      caption: "Staff Enrollment module form with structured sections and field-level validations.",
    },
    {
      id: "sdc-intern-swagger-ui",
      src: "/media/experience/swaggerui.png",
      type: "image",
      alt: "Swagger OpenAPI documentation for Campus ERP REST API endpoints",
      caption: "Swagger / OpenAPI specification used to inspect endpoints and integrate REST APIs during sprints.",
    },
  ],
};

export const projectsMedia = {
  "tanstack-playground": {
    cover: "/media/projects/tanstack-playground/dashboard.png",
    gallery: [
      {
        id: "tanstack-playground-dashboard",
        src: "/media/projects/tanstack-playground/dashboard.png",
        type: "image",
        alt: "TanStack Playground dashboard displaying 13 supported libraries, 54 curriculum topics, mastery progress bar, and sidebar navigation",
        caption: "Platform dashboard showing mastery progress, supported TanStack libraries, and curriculum topic overview.",
      },
      {
        id: "tanstack-playground-editor",
        src: "/media/projects/tanstack-playground/editor.png",
        type: "image",
        alt: "TanStack Playground dual-pane workspace showing TanStack Virtual theory panel, Monaco TypeScript editor, and live 10,000-item Sandpack preview",
        caption: "Interactive dual-pane learning workspace with collapsible theory panel, Monaco TypeScript editor, and live Sandpack preview.",
      },
      {
        id: "tanstack-playground-libraries",
        src: "/media/projects/tanstack-playground/libraries.png",
        type: "image",
        alt: "TanStack Query library track view listing package version, track progress, and structured topics with difficulty badges",
        caption: "Library track overview for TanStack Query displaying version metadata, progress tracking, and topic breakdown.",
      },
    ],
  },
  "apex-finance": {
    cover: "/media/projects/apex-finance/cover.png",
    gallery: [
      {
        id: "apex-dashboard",
        src: "/media/projects/apex-finance/full_app_demo.mp4",
        type: "video",
        alt: "ApexFinance Full Application Demo",
        caption: "Full Application walkthrough",
      },
    ],
  },
  "career-pulse": {
    cover: "/media/projects/career-pulse/dashboard.png",
    gallery: [
      {
        id: "career-pulse-dashboard",
        src: "/media/projects/career-pulse/dashboard.png",
        type: "image",
        alt: "CareerPulse dashboard showing pipeline summary cards, conversion funnel chart, and upcoming interviews",
        caption: "Dashboard with pipeline totals, conversion funnel chart, upcoming interviews, and recent activity.",
      },
      {
        id: "career-pulse-board",
        src: "/media/projects/career-pulse/applicationboard.png",
        type: "image",
        alt: "CareerPulse drag-and-drop Kanban application board across Applied, Screening, Interview, Offer, and Rejected stages",
        caption: "Drag-and-drop Kanban pipeline for moving job applications across hiring stages.",
      },
      {
        id: "career-pulse-calendar",
        src: "/media/projects/career-pulse/calender.png",
        type: "image",
        alt: "CareerPulse monthly interview schedule calendar and logged interview commitments list",
        caption: "Interview schedule calendar and chronological list of logged interview commitments.",
      },
      {
        id: "career-pulse-analytics",
        src: "/media/projects/career-pulse/analysis.png",
        type: "image",
        alt: "CareerPulse analytics view displaying work arrangement breakdown, applications timeline, and salary benchmark chart",
        caption: "Analytics & conversion rates covering work arrangement split, monthly submissions, and salary ranges.",
      },
      {
        id: "career-pulse-question-bank",
        src: "/media/projects/career-pulse/questionbank.png",
        type: "image",
        alt: "CareerPulse interview question bank and personal response notes view",
        caption: "Searchable interview question bank with personal talking points and response notes.",
      },
    ],
  },
  "typing-master": {
    cover: "/media/projects/typing-master/dashboard.png",
    gallery: [
      {
        id: "typing-master-dashboard",
        src: "/media/projects/typing-master/dashboard.png",
        type: "image",
        alt: "Typing Master dashboard displaying daily goal progress, WPM, accuracy, streak metrics, and weekly activity",
        caption: "Dashboard overview tracking daily practice goals, best/average WPM, accuracy, and weekly activity.",
      },
      {
        id: "typing-master-test",
        src: "/media/projects/typing-master/test.png",
        type: "image",
        alt: "Typing Master active typing test with live WPM, accuracy, progress indicators, and on-screen keyboard",
        caption: "Timed typing test mode with real-time WPM, accuracy feedback, and interactive on-screen keyboard.",
      },
      {
        id: "typing-master-result",
        src: "/media/projects/typing-master/result.png",
        type: "image",
        alt: "Typing Master test results screen showing WPM timeline chart and most missed characters",
        caption: "Post-test results summary with raw/net WPM, consistency, timeline graph, and missed character breakdown.",
      },
      {
        id: "typing-master-lessons",
        src: "/media/projects/typing-master/lessons.png",
        type: "image",
        alt: "Typing Master progressive curriculum listing home row fundamentals lessons",
        caption: "Structured typing curriculum guiding users step by step from home row fundamentals.",
      },
      {
        id: "typing-master-games",
        src: "/media/projects/typing-master/games.png",
        type: "image",
        alt: "Typing Master Word Arcade screen featuring six single-player typing games",
        caption: "Word Arcade with interactive typing games including Word Stream, Time Bomb Defusal, and Word Invaders.",
      },
      {
        id: "typing-master-themes",
        src: "/media/projects/typing-master/theme.png",
        type: "image",
        alt: "Typing Master theme selector showing Midnight, Graphite, Paper, Forest, Ocean, Sunset, Neon, Lavender, and Monochrome themes",
        caption: "Built-in theme selector offering light and dark color schemes.",
      },
    ],
  },
};

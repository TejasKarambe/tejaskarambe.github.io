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
    // Example:
    // {
    //   id: "sdc-erp-overview",
    //   src: "/media/experience/erp-dashboard.png",
    //   type: "image",
    //   alt: "Examination ERP module interface",
    //   caption: "Role-based examination workflow built with React, MUI, and TanStack Query.",
    // },
  ],
  "sdc-intern": [
    // Example:
    // {
    //   id: "sdc-intern-attendance",
    //   src: "/media/experience/attendance-module.mp4",
    //   type: "video",
    //   alt: "Attendance tracking module walkthrough",
    //   caption: "Faculty workload and attendance UI demo.",
    //   thumbnail: "/media/experience/attendance-poster.png",
    // },
  ],
};

export const projectsMedia = {
  "apex-finance": {
    // Set cover to "/media/projects/apex-finance/cover.png" once added
    cover: null,
    gallery: [
      // Example:
      // {
      //   id: "apex-dashboard",
      //   src: "/media/projects/apex-finance/dashboard.png",
      //   type: "image",
      //   alt: "ApexFinance dashboard overview",
      //   caption: "Main account overview and monthly cash-flow breakdown.",
      // },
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

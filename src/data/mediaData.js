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
    // Place your actual resume PDF at public/media/profile/Tejas_Karambe_Resume.pdf
    // and set path to "/media/profile/Tejas_Karambe_Resume.pdf"
    path: "",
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
    cover: null,
    gallery: [
      // Add screenshots or videos in public/media/projects/career-pulse/
    ],
  },
  "typing-master": {
    cover: null,
    gallery: [
      // Add screenshots or videos in public/media/projects/typing-master/
    ],
  },
};

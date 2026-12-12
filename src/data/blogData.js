/**
 * Personal Blog Registry
 * ----------------------
 * Add your personal articles to `blogPosts` below.
 * Posts with `published: true` appear automatically on `/blog`, `/blog/:slug`,
 * and in the Writing section on the Home page.
 *
 * Supported content block types inside `blocks`:
 * - { type: "paragraph", text: "..." }
 * - { type: "heading", text: "..." }
 * - { type: "subheading", text: "..." }
 * - { type: "list", ordered: false, items: ["...", "..."] }
 * - { type: "quote", text: "...", attribution: "Optional source" }
 * - { type: "code", language: "tsx", filename: "Optional filename", code: "..." }
 * - { type: "image", src: "/media/blog/example.png", alt: "...", caption: "..." }
 * - { type: "video", src: "/media/blog/demo.mp4", alt: "...", caption: "...", thumbnail: "" }
 * - { type: "callout", title: "Note", text: "..." }
 */

export const blogPosts = [
  {
    id: "lessons-building-enterprise-react-applications",
    slug: "lessons-building-enterprise-react-applications",
    published: true,
    title: "What I Learned Building React Applications for Enterprise ERP Systems",
    summary:
      "Working on enterprise ERP applications taught me that frontend development is about much more than building components. Here are the engineering lessons I learned about API integration, state management, reusable components, and translating business requirements into reliable interfaces.",
    category: "Frontend Engineering",
    tags: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Enterprise Applications",
      "Frontend Architecture",
    ],
    publishedAt: "2026-12-12",
    // Add cover image to public/media/blog/enterprise-react-cover.png and set coverImage below
    coverImage: "",
    coverAlt: "Modern enterprise web application dashboard",
    blocks: [
      {
        type: "paragraph",
        text: "When I started working as a frontend developer, I thought most of the work would revolve around building components, styling pages, and connecting APIs. But working on enterprise ERP applications changed that perspective. In a real application, the challenge is not simply making something look good. It is making sure that it works correctly for different users, handles complex business requirements, and remains maintainable as the application grows.",
      },
      {
        type: "paragraph",
        text: "During my experience at the Software Development Cell (SDC), Dr. D. Y. Patil Unitech Society, I worked on ERP modules used by more than 10,000 students, faculty members, and administrative staff. This experience helped me understand several important aspects of professional frontend development.",
      },
      {
        type: "heading",
        text: "1. Understanding Requirements Before Writing Code",
      },
      {
        type: "paragraph",
        text: "One of the biggest lessons I learned is that development should not start immediately after receiving a UI requirement. Enterprise applications often contain business rules, validations, user permissions, and workflows that need to be understood first.",
      },
      {
        type: "paragraph",
        text: "For example, an examination-related interface may look like a simple form or table, but the underlying workflow can involve different user roles, validation rules, and data dependencies. Understanding these requirements before implementation helps avoid unnecessary rework.",
      },
      {
        type: "callout",
        title: "My takeaway",
        text: "A good frontend developer does not just implement what is visible on the screen. They understand the business process behind it.",
      },
      {
        type: "heading",
        text: "2. API Integration Is More Than Fetching Data",
      },
      {
        type: "paragraph",
        text: "Connecting a React application to a REST API sounds straightforward, but production applications require more careful handling. Loading states, API errors, empty responses, pagination, authentication, and data synchronization all affect the user experience.",
      },
      {
        type: "paragraph",
        text: "I learned the importance of discussing API contracts with backend developers before starting implementation. Having clarity about request parameters, response structures, validation errors, and status codes makes frontend integration more predictable.",
      },
      {
        type: "heading",
        text: "3. Managing Server State with TanStack Query",
      },
      {
        type: "paragraph",
        text: "As applications grow, managing API data manually using component state becomes difficult. This is where TanStack Query becomes useful.",
      },
      {
        type: "paragraph",
        text: "It provides a structured approach to server-state management through caching, background refetching, loading states, error handling, and query invalidation. Instead of repeatedly implementing the same API-handling logic, developers can create reusable query patterns.",
      },
      {
        type: "code",
        language: "tsx",
        filename: "useStudentsQuery.ts",
        code: "import { useQuery } from '@tanstack/react-query';\n\nasync function fetchStudents(page: number) {\n  const response = await fetch(`/api/students?page=${page}`);\n\n  if (!response.ok) {\n    throw new Error('Failed to fetch students');\n  }\n\n  return response.json();\n}\n\nexport function useStudentsQuery(page: number) {\n  return useQuery({\n    queryKey: ['students', page],\n    queryFn: () => fetchStudents(page),\n  });\n}",
      },
      {
        type: "paragraph",
        text: "The query key identifies the data being requested. When the page parameter changes, TanStack Query can maintain separate cached results for each page. This becomes particularly useful when working with large datasets and paginated tables.",
      },
      {
        type: "heading",
        text: "4. Reusable Components Make a Difference",
      },
      {
        type: "paragraph",
        text: "Enterprise applications often contain many forms, tables, dialogs, filters, and dashboard components. Implementing every interface independently creates duplication and makes future changes harder.",
      },
      {
        type: "paragraph",
        text: "Working with React, Material UI, and React Hook Form helped me understand the value of reusable components. A consistent component structure makes interfaces easier to maintain and provides a more predictable experience across different modules.",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Keep components focused on a clear responsibility.",
          "Reuse common form and table patterns.",
          "Separate API logic from presentation where appropriate.",
          "Use consistent validation and error handling.",
          "Avoid unnecessary complexity and premature abstraction.",
        ],
      },
      {
        type: "heading",
        text: "5. Role-Based Interfaces Need Careful Planning",
      },
      {
        type: "paragraph",
        text: "Different users interact with the same enterprise application in different ways. Administrators, teachers, and staff members may have different permissions and responsibilities.",
      },
      {
        type: "paragraph",
        text: "The frontend needs to reflect those permissions through appropriate navigation, actions, and screen visibility. However, hiding a button in React is not a security mechanism. Authorization must also be enforced by the backend.",
      },
      {
        type: "heading",
        text: "6. Performance Matters When Data Grows",
      },
      {
        type: "paragraph",
        text: "A table containing a small number of records may work perfectly during development but behave differently when it needs to handle thousands of rows. Performance should be considered as part of the design rather than treated as an afterthought.",
      },
      {
        type: "paragraph",
        text: "Pagination, server-side filtering, appropriate caching, efficient rendering, and avoiding unnecessary component updates are important considerations when building data-heavy interfaces.",
      },
      {
        type: "heading",
        text: "7. Communication Is Part of Development",
      },
      {
        type: "paragraph",
        text: "Another important lesson was that frontend development is rarely an isolated activity. Understanding requirements, discussing API contracts, clarifying edge cases, and coordinating with backend developers are all part of delivering a feature successfully.",
      },
      {
        type: "paragraph",
        text: "A technically correct implementation is not enough if it does not solve the actual business requirement.",
      },
      {
        type: "heading",
        text: "Final Thoughts",
      },
      {
        type: "paragraph",
        text: "My experience building enterprise ERP interfaces has changed how I approach frontend development. I now think beyond individual components and focus more on data flow, business requirements, maintainability, performance, and the overall user experience.",
      },
      {
        type: "paragraph",
        text: "I am continuing to strengthen my frontend engineering skills while learning Java and Spring Boot to understand backend development more deeply. My goal is to become a better engineer by understanding how complete applications work, from the user interface to the underlying APIs and databases.",
      },
      {
        type: "quote",
        text: "Good frontend engineering is not just about what users see. It is about everything that makes the experience work reliably behind the scenes.",
        attribution: "Tejas Karambe",
      },
    ],
  },
];

export function getPublishedPosts() {
  return blogPosts
    .filter((post) => post.published !== false)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export function estimateReadTime(post) {
  if (post.readTime) return post.readTime;

  const words = (post.blocks || [])
    .map((block) => {
      if (
        block.type === "paragraph" ||
        block.type === "heading" ||
        block.type === "subheading" ||
        block.type === "quote" ||
        block.type === "callout"
      ) {
        return block.text || "";
      }
      if (block.type === "list") {
        return (block.items || []).join(" ");
      }
      if (block.type === "code") {
        return block.code || "";
      }
      return "";
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function formatPostDate(dateString) {
  if (!dateString) return "";
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

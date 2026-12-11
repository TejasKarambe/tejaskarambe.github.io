import { useEffect } from "react";
import { profile } from "../data/profileData";

export function usePageMeta({ title, description, path = "/" }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${profile.name}`
      : `${profile.name} — Software Engineer (Frontend)`;

    document.title = fullTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && description) {
      metaDescription.setAttribute("content", description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", fullTitle);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription && description) {
      ogDescription.setAttribute("content", description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const normalizedPath = path.startsWith("/") ? path : `/${path}`;
      canonical.setAttribute("href", `${profile.website}${normalizedPath}`);
    }
  }, [title, description, path]);
}

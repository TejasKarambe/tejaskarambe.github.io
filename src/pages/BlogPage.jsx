import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { getPublishedPosts } from "../data/blogData";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "../components/motion/MotionPrimitives";
import { BlogCard } from "../components/blog/BlogCard";

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  usePageMeta({
    title: "Blog",
    description:
      "Personal articles and frontend engineering notes by Tejas Karambe on React.js, TypeScript, enterprise UI architecture, and learning Java & Spring Boot.",
    path: "/blog",
  });

  const publishedPosts = useMemo(() => getPublishedPosts(), []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(publishedPosts.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [publishedPosts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return publishedPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        (post.summary || "").toLowerCase().includes(query) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [publishedPosts, selectedCategory, searchQuery]);

  return (
    <PageTransition>
      <div className="container-editorial py-12 sm:py-16 space-y-10">
        {/* Header */}
        <header className="border-b border-line pb-10 space-y-6">
          <div className="space-y-3 max-w-2xl">
            <div className="eyebrow">Writing</div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
              Blog &amp; Engineering Notes
            </h1>
            <p className="text-base text-secondary leading-relaxed">
              Personal articles on React.js, TypeScript, frontend architecture in enterprise ERP systems, and notes from learning Java and Spring Boot.
            </p>
          </div>

          {publishedPosts.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              {categories.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Filter articles by category"
                  className="flex flex-wrap items-center gap-2"
                >
                  {categories.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                          active
                            ? "bg-ink text-canvas"
                            : "border border-line bg-surface text-secondary hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles or tags..."
                  aria-label="Search blog articles"
                  className="w-full rounded-lg border border-line bg-surface pl-9 pr-3.5 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>
          )}
        </header>

        {/* Posts or Empty State */}
        {publishedPosts.length === 0 ? (
          <Reveal>
            <div className="editorial-card p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-subtle text-muted">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                Articles Coming Soon
              </h2>
              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                This space is reserved for personal write-ups on frontend engineering, React &amp; TypeScript patterns, and lessons learned while building projects.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Link to="/projects" className="btn-primary">
                  View Case Studies <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/experience" className="btn-secondary">
                  View Experience
                </Link>
              </div>
            </div>
          </Reveal>
        ) : filteredPosts.length === 0 ? (
          <div className="editorial-card p-10 text-center space-y-3">
            <p className="text-sm text-secondary">
              No articles match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="btn-secondary text-xs py-2 px-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <StaggerGroup
            key={`${selectedCategory}-${searchQuery}`}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredPosts.map((post) => (
              <StaggerItem key={post.id || post.slug} className="flex">
                <BlogCard post={post} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </PageTransition>
  );
}

import React, { useState, useMemo } from "react";
import { projectCategories, projectsList } from "../data/projectsData";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  PageTransition,
  StaggerGroup,
  StaggerItem,
} from "../components/motion/MotionPrimitives";
import { ProjectCard } from "../components/projects/ProjectCard";

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  usePageMeta({
    title: "Projects",
    description:
      "Selected frontend and personal learning projects by Tejas Karambe — TanStack Playground (In Development), ApexFinance, CareerPulse, and Typing Master with case studies, GitHub links, and live demos.",
    path: "/projects",
  });

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsList;
    return projectsList.filter(
      (p) => p.filterGroup === selectedCategory || p.status === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <PageTransition>
      <div className="container-editorial py-12 sm:py-16 space-y-10">
        {/* Header */}
        <header className="border-b border-line pb-10 space-y-6">
          <div className="space-y-3 max-w-2xl">
            <div className="eyebrow">Selected Work</div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
              Projects
            </h1>
            <p className="text-base text-secondary leading-relaxed">
              A focused selection of frontend applications and personal learning projects, with detailed case studies, live deployments, and source repositories.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {projectCategories.map((category) => {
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
        </header>

        {/* Project Grid */}
        <StaggerGroup
          key={selectedCategory}
          className="grid gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project) => (
            <StaggerItem key={project.id} className="flex">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </PageTransition>
  );
}

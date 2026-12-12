import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { projectsList } from "../data/projectsData";
import { projectsMedia } from "../data/mediaData";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageTransition, Reveal } from "../components/motion/MotionPrimitives";
import { MediaGallery } from "../components/media/MediaGallery";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projectsList.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsList[projectIndex] : null;

  usePageMeta({
    title: project ? project.shortTitle : "Project Not Found",
    description: project ? project.summary : "Requested project case study could not be found.",
    path: project ? `/projects/${project.slug}` : "/projects",
  });

  if (!project) {
    return (
      <PageTransition>
        <div className="container-editorial py-20 text-center space-y-5">
          <div className="eyebrow">Case Study Not Found</div>
          <h1 className="font-display text-3xl font-bold text-ink">
            Project not found
          </h1>
          <p className="text-sm text-secondary max-w-md mx-auto">
            The requested project does not exist or may have moved. Browse the full project gallery instead.
          </p>
          <div>
            <Link to="/projects" className="btn-primary">
              <ArrowLeft className="h-4 w-4" /> Back to Projects
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const mediaConfig = projectsMedia[project.slug] || {};
  const galleryItems = mediaConfig.gallery || [];
  const prevProject =
    projectIndex > 0 ? projectsList[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projectsList.length - 1 ? projectsList[projectIndex + 1] : null;

  return (
    <PageTransition>
      <article className="container-editorial py-12 sm:py-16 space-y-14">
        {/* Breadcrumb */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
        </div>

        {/* Hero Header */}
        <header className="border-b border-line pb-10 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="eyebrow">{project.category}</div>
              {project.status && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-700 dark:text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                  {project.status}
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Primary Links */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
            )}

            {project.githubFrontendUrl ? (
              <>
                <a
                  href={project.githubFrontendUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Github className="h-4 w-4" /> Frontend Repo
                </a>
                {project.githubBackendUrl && (
                  <a
                    href={project.githubBackendUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    <Github className="h-4 w-4" /> Backend Repo
                  </a>
                )}
              </>
            ) : (
              project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <Github className="h-4 w-4" /> GitHub Repository
                </a>
              )
            )}
          </div>
        </header>

        {/* Media Presentation (Major Section) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="eyebrow">Media Gallery</div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                Screenshots & Walkthroughs
              </h2>
            </div>
            {galleryItems.length > 0 && (
              <span className="font-mono text-xs text-muted">
                {galleryItems.length} media item{galleryItems.length > 1 ? "s" : ""}
              </span>
            )}
          </div>

          <MediaGallery
            items={galleryItems}
            emptyTitle={`${project.shortTitle} media gallery ready`}
            emptyDescription="Add project screenshots or video demos and register them under projectsMedia in src/data/mediaData.js."
            folderHint={`public/media/projects/${project.slug}/`}
          />
        </section>

        {/* Overview, Problem & Solution */}
        <section className="grid gap-8 lg:grid-cols-12 border-t border-line pt-12">
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <div className="space-y-2.5">
                <div className="eyebrow">Overview</div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                  Project Context
                </h2>
                <p className="text-base text-secondary leading-relaxed">
                  {project.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="grid gap-6 sm:grid-cols-2 pt-2">
                <div className="editorial-card p-5 sm:p-6 space-y-2">
                  <div className="eyebrow">Problem Statement</div>
                  <p className="text-sm text-secondary leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="editorial-card p-5 sm:p-6 space-y-2">
                  <div className="eyebrow">Solution</div>
                  <p className="text-sm text-secondary leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Main Features */}
            <Reveal delay={0.08}>
              <div className="space-y-4 pt-2">
                <div className="eyebrow">Main Features</div>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Implemented Capabilities
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="editorial-card p-4 flex items-start gap-2.5 text-sm text-secondary leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Sidebar: Tech Stack & Architecture */}
          <aside className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="editorial-card p-6 space-y-4">
                <div className="eyebrow">Technology Stack</div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-subtle/70 px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-line space-y-2">
                  <div className="eyebrow">Focus Areas</div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.concepts.map((concept) => (
                      <span
                        key={concept}
                        className="rounded-md border border-line px-2 py-0.5 text-xs text-secondary"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {project.architecture && (
              <Reveal delay={0.06}>
                <div className="editorial-card p-6 space-y-4">
                  <div className="flex items-center gap-2 eyebrow">
                    <Layers className="h-3.5 w-3.5" /> Architecture Overview
                  </div>
                  <p className="text-sm text-secondary leading-relaxed">
                    {project.architecture.summary}
                  </p>
                  <div className="divide-y divide-line border-t border-line">
                    {project.architecture.layers.map((layer) => (
                      <div key={layer.label} className="py-3 space-y-1">
                        <div className="text-xs font-semibold text-ink">
                          {layer.label}
                        </div>
                        <div className="text-xs text-secondary leading-relaxed">
                          {layer.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                  {project.architecture.note && (
                    <p className="rounded-lg border border-line bg-subtle/60 p-3 text-xs text-muted leading-relaxed">
                      {project.architecture.note}
                    </p>
                  )}
                </div>
              </Reveal>
            )}
          </aside>
        </section>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="More projects"
          className="border-t border-line pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="editorial-card-interactive px-5 py-4 flex items-center gap-3"
            >
              <ArrowLeft className="h-4 w-4 text-muted shrink-0" />
              <div>
                <div className="eyebrow">Previous</div>
                <div className="font-display text-sm font-semibold text-ink">
                  {prevProject.shortTitle}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="editorial-card-interactive px-5 py-4 flex items-center justify-between sm:justify-end gap-3 text-right"
            >
              <div>
                <div className="eyebrow">Next</div>
                <div className="font-display text-sm font-semibold text-ink">
                  {nextProject.shortTitle}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted shrink-0" />
            </Link>
          )}
        </nav>
      </article>
    </PageTransition>
  );
}

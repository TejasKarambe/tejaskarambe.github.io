import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projectsMedia } from "../../data/mediaData";

export function ProjectCard({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const mediaConfig = projectsMedia[project.slug] || {};
  const coverSrc = mediaConfig.cover || mediaConfig.gallery?.find((g) => g.type === "image")?.src;
  const showCoverImage = Boolean(coverSrc) && !imgFailed;

  return (
    <article className="editorial-card-interactive flex flex-col overflow-hidden group">
      {/* Thumbnail Area */}
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle"
      >
        {showCoverImage ? (
          <img
            src={coverSrc}
            alt={`${project.shortTitle} preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5 bg-gradient-to-br from-subtle via-surface to-subtle">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted">
              <span>{project.filterGroup.toUpperCase()}</span>
              <span>CASE STUDY</span>
            </div>
            <div>
              <div className="font-display text-2xl font-bold tracking-tight text-ink group-hover:text-accent transition-colors">
                {project.shortTitle}
              </div>
              <div className="mt-1 text-xs text-muted line-clamp-1">
                {project.concepts.slice(0, 3).join(" · ")}
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-secondary pt-2 border-t border-line">
              <span>{project.techStack.slice(0, 3).join(" / ")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="eyebrow">{project.category}</div>
            {project.status && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                {project.status}
              </span>
            )}
          </div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-accent transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-secondary leading-relaxed line-clamp-3">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-line space-y-4">
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-secondary"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 5 && (
              <span className="rounded-md border border-line bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-muted">
                +{project.techStack.length - 5}
              </span>
            )}
          </div>

          {/* Card Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-ink hover:text-accent transition-colors font-semibold"
            >
              View Details <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <div className="flex items-center gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-secondary hover:text-ink transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
              )}
              {project.githubFrontendUrl ? (
                <a
                  href={project.githubFrontendUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-secondary hover:text-ink transition-colors"
                  title="GitHub Repository (Frontend)"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              ) : (
                project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-secondary hover:text-ink transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

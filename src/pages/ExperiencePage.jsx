import React from "react";
import { Link } from "react-router-dom";
import { Building2, MapPin, ArrowRight } from "lucide-react";
import { experienceData } from "../data/profileData";
import { experienceMedia } from "../data/mediaData";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageTransition, Reveal } from "../components/motion/MotionPrimitives";
import { MediaGallery } from "../components/media/MediaGallery";
import { ResumeButton } from "../components/common/ResumeButton";

export function ExperiencePage() {
  usePageMeta({
    title: "Experience",
    description:
      "Chronological frontend software engineering experience at Software Development Cell (SDC), Dr. D. Y. Patil Unitech Society, including enterprise ERP modules and work media.",
    path: "/experience",
  });

  return (
    <PageTransition>
      <div className="container-editorial py-12 sm:py-16 space-y-12">
        {/* Header */}
        <header className="border-b border-line pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="eyebrow">Experience</div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
              Work Experience
            </h1>
            <p className="text-base text-secondary leading-relaxed">
              Frontend engineering on production university ERP applications in Pune, India — building role-based workflows, reusable Material UI components, and TanStack Query data layers.
            </p>
          </div>
          <div className="shrink-0">
            <ResumeButton variant="secondary" label="Download Resume" />
          </div>
        </header>

        {/* Chronological Timeline */}
        <div className="relative space-y-12">
          {experienceData.map((exp, idx) => {
            const mediaItems = experienceMedia[exp.id] || [];

            return (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article className="editorial-card p-6 sm:p-8 lg:p-10 space-y-8">
                  {/* Top Metadata & Role */}
                  <div className="grid gap-6 lg:grid-cols-12 border-b border-line pb-7">
                    <div className="lg:col-span-4 space-y-2">
                      <div className="font-mono text-xs font-medium text-accent">
                        {exp.period}
                      </div>
                      <span className="inline-block rounded-md border border-line bg-subtle px-2.5 py-0.5 text-xs font-medium text-secondary">
                        {exp.type}
                      </span>
                      <div className="pt-2 flex items-center gap-1.5 text-xs text-muted">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <div>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-ink">
                          {exp.role}
                        </h2>
                        <div className="mt-1 flex items-center gap-2 text-sm text-secondary">
                          <Building2 className="h-4 w-4 text-muted shrink-0" />
                          <span>{exp.org}</span>
                        </div>
                      </div>
                      <p className="text-sm sm:text-base text-secondary leading-relaxed">
                        {exp.summary}
                      </p>
                    </div>
                  </div>

                  {/* Responsibilities & Stack */}
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8 space-y-3">
                      <div className="eyebrow">Key Responsibilities</div>
                      <ul className="space-y-3">
                        {exp.achievements.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-secondary leading-relaxed"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-4 space-y-3">
                      <div className="eyebrow">Technologies & Workflow</div>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line bg-subtle/70 px-2.5 py-1 font-mono text-xs text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Experience Media Gallery */}
                  <div className="space-y-4 pt-6 border-t border-line">
                    <div className="flex items-center justify-between gap-4">
                      <div className="eyebrow">
                        Work Screenshots, Photos & Activity Media
                      </div>
                      {mediaItems.length > 0 && (
                        <span className="font-mono text-xs text-muted">
                          {mediaItems.length} item{mediaItems.length > 1 ? "s" : ""}
                        </span>
                      )}
                    </div>

                    <MediaGallery
                      items={mediaItems}
                      emptyTitle="No media added for this role yet"
                      emptyDescription="Add work screenshots, event photos, or short demo videos and register them under experienceMedia in src/data/mediaData.js."
                      folderHint="public/media/experience/"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <Reveal>
          <div className="editorial-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                Explore Personal Projects & Case Studies
              </h3>
              <p className="text-sm text-secondary mt-0.5">
                See how I apply React, state management, and UI architecture outside of work.
              </p>
            </div>
            <Link to="/projects" className="btn-primary shrink-0">
              View Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </PageTransition>
  );
}

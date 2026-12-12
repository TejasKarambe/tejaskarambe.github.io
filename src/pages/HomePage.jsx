import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Briefcase,
  Code2,
  BookOpen,
} from "lucide-react";
import {
  profile,
  experienceData,
  skillsData,
} from "../data/profileData";
import { projectsList } from "../data/projectsData";
import { getPublishedPosts } from "../data/blogData";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "../components/motion/MotionPrimitives";
import { ProfilePortrait } from "../components/media/ProfilePortrait";
import { ResumeButton } from "../components/common/ResumeButton";
import { ProjectCard } from "../components/projects/ProjectCard";
import { BlogCard } from "../components/blog/BlogCard";

export function HomePage() {
  usePageMeta({
    title: `${profile.name} — ${profile.shortTitle}`,
    description: profile.heroSummary,
    path: "/",
  });

  const hireHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    profile.hireSubject
  )}`;
  const latestPosts = getPublishedPosts().slice(0, 3);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="border-b border-line">
        <div className="container-editorial py-14 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-secondary">
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  {profile.status}
                </span>
                <span className="text-line-strong">·</span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <MapPin className="h-3.5 w-3.5" /> {profile.location}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-ink leading-[1.08]">
                  {profile.name}
                </h1>
                <p className="font-display text-lg sm:text-xl font-medium text-accent">
                  {profile.title}
                </p>
              </div>

              <p className="max-w-2xl text-base sm:text-lg text-secondary leading-relaxed">
                {profile.heroSummary}
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href={hireHref} className="btn-primary">
                  <Mail className="h-4 w-4" /> Hire Me
                </a>

                <Link to="/projects" className="btn-secondary">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>

                <ResumeButton variant="secondary" label="Download Resume" />
              </div>
            </div>

            {/* Hero Portrait Placeholder */}
            <div className="lg:col-span-5 xl:col-span-4 max-w-sm lg:max-w-none mx-auto w-full">
              <ProfilePortrait />
            </div>
          </div>

          {/* Factual Stats Bar */}
          <div className="mt-14 pt-10 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-ink">
                  {stat.label}
                </div>
                <div className="text-xs text-muted leading-snug">
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="py-16 sm:py-20 border-b border-line">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="eyebrow">Selected Work</div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Projects & Case Studies
                </h2>
                <p className="text-sm sm:text-base text-secondary max-w-2xl">
                  Personal frontend and full-stack learning projects with live demos, source code, and implementation breakdowns.
                </p>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors shrink-0"
              >
                All Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectsList.map((project) => (
              <StaggerItem key={project.id} className="flex">
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Brief Professional Experience Section */}
      <section className="py-16 sm:py-20 border-b border-line">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="eyebrow flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5" /> Experience
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Professional Experience
                </h2>
                <p className="text-sm sm:text-base text-secondary max-w-2xl">
                  Building production enterprise ERP frontend interfaces in Agile engineering teams.
                </p>
              </div>
              <Link
                to="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors shrink-0"
              >
                Full Timeline & Media <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {experienceData.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article className="editorial-card p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-muted">
                        {exp.period}
                      </span>
                      <span className="rounded-md border border-line bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-secondary mt-0.5">
                      {exp.org} · {exp.location}
                    </p>
                    <p className="mt-3 text-sm text-secondary leading-relaxed">
                      {exp.summary}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {exp.achievements.slice(0, 3).map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-secondary leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-1.5">
                    {exp.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Overview */}
      <section className="py-16 sm:py-20 border-b border-line">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="eyebrow flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5" /> Capabilities
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Technical Skills Overview
                </h2>
                <p className="text-sm sm:text-base text-secondary max-w-2xl">
                  Core frontend specialization in React.js and TypeScript, alongside ongoing Java & Spring Boot learning.
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors shrink-0"
              >
                About & Credentials <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {skillsData.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 0.06}>
                <div className="editorial-card p-6 h-full">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-base font-semibold text-ink">
                      {group.category}
                    </h3>
                    {group.isLearning && (
                      <span className="rounded-md border border-line-strong bg-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
                        Learning
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted mb-4">
                    {group.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-md border border-line bg-subtle/60 px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Writing / Blog Section */}
      <section className="py-16 sm:py-20 border-b border-line">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="eyebrow flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> Writing
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Blog &amp; Engineering Notes
                </h2>
                <p className="text-sm sm:text-base text-secondary max-w-2xl">
                  Personal notes on React, TypeScript, enterprise UI patterns, and ongoing backend learning.
                </p>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors shrink-0"
              >
                Visit Blog <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {latestPosts.length > 0 ? (
            <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latestPosts.map((post) => (
                <StaggerItem key={post.id || post.slug} className="flex">
                  <BlogCard post={post} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          ) : (
            <Reveal>
              <div className="editorial-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-ink">
                    Articles Coming Soon
                  </h3>
                  <p className="text-sm text-secondary">
                    Personal write-ups on frontend architecture and project learnings will appear here as they are published.
                  </p>
                </div>
                <Link to="/blog" className="btn-secondary shrink-0">
                  Go to Blog <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="pt-16 sm:pt-20">
        <div className="container-editorial">
          <Reveal>
            <div className="editorial-card p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-2.5">
                <div className="eyebrow">Get in Touch</div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                  Looking for a Frontend React Engineer?
                </h2>
                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  I am open to Frontend Developer and React.js roles at established technology companies and product teams. Let&apos;s connect to discuss how I can contribute.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link to="/contact" className="btn-primary">
                  Contact Me <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a href={hireHref} className="btn-secondary">
                  <Mail className="h-4 w-4" /> Email Directly
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  ExternalLink,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import {
  profile,
  aboutContent,
  skillsData,
  educationData,
  codingProfiles,
  aiTransparencyDisclosure,
} from "../data/profileData";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageTransition, Reveal } from "../components/motion/MotionPrimitives";
import { ProfilePortrait } from "../components/media/ProfilePortrait";

export function AboutPage() {
  usePageMeta({
    title: "About",
    description:
      "Background, frontend specialization in React.js & TypeScript, technical skills, education, and verified HackerRank certificates for Tejas Karambe.",
    path: "/about",
  });

  return (
    <PageTransition>
      <div className="container-editorial py-12 sm:py-16 space-y-16">
        {/* Page Header + Introduction */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-start border-b border-line pb-14">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <div className="eyebrow">About</div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
                Engineering reliable, role-based web interfaces.
              </h1>
            </div>

            <div className="space-y-4 text-base text-secondary leading-relaxed max-w-3xl">
              <p>{aboutContent.intro}</p>
              <p>{aboutContent.background}</p>
              <p>{aboutContent.frontendFocus}</p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/experience" className="btn-primary">
                View Experience <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/projects" className="btn-secondary">
                Explore Projects
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 max-w-xs lg:max-w-none w-full">
            <ProfilePortrait />
          </div>
        </section>

        {/* Technical Interests & Learning Path */}
        <section className="grid gap-8 lg:grid-cols-12 border-b border-line pb-14">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="editorial-card p-6 sm:p-7 h-full space-y-4">
                <div className="eyebrow">Technical Interests</div>
                <h2 className="font-display text-xl font-semibold text-ink">
                  Frontend Architecture & Engineering Focus
                </h2>
                <ul className="space-y-2.5 pt-1">
                  {aboutContent.interests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-start gap-2.5 text-sm text-secondary"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="editorial-card p-6 sm:p-7 h-full space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" /> Ongoing Learning
                  </span>
                  <span className="rounded-md border border-line-strong bg-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
                    Personal Study
                  </span>
                </div>
                <h2 className="font-display text-xl font-semibold text-ink">
                  {aboutContent.learningPath.title}
                </h2>
                <p className="text-sm text-secondary leading-relaxed">
                  {aboutContent.learningPath.description}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Technical Skills Grouped by Category (No Fake Percentage Bars) */}
        <section className="space-y-8 border-b border-line pb-14">
          <Reveal>
            <div className="space-y-2 max-w-2xl">
              <div className="eyebrow">Technical Stack</div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                Skills by Category
              </h2>
              <p className="text-sm sm:text-base text-secondary">
                Technologies used across production ERP development, personal frontend apps, and ongoing backend learning.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {skillsData.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 0.06}>
                <div className="editorial-card p-6 h-full space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {group.category}
                      </h3>
                      <p className="text-xs text-muted mt-1">
                        {group.description}
                      </p>
                    </div>
                    {group.isLearning && (
                      <span className="shrink-0 rounded-md border border-line-strong bg-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
                        Learning
                      </span>
                    )}
                  </div>

                  <div className="divide-y divide-line border-t border-line">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <span className="text-sm font-medium text-ink">
                          {skill.name}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {skill.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-line bg-subtle/60 px-2 py-0.5 font-mono text-[11px] text-muted"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Education & Verified Certificates */}
        <section className="grid gap-8 lg:grid-cols-12 border-b border-line pb-14">
          {/* Education */}
          <div className="lg:col-span-7 space-y-5">
            <Reveal>
              <div className="space-y-1.5">
                <div className="eyebrow flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5" /> Education
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                  Academic Background
                </h2>
              </div>
            </Reveal>

            <div className="space-y-4">
              {educationData.map((edu, idx) => (
                <Reveal key={edu.degree} delay={idx * 0.06}>
                  <div className="editorial-card p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-ink">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-muted">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-secondary">{edu.school}</p>
                    <p className="mt-2 font-mono text-xs font-medium text-accent">
                      {edu.score}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* HackerRank & Verified Certificates */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal>
              <div className="space-y-1.5">
                <div className="eyebrow flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5" /> Verification
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                  HackerRank Certificates
                </h2>
              </div>
            </Reveal>

            {codingProfiles.map((cp) => (
              <Reveal key={cp.platform} delay={0.08}>
                <div className="editorial-card p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink">
                        {cp.platform}
                      </h3>
                      <p className="font-mono text-xs text-muted">
                        @{cp.username}
                      </p>
                    </div>
                    <a
                      href={cp.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-line bg-subtle px-2.5 py-1 text-xs font-medium text-ink hover:border-line-strong transition-colors"
                    >
                      Profile <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <ul className="space-y-2 border-t border-line pt-4">
                    {cp.certifications.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-center gap-2 text-sm font-medium text-ink"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-muted leading-relaxed">
                    {cp.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* AI Transparency Disclosure */}
        <section>
          <Reveal>
            <div className="rounded-xl border border-line bg-subtle/50 p-5 sm:p-6">
              <div className="eyebrow mb-1.5">AI Transparency</div>
              <p className="text-sm text-secondary leading-relaxed">
                {aiTransparencyDisclosure}
              </p>
            </div>
          </Reveal>
        </section>
      </div>
    </PageTransition>
  );
}

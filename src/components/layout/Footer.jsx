import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { profile, aiTransparencyDisclosure } from "../../data/profileData";

const FOOTER_NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/60 mt-20">
      <div className="container-editorial py-12 sm:py-14">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="font-display text-base font-semibold text-ink">
              {profile.name}
            </div>
            <p className="text-sm text-secondary max-w-sm leading-relaxed">
              {profile.title}
            </p>
            <p className="text-xs text-muted">
              {profile.location} ·{" "}
              <a
                href={`mailto:${profile.email}`}
                className="underline decoration-line-strong underline-offset-4 hover:text-ink transition-colors"
              >
                {profile.email}
              </a>
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="eyebrow">Navigation</div>
            <ul className="space-y-1.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-secondary hover:text-ink transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External Profiles */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="eyebrow">Profiles</div>
            <ul className="space-y-1.5 text-sm">
              {[
                { label: "GitHub", href: profile.github },
                { label: "LinkedIn", href: profile.linkedin },
                { label: "HackerRank", href: profile.hackerRank },
              ].map((ext) => (
                <li key={ext.label}>
                  <a
                    href={ext.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-secondary hover:text-ink transition-colors"
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* AI Transparency & Copyright */}
        <div className="mt-10 pt-6 border-t border-line flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between text-xs text-muted">
          <p className="max-w-2xl leading-relaxed">
            {aiTransparencyDisclosure}
          </p>
          <p className="shrink-0 font-mono text-[11px]">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

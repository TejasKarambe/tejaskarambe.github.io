import React, { useState, useEffect } from "react";
import { Download, FileText, Mail, X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useResumeAvailability } from "../../hooks/useResumeAvailability";
import { profile } from "../../data/profileData";

export function ResumeButton({ variant = "secondary", size = "md", label = "Download Resume", className = "" }) {
  const { isAvailable, resumePath, fileName } = useResumeAvailability();
  const [modalOpen, setModalOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!modalOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const sizeClass =
    size === "sm" ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm";

  const baseClass =
    variant === "primary"
      ? `btn-primary ${sizeClass} ${className}`
      : `btn-secondary ${sizeClass} ${className}`;

  if (isAvailable) {
    return (
      <a
        href={resumePath}
        target="_blank"
        rel="noreferrer"
        download={fileName}
        className={baseClass}
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className={baseClass}
      >
        <FileText className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card w-full max-w-md p-6 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-subtle text-ink">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h3
                      id="resume-modal-title"
                      className="font-display text-base font-semibold text-ink"
                    >
                      Resume PDF
                    </h3>
                    <p className="text-xs text-muted">
                      Direct PDF file pending upload
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close resume dialog"
                  className="rounded-lg p-1.5 text-muted hover:bg-subtle hover:text-ink transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm text-secondary leading-relaxed mb-4">
                A standalone PDF copy has not been uploaded yet. Place your PDF at{" "}
                <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-ink">
                  public/media/profile/{fileName}
                </code>{" "}
                and set its path in{" "}
                <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-ink">
                  src/data/mediaData.js
                </code>
                . Visitors can request a copy via email or review the experience timeline online.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    "Resume Request — Tejas Karambe"
                  )}`}
                  className="btn-primary flex-1 justify-center"
                >
                  <Mail className="h-4 w-4" /> Request Resume
                </a>
                <Link
                  to="/experience"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary flex-1 justify-center"
                >
                  Experience <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

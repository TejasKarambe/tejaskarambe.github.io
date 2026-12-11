import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageTransition } from "../components/motion/MotionPrimitives";

export function NotFoundPage() {
  usePageMeta({
    title: "Page Not Found",
    description: "The requested page could not be found.",
    path: "/",
  });

  return (
    <PageTransition>
      <div className="container-editorial py-24 text-center space-y-5">
        <div className="eyebrow">404</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-secondary max-w-md mx-auto">
          The page you are looking for does not exist. Use the links below to return to the portfolio.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" /> Back Home
          </Link>
          <Link to="/projects" className="btn-secondary">
            View Projects
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import { estimateReadTime, formatPostDate } from "../../data/blogData";

export function BlogCard({ post }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showCover = Boolean(post.coverImage) && !imgFailed;

  return (
    <article className="editorial-card-interactive flex flex-col overflow-hidden group w-full">
      {showCover && (
        <Link
          to={`/blog/${post.slug}`}
          className="relative block aspect-[16/9] w-full overflow-hidden border-b border-line bg-subtle"
        >
          <img
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted mb-2.5">
            {post.category && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
                {post.category}
              </span>
            )}
            {post.publishedAt && (
              <>
                <span className="text-line-strong">·</span>
                <time dateTime={post.publishedAt}>
                  {formatPostDate(post.publishedAt)}
                </time>
              </>
            )}
            <span className="text-line-strong">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {estimateReadTime(post)}
            </span>
          </div>

          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
            <Link
              to={`/blog/${post.slug}`}
              className="hover:text-accent transition-colors"
            >
              {post.title}
            </Link>
          </h3>

          {post.summary && (
            <p className="mt-2 text-sm text-secondary leading-relaxed line-clamp-3">
              {post.summary}
            </p>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(post.tags || []).slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent transition-colors shrink-0"
          >
            Read article <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

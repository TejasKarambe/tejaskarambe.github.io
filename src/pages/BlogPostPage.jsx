import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Maximize2,
} from "lucide-react";
import {
  estimateReadTime,
  formatPostDate,
  getPublishedPosts,
} from "../data/blogData";
import { profile } from "../data/profileData";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageTransition } from "../components/motion/MotionPrimitives";
import { MediaLightbox } from "../components/media/MediaLightbox";

function CodeBlock({ block }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.code || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-subtle/60 px-4 py-2 text-xs text-muted">
        <span className="font-mono">
          {block.filename || block.language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-secondary hover:bg-subtle hover:text-ink transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-ink">
        <code>{block.code}</code>
      </pre>
    </div>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    setCoverFailed(false);
    setLightboxIndex(null);
  }, [slug]);

  const publishedPosts = useMemo(() => getPublishedPosts(), []);
  const postIndex = publishedPosts.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? publishedPosts[postIndex] : null;

  usePageMeta({
    title: post ? post.title : "Article Not Found",
    description: post ? post.summary : "Requested blog article could not be found.",
    path: post ? `/blog/${post.slug}` : "/blog",
  });

  const mediaItems = useMemo(() => {
    if (!post) return [];
    const items = [];
    if (post.coverImage) {
      items.push({
        id: "cover",
        src: post.coverImage,
        type: "image",
        alt: post.coverAlt || post.title,
        caption: post.coverCaption || post.title,
      });
    }
    (post.blocks || []).forEach((block, idx) => {
      if (block.type === "image" || block.type === "video") {
        items.push({
          id: `block-${idx}`,
          src: block.src,
          type: block.type,
          alt: block.alt || post.title,
          caption: block.caption,
          thumbnail: block.thumbnail,
        });
      }
    });
    return items;
  }, [post]);

  if (!post) {
    return (
      <PageTransition>
        <div className="container-editorial py-20 text-center space-y-5">
          <div className="eyebrow">Article Not Found</div>
          <h1 className="font-display text-3xl font-bold text-ink">
            Blog post not found
          </h1>
          <p className="text-sm text-secondary max-w-md mx-auto">
            The requested article does not exist or has not been published yet.
          </p>
          <div>
            <Link to="/blog" className="btn-primary">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const prevPost = postIndex > 0 ? publishedPosts[postIndex - 1] : null;
  const nextPost =
    postIndex < publishedPosts.length - 1 ? publishedPosts[postIndex + 1] : null;

  const findMediaIndex = (src) =>
    mediaItems.findIndex((item) => item.src === src);

  return (
    <PageTransition>
      <article className="container-editorial py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-10">
          {/* Breadcrumb */}
          <div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
          </div>

          {/* Article Header */}
          <header className="space-y-4 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              {post.category && (
                <span className="font-mono uppercase tracking-wider text-accent font-medium">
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
                <Clock className="h-3.5 w-3.5" /> {estimateReadTime(post)}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.12]">
              {post.title}
            </h1>

            {post.summary && (
              <p className="text-base sm:text-lg text-secondary leading-relaxed">
                {post.summary}
              </p>
            )}

            <div className="pt-2 text-xs text-muted">
              Written by <span className="font-medium text-ink">{profile.name}</span>
            </div>
          </header>

          {/* Optional Cover Image */}
          {post.coverImage && !coverFailed && (
            <figure className="editorial-card overflow-hidden group">
              <button
                type="button"
                onClick={() => setLightboxIndex(findMediaIndex(post.coverImage))}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-subtle"
                aria-label={`Inspect ${post.coverAlt || post.title} full screen`}
              >
                <img
                  src={post.coverImage}
                  alt={post.coverAlt || post.title}
                  onError={() => setCoverFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3 w-3" /> Expand
                </span>
              </button>
              {post.coverCaption && (
                <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">
                  {post.coverCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Article Body */}
          <div className="space-y-5 text-base text-secondary leading-[1.75]">
            {(post.blocks || []).map((block, index) => {
              if (block.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="pt-4 font-display text-2xl font-bold tracking-tight text-ink"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "subheading") {
                return (
                  <h3
                    key={index}
                    className="pt-2 font-display text-lg font-semibold text-ink"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "list") {
                const ListTag = block.ordered ? "ol" : "ul";
                return (
                  <ListTag
                    key={index}
                    className={`space-y-2 pl-5 ${
                      block.ordered ? "list-decimal" : "list-disc"
                    }`}
                  >
                    {(block.items || []).map((item, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ListTag>
                );
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="my-6 border-l-2 border-accent pl-5 italic text-ink/90"
                  >
                    <p>{block.text}</p>
                    {block.attribution && (
                      <footer className="mt-1.5 text-xs not-italic text-muted">
                        — {block.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              }

              if (block.type === "callout") {
                return (
                  <aside
                    key={index}
                    className="my-6 rounded-xl border border-line bg-subtle/60 p-5 space-y-1.5"
                  >
                    {block.title && (
                      <div className="font-display text-sm font-semibold text-ink">
                        {block.title}
                      </div>
                    )}
                    <p className="text-sm text-secondary leading-relaxed">
                      {block.text}
                    </p>
                  </aside>
                );
              }

              if (block.type === "code") {
                return <CodeBlock key={index} block={block} />;
              }

              if (block.type === "image") {
                const mediaIdx = findMediaIndex(block.src);
                return (
                  <figure key={index} className="my-6 editorial-card overflow-hidden group">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(mediaIdx)}
                      className="relative block w-full bg-subtle overflow-hidden"
                    >
                      <img
                        src={block.src}
                        alt={block.alt || post.title}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" /> Expand
                      </span>
                    </button>
                    {block.caption && (
                      <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              if (block.type === "video") {
                return (
                  <figure key={index} className="my-6 editorial-card overflow-hidden">
                    <video
                      src={block.src}
                      poster={block.thumbnail}
                      controls
                      preload="metadata"
                      playsInline
                      className="w-full bg-black"
                    />
                    {block.caption && (
                      <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              return (
                <p key={index} className="leading-[1.75]">
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="pt-6 border-t border-line flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-1">Tags:</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-line bg-subtle/70 px-2.5 py-1 font-mono text-xs text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Previous / Next Post Navigation */}
          {(prevPost || nextPost) && (
            <nav
              aria-label="More articles"
              className="border-t border-line pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
            >
              {prevPost ? (
                <Link
                  to={`/blog/${prevPost.slug}`}
                  className="editorial-card-interactive px-5 py-4 flex items-center gap-3 sm:max-w-[48%]"
                >
                  <ArrowLeft className="h-4 w-4 text-muted shrink-0" />
                  <div className="min-w-0">
                    <div className="eyebrow">Newer</div>
                    <div className="font-display text-sm font-semibold text-ink truncate">
                      {prevPost.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="editorial-card-interactive px-5 py-4 flex items-center justify-between sm:justify-end gap-3 text-right sm:max-w-[48%]"
                >
                  <div className="min-w-0">
                    <div className="eyebrow">Older</div>
                    <div className="font-display text-sm font-semibold text-ink truncate">
                      {nextPost.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted shrink-0" />
                </Link>
              )}
            </nav>
          )}
        </div>
      </article>

      <MediaLightbox
        items={mediaItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </PageTransition>
  );
}

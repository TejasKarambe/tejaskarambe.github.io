import React, { useState } from "react";
import { Maximize2, Film, Image as ImageIcon } from "lucide-react";
import { MediaLightbox } from "./MediaLightbox";

export function MediaGallery({
  items = [],
  emptyTitle = "Media gallery ready",
  emptyDescription = "Screenshots, photos, and videos added to the media directory will render here automatically.",
  folderHint,
  columns = 2,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!items || items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-line-strong bg-subtle/40 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted">
            <ImageIcon className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-display text-sm font-semibold text-ink">
              {emptyTitle}
            </h4>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              {emptyDescription}
            </p>
            {folderHint && (
              <p className="font-mono text-[11px] text-secondary pt-1">
                Asset folder: <code className="rounded bg-subtle px-1.5 py-0.5">{folderHint}</code>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  const gridClass =
    columns === 1
      ? "grid grid-cols-1 gap-5"
      : items.length === 1
        ? "grid grid-cols-1 gap-5"
        : "grid grid-cols-1 md:grid-cols-2 gap-5";

  return (
    <>
      <div className={gridClass}>
        {items.map((item, index) => (
          <figure
            key={item.id || item.src || index}
            className="editorial-card overflow-hidden group"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-subtle border-b border-line">
              {item.type === "video" ? (
                <video
                  src={item.src}
                  poster={item.thumbnail}
                  controls
                  preload="metadata"
                  playsInline
                  className="h-full w-full object-cover bg-black"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label={`Inspect ${item.alt || "media"} full screen`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" /> Expand
                  </span>
                </button>
              )}

              {item.type === "video" && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${item.alt || "video"} in full-screen viewer`}
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-black/85 transition-colors"
                >
                  <Film className="h-3 w-3" /> Full screen
                </button>
              )}
            </div>

            {item.caption && (
              <figcaption className="px-4 py-3 text-xs sm:text-sm text-secondary leading-relaxed">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <MediaLightbox
        items={items}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}

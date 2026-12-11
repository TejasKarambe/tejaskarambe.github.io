import React, { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";

export function MediaLightbox({ items, activeIndex, onClose, onSelectIndex }) {
  const prefersReduced = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && items.length > 1) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "ArrowRight" && items.length > 1) {
        onSelectIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt || "Media viewer"}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-sm text-white"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-mono text-white/70">
              {activeIndex + 1} / {items.length}
              {activeItem.caption ? ` — ${activeItem.caption}` : ""}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close media viewer"
              className="rounded-lg border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main Stage */}
          <div
            className="relative flex-1 flex items-center justify-center p-4 sm:p-8 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onSelectIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous media"
                className="absolute left-3 sm:left-6 z-10 rounded-full border border-white/15 bg-black/60 p-2.5 text-white hover:bg-black/80 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="max-h-full max-w-5xl w-full flex flex-col items-center justify-center">
              {activeItem.type === "video" ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70vh] w-auto max-w-full rounded-lg border border-white/10 bg-black"
                />
              ) : (
                <img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[70vh] w-auto max-w-full rounded-lg border border-white/10 object-contain"
                />
              )}
              {activeItem.caption && (
                <p className="mt-3 text-center text-sm text-white/80 max-w-2xl">
                  {activeItem.caption}
                </p>
              )}
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                aria-label="Next media"
                className="absolute right-3 sm:right-6 z-10 rounded-full border border-white/15 bg-black/60 p-2.5 text-white hover:bg-black/80 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          {items.length > 1 && (
            <div
              className="border-t border-white/10 px-4 py-3 flex items-center justify-center gap-2 overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id || item.src || idx}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`View ${item.alt || `media ${idx + 1}`}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md border transition-all ${
                      isSelected
                        ? "border-white ring-2 ring-white/40 opacity-100"
                        : "border-white/15 opacity-55 hover:opacity-90"
                    }`}
                  >
                    {item.type === "video" ? (
                      item.thumbnail ? (
                        <>
                          <img
                            src={item.thumbnail}
                            alt={item.alt}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <Play className="h-3.5 w-3.5 fill-white text-white" />
                          </span>
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-white/10">
                          <Play className="h-4 w-4 text-white" />
                        </div>
                      )
                    ) : (
                      <img
                        src={item.thumbnail || item.src}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

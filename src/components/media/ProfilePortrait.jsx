import React, { useState } from "react";
import { User } from "lucide-react";
import { profile } from "../../data/profileData";
import { profileMedia } from "../../data/mediaData";

export function ProfilePortrait({ className = "" }) {
  const [hasError, setHasError] = useState(false);
  const { src, alt, caption } = profileMedia.portrait;
  const showRealImage = Boolean(src) && !hasError;

  return (
    <figure className={`editorial-card overflow-hidden ${className}`}>
      <div className="relative aspect-[4/5] w-full bg-subtle overflow-hidden">
        {showRealImage ? (
          <img
            src={src}
            alt={alt}
            loading="eager"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center bg-gradient-to-b from-subtle to-surface">
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-muted">
              <span>PORTRAIT</span>
              <span>{profile.location.toUpperCase()}</span>
            </div>

            <div className="flex flex-col items-center gap-3 my-auto">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-sm">
                <User className="h-8 w-8 text-muted" strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <div className="font-display text-lg font-semibold text-ink">
                  {profile.name}
                </div>
                <div className="text-xs text-muted">
                  Photograph placeholder
                </div>
              </div>
            </div>

            <div className="w-full border-t border-line pt-3 font-mono text-[10px] text-muted">
              Add photo at public/media/profile/
            </div>
          </div>
        )}
      </div>

      <figcaption className="border-t border-line px-4 py-2.5 flex items-center justify-between text-xs text-muted">
        <span>{caption}</span>
        <span className="font-mono text-[11px]">{profile.shortName}</span>
      </figcaption>
    </figure>
  );
}

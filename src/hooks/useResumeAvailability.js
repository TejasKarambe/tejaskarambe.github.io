import { profileMedia } from "../data/mediaData";

/**
 * Reports whether a real resume PDF path is configured in src/data/mediaData.js.
 * Avoids firing speculative HEAD requests that produce 404 console logs before the PDF is uploaded.
 */
export function useResumeAvailability() {
  const { path, fileName } = profileMedia.resume;
  return {
    isAvailable: Boolean(path),
    isChecking: false,
    resumePath: path,
    fileName,
  };
}

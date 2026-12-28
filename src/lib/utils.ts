import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Prefix a file in /public with the GitHub Pages base path,
// e.g. asset("/images/logo.png") -> "/little-kingdom/images/logo.png".
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

// For a photo saved as name-1600.webp with a name-800.webp beside it, give the
// browser both sizes so phones load the small one and stay sharp.
export function srcSet(path: string) {
  if (!path.endsWith("-1600.webp")) return undefined;
  const small = path.replace(/-1600\.webp$/, "-800.webp");
  return `${asset(small)} 800w, ${asset(path)} 1600w`;
}

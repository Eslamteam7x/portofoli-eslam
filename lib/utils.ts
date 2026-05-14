import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS class names safely, resolving conflicts.
 * Wraps clsx + tailwind-merge for a single ergonomic utility.
 *
 * @example
 *   cn("px-4 py-2", condition && "bg-white", "px-6")
 *   // => "py-2 bg-white px-6"  (px-4 replaced by px-6)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

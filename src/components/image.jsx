import { cx } from "./ui";

/**
 * Smaller copies of the large images (same picture, resized; made from the originals in public/img). When a
 * caller passes `sizes` (how wide the image is shown), the browser picks the smallest copy that is still sharp.
 * Add an entry here (and the resized files) when a new large image is added.
 */
const variants = {
  "/img/strategy.webp": [["/img/strategy-480.webp", 480], ["/img/strategy-800.webp", 800], ["/img/strategy.webp", 1290]],
  "/img/performance.webp": [["/img/performance-480.webp", 480], ["/img/performance-800.webp", 800], ["/img/performance.webp", 1290]],
  "/img/people.webp": [["/img/people-480.webp", 480], ["/img/people-800.webp", 800], ["/img/people.webp", 1000]],
  "/img/digital.webp": [["/img/digital-480.webp", 480], ["/img/digital-800.webp", 800], ["/img/digital.webp", 1290]],
  "/img/finance.webp": [["/img/finance-480.webp", 480], ["/img/finance-800.webp", 800], ["/img/finance.webp", 1229]],
  "/img/managed.webp": [["/img/managed-480.webp", 480], ["/img/managed-800.webp", 800], ["/img/managed.webp", 1024]],
  "/img/logo.webp": [["/img/logo-320.webp", 320], ["/img/logo.webp", 640]],
  "/img/logo-inverse.webp": [["/img/logo-inverse-320.webp", 320], ["/img/logo-inverse.webp", 640]],
};

/**
 * Plain <img> with the defaults the site needs (replaces next/image).
 * - `fill`     covers its positioned parent (the parent sets `relative` and a size or aspect ratio)
 * - `priority` loads straight away with high priority: use it for images in the first screen only
 * - `sizes`    how wide the image is displayed (CSS `sizes` syntax); enables the smaller copies above
 * Everything else lazy-loads. Images without `fill` must pass `width` and `height` to avoid layout shift.
 */
export function Image({ fill, priority, className, alt = "", src, sizes, ...rest }) {
  const set = sizes && variants[src];
  return (
    <img
      alt={alt}
      src={src}
      srcSet={set ? set.map(([file, w]) => `${file} ${w}w`).join(", ") : undefined}
      sizes={set ? sizes : undefined}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cx(fill && "absolute inset-0 size-full", className)}
      {...rest}
    />
  );
}

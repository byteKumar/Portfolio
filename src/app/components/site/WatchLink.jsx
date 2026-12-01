import { animationHref } from "../../data/animations";
import { PlayCircle } from "./icons";

// A link to a deep dive's animated walkthrough. Renders nothing when the slug has none.
// It sits above card-wide link overlays (relative z-10), so it stays clickable inside clickable cards.
export default function WatchLink({ slug, label = "Watch the walkthrough", className = "", compact = false }) {
  const href = animationHref(slug);
  if (!href) return null;
  return (
    <a
      href={href}
      className={`link relative z-10 inline-flex items-center gap-2 font-semibold text-accent ${compact ? "" : "min-h-[44px]"} ${className}`}
    >
      <PlayCircle className="h-4 w-4" />
      {label}
    </a>
  );
}

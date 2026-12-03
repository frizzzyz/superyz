import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-8 place-items-center rounded-lg bg-[var(--accent)] text-sm font-bold text-neutral-950">
        Y
      </span>
      <span
        className={cn(
          "text-lg font-semibold tracking-tight",
          light ? "text-white" : "text-neutral-950",
        )}
      >
        {site.name}
      </span>
    </span>
  );
}

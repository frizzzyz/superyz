import { cn } from "@/lib/utils";

export function BrowserMockup({
  accent = "from-neutral-200 to-neutral-300",
  label,
  dark = false,
  className,
}: {
  accent?: string;
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/80 shadow-md",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-white/5 px-2 text-[9px] leading-5 text-white/30">
          {label ?? "superyz.com"}
        </span>
      </div>

      <div className={cn("bg-gradient-to-br p-4 sm:p-5", accent)}>
        <div
          className={cn(
            "rounded-xl p-4 shadow-sm sm:p-5",
            dark ? "bg-neutral-950" : "bg-white",
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="size-5 rounded-md bg-[var(--accent)]" />
              <span
                className={cn(
                  "h-2 w-14 rounded-full",
                  dark ? "bg-white/20" : "bg-neutral-200",
                )}
              />
            </div>
            <div className="hidden gap-2 sm:flex">
              <span
                className={cn(
                  "h-1.5 w-8 rounded-full",
                  dark ? "bg-white/15" : "bg-neutral-200",
                )}
              />
              <span
                className={cn(
                  "h-1.5 w-8 rounded-full",
                  dark ? "bg-white/15" : "bg-neutral-200",
                )}
              />
              <span
                className={cn(
                  "h-1.5 w-8 rounded-full",
                  dark ? "bg-white/15" : "bg-neutral-200",
                )}
              />
            </div>
          </div>

          <div className="mt-6 max-w-[75%]">
            <div
              className={cn(
                "h-3 w-full rounded-full",
                dark ? "bg-white/25" : "bg-neutral-900/80",
              )}
            />
            <div
              className={cn(
                "mt-2 h-3 w-4/5 rounded-full",
                dark ? "bg-white/25" : "bg-neutral-900/80",
              )}
            />
            <div
              className={cn(
                "mt-4 h-2 w-full rounded-full",
                dark ? "bg-white/10" : "bg-neutral-200",
              )}
            />
            <div
              className={cn(
                "mt-2 h-2 w-3/4 rounded-full",
                dark ? "bg-white/10" : "bg-neutral-200",
              )}
            />
          </div>

          <div className="mt-5 flex gap-2">
            <span className="h-6 w-20 rounded-md bg-[var(--accent)]" />
            <span
              className={cn(
                "h-6 w-16 rounded-md border",
                dark ? "border-white/15" : "border-neutral-200",
              )}
            />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className={cn(
                  "h-14 rounded-lg",
                  dark ? "bg-white/5" : "bg-neutral-100",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

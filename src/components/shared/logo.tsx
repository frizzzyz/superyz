import Image from "next/image";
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
      <Image
        src="/icons/logo.png"
        alt=""
        width={32}
        height={32}
        className="size-8 rounded-lg"
        priority
      />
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

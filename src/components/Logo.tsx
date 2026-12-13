import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-teal text-sm font-bold text-teal-foreground",
        className,
      )}
    >
      ID
    </span>
  );
}

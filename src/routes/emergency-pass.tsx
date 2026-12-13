import { createFileRoute, Link, Navigate, useHydrated } from "@tanstack/react-router";
import { ArrowLeft, CircleCheck, User } from "lucide-react";

import { hasEmergencyPass } from "@/lib/lostid-logic";
import { useLostIdState } from "@/lib/lostid-store";

import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/emergency-pass")({
  head: () => pageHead("ប័ណ្ណបណ្តោះអាសន្ន"),
  component: EmergencyPassPage,
});

function EmergencyPassPage() {
  const state = useLostIdState();
  const hydrated = useHydrated();

  // The pass comes after its request; the saved request is only known in the browser.
  if (!hydrated) return null;
  if (!hasEmergencyPass(state)) return <Navigate to="/emergency-request" replace />;

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-5">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4" aria-hidden />
        ត្រឡប់ទៅទំព័រដើម
      </Link>
      <h1 className="mt-5 text-xl font-bold">ប័ណ្ណបណ្តោះអាសន្ន</h1>

      <div
        role="status"
        className="mt-4 flex items-start gap-3 rounded-2xl border border-teal bg-teal/15 p-4 text-teal-foreground"
      >
        <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
        <div>
          <p className="text-sm font-bold">សំណើប័ណ្ណបណ្តោះអាសន្នត្រូវបានអនុម័ត</p>
          <p className="mt-1 text-sm">
            សំណើរបស់អ្នកត្រូវបានអនុម័តហើយ។ អ្នកអាចប្រើប័ណ្ណបណ្តោះអាសន្នខាងក្រោមបាន។
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-border bg-card p-3 shadow-card">
        <article className="overflow-hidden rounded-xl">
          <header className="flex items-center justify-between gap-3 bg-primary px-4 py-3 text-primary-foreground">
            <div className="min-w-0">
              <h2 className="text-sm font-bold">ប័ណ្ណបណ្តោះអាសន្ន</h2>
              <p className="text-[11px] leading-5 text-primary-foreground/80">សម្រាប់តម្រូវការបន្ទាន់</p>
            </div>
            <span className="shrink-0 rounded-md bg-teal px-5 py-0.5 text-xs font-bold text-teal-foreground">
              គំរូ
            </span>
          </header>

          <div className="flex gap-4 px-4 py-4">
            <div className="shrink-0 text-center">
              <div className="flex h-24 w-20 items-end justify-center overflow-hidden rounded-lg bg-secondary text-muted-foreground/60">
                <User className="size-20 translate-y-2" strokeWidth={1.25} aria-hidden />
              </div>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">រូបគំរូ</p>
            </div>
            <dl className="min-w-0 text-sm">
              <dt className="text-[11px] leading-5 text-muted-foreground">ឈ្មោះ</dt>
              <dd className="font-bold">អ្នកប្រើប្រាស់គំរូ</dd>
              <dt className="mt-2 text-[11px] leading-5 text-muted-foreground">លេខប័ណ្ណគំរូ</dt>
              <dd className="font-bold tracking-wider">០០០ ០០០ ០០០</dd>
              <dd className="mt-3 text-[11px] leading-5 text-muted-foreground">
                ព័ត៌មានទាំងអស់គឺជាព័ត៌មានគំរូ
              </dd>
            </dl>
          </div>

          <footer className="bg-secondary px-4 py-2 text-center text-xs font-bold">
            គំរូសាកល្បង • មិនមែនជាឯកសារផ្លូវការ
          </footer>
        </article>
      </div>
    </div>
  );
}

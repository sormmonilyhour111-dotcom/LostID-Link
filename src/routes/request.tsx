import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { CalendarDays, CircleCheck, FilePlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { lostIdStore, useLostIdState } from "@/lib/lostid-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/request")({
  head: () => pageHead("ស្នើសុំប័ណ្ណថ្មី"),
  component: RequestPage,
});

const actionClass = "h-12 rounded-xl text-base font-semibold";

function RequestPage() {
  const state = useLostIdState();
  const hydrated = useHydrated();
  const submitted = state.requestSubmittedAt !== null && state.report !== null;

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-6">
      <h1 className="text-xl font-bold">ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី</h1>

      <div className="mt-8 flex flex-col items-center text-center" aria-live="polite">
        {submitted ? (
          <>
            <span className="flex size-28 items-center justify-center rounded-full bg-teal/15 text-teal-foreground">
              <CircleCheck className="size-12" aria-hidden />
            </span>
            <h2 className="mt-6 text-lg font-bold">សំណើត្រូវបានដាក់ជូនដោយជោគជ័យ</h2>
            <p className="mt-3 text-base font-medium">ឈ្មោះ៖ {state.report?.fullName}</p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              សូមរង់ចាំការផ្ទៀងផ្ទាត់ជាផ្លូវការពីអាជ្ញាធរមានសមត្ថកិច្ច។ យើងនឹងជូនដំណឹងអ្នកនៅទំព័រតាមដាន
              នៅពេលមានជំហានបន្ទាប់។
            </p>
            <Button asChild className={`${actionClass} mt-7 w-full`}>
              <Link to="/tracking">ទៅទំព័រតាមដាន</Link>
            </Button>
          </>
        ) : (
          <>
            <span className="relative flex size-28 items-center justify-center rounded-full bg-secondary text-primary">
              <FilePlus className="size-12" strokeWidth={1.75} aria-hidden />
              <CalendarDays className="absolute right-1 bottom-1 size-6 text-teal" aria-hidden />
            </span>
            <h2 className="mt-6 text-lg font-bold">អ្នកមិនទាន់បានដាក់សំណើនៅឡើយទេ</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              តើអ្នកចង់ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មីមែនទេ?
              ព័ត៌មានដែលអ្នកបានបំពេញរួចនឹងត្រូវប្រើសម្រាប់សំណើនេះ។ បន្ទាប់ពីដាក់សំណើ
              អ្នកអាចតាមដានស្ថានភាព
              និងព័ត៌មានអំពីការណាត់ជួបដើម្បីផ្ទៀងផ្ទាត់អត្តសញ្ញាណដោយផ្ទាល់។
            </p>
            <div className="mt-7 grid w-full grid-cols-2 gap-3">
              <span className="flex h-12 items-center justify-center rounded-xl border border-border bg-background text-sm font-semibold shadow-card">
                មិនទាន់ស្នើសុំ
              </span>
              {!hydrated ? (
                <span className="h-12" />
              ) : state.report ? (
                <Button className={actionClass} onClick={() => lostIdStore.submitRequest()}>
                  <FilePlus aria-hidden />
                  ស្នើសុំឥឡូវនេះ
                </Button>
              ) : (
                <Button asChild className={actionClass}>
                  <Link to="/report">រាយការណ៍</Link>
                </Button>
              )}
            </div>
            {hydrated && !state.report && (
              <p className="mt-4 text-sm text-muted-foreground">
                សូមរាយការណ៍ប័ណ្ណបាត់ជាមុនសិន ដើម្បីស្នើសុំប័ណ្ណថ្មី។
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

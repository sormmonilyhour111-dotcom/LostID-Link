import { createFileRoute, Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CircleCheck, CreditCard } from "lucide-react";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { hasEmergencyPass } from "@/lib/lostid-logic";
import { lostIdStore, useLostIdState } from "@/lib/lostid-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/emergency-request")({
  head: () => pageHead("ស្នើសុំប័ណ្ណបណ្តោះអាសន្ន"),
  component: EmergencyRequestPage,
});

const actionClass = "h-12 w-full rounded-xl text-base font-semibold";
const APPROVED_TITLE = "សំណើប័ណ្ណបណ្តោះអាសន្នត្រូវបានអនុម័ត";
const APPROVED_TEXT =
  "សំណើរបស់អ្នកត្រូវបានអនុម័តហើយ។ អ្នកអាចមើលប័ណ្ណបណ្តោះអាសន្នរបស់អ្នកបានឥឡូវនេះ។";

function EmergencyRequestPage() {
  const state = useLostIdState();
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const [approvedOpen, setApprovedOpen] = useState(false);
  const approved = hasEmergencyPass(state);

  return (
    <div className="px-5 pt-5">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="size-4" aria-hidden />
        ត្រឡប់ទៅទំព័រដើម
      </Link>
      <h1 className="mt-5 text-xl font-bold">ស្នើសុំប័ណ្ណបណ្តោះអាសន្ន</h1>

      <div className="mt-8 flex flex-col items-center text-center">
        <span className="flex size-28 items-center justify-center rounded-full bg-secondary text-primary">
          <CreditCard className="size-12" strokeWidth={1.75} aria-hidden />
        </span>
        <h2 className="mt-6 text-lg font-bold">តើអ្នកត្រូវការប័ណ្ណបណ្តោះអាសន្នមែនទេ?</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          ប័ណ្ណបណ្តោះអាសន្នអាចប្រើសម្រាប់តម្រូវការបន្ទាន់ ក្នុងពេលរង់ចាំអត្តសញ្ញាណប័ណ្ណថ្មី។
          សូមដាក់សំណើជាមុនសិន ដើម្បីមើលប័ណ្ណ។
        </p>

        {hydrated && approved && (
          <div
            role="status"
            className="mt-6 flex w-full items-start gap-3 rounded-2xl border border-teal bg-teal/15 p-4 text-left text-teal-foreground"
          >
            <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="text-sm font-bold">{APPROVED_TITLE}</p>
              <p className="mt-1 text-sm">{APPROVED_TEXT}</p>
            </div>
          </div>
        )}

        <div className="mt-7 min-h-12 w-full">
          {!hydrated ? null : approved ? (
            <Button asChild className={actionClass}>
              <Link to="/emergency-pass">មើលប័ណ្ណបណ្តោះអាសន្ន</Link>
            </Button>
          ) : (
            <Button
              className={actionClass}
              onClick={() => {
                lostIdStore.requestEmergencyPass();
                setApprovedOpen(true);
              }}
            >
              <CreditCard aria-hidden />
              ស្នើសុំឥឡូវនេះ
            </Button>
          )}
        </div>
      </div>

      <AlertDialog open={approvedOpen} onOpenChange={setApprovedOpen}>
        <AlertDialogContent className="w-[calc(100%-2.5rem)] max-w-sm rounded-2xl">
          <AlertDialogHeader className="items-center text-center sm:text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-teal/15 text-teal-foreground">
              <CircleCheck className="size-8" aria-hidden />
            </span>
            <AlertDialogTitle className="mt-2 text-lg leading-8">{APPROVED_TITLE}</AlertDialogTitle>
            <AlertDialogDescription className="leading-7">{APPROVED_TEXT}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              className={actionClass}
              onClick={() => void navigate({ to: "/emergency-pass" })}
            >
              មើលប័ណ្ណបណ្តោះអាសន្ន
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

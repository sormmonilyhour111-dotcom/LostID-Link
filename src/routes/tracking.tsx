import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Check, Clock, CreditCard, FileText, MapPin, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { canAdvance } from "@/lib/lostid-logic";
import { lostIdStore, useLostIdState } from "@/lib/lostid-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tracking")({
  head: () => pageHead("តាមដាន"),
  component: TrackingPage,
});

const DOCUMENTS = [
  "សំបុត្រកំណើត (ច្បាប់ដើម)",
  "សៀវភៅគ្រួសារ",
  "សៀវភៅស្នាក់នៅ",
  "លិខិតបញ្ជាក់ការបាត់ពីប៉ុស្តិ៍នគរបាល",
  "រូបថត ៤x6 ចំនួន ២សន្លឹក",
];

const actionClass = "h-12 w-full rounded-xl text-base font-semibold";

function TrackingPage() {
  const state = useLostIdState();

  return (
    <div className="px-5 pt-6">
      <h1 className="text-xl font-bold">តាមដានដំណើរការ</h1>

      {/* One message card per stage reached, oldest first. */}
      <div aria-live="polite" className="mt-4 space-y-4">
        <StageCard icon={Clock} title="កំពុងស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នក">
          <p className="mt-3 text-sm text-foreground/80">
            ក្រុមការងាររបស់យើងនឹងស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នករយៈពេល ៧ ថ្ងៃធ្វើការ។ ប្រសិនបើក្រោយ ៧
            ថ្ងៃធ្វើការ អត្តសញ្ញាណប័ណ្ណនៅតែរកមិនឃើញ អ្នកត្រូវបានណែនាំឱ្យស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី។
            ព័ត៌មានដែលអ្នកបានបំពេញរួច នឹងត្រូវប្រើដោយស្វ័យប្រវត្តិ
            ដូច្នេះអ្នកមិនចាំបាច់បំពេញម្តងទៀតទេ។
          </p>
          {state.stage === 1 &&
            (state.requestSubmittedAt ? (
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-teal/15 px-3 py-2.5 text-sm font-medium text-teal-foreground">
                <Check className="size-4 shrink-0" aria-hidden />
                សំណើត្រូវបានដាក់ជូនដោយជោគជ័យ
              </p>
            ) : (
              <Button asChild className={`${actionClass} mt-4`}>
                <Link to="/request">ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី</Link>
              </Button>
            ))}
        </StageCard>

        {state.stage >= 2 && (
          <StageCard icon={MapPin} title="សូមទៅផ្ទៀងផ្ទាត់ខ្លួនដោយផ្ទាល់">
            <p className="mt-3 text-sm text-foreground/80">
              សំណើរបស់អ្នកត្រូវបានអនុម័ត។
              សូមអញ្ជើញទៅផ្ទៀងផ្ទាត់អត្តសញ្ញាណនៅទីកន្លែងធ្វើអត្តសញ្ញាណប័ណ្ណដែលនៅជិតអ្នកបំផុត
              ដោយយកឯកសារខាងក្រោមមកជាមួយ៖
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {DOCUMENTS.map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <FileText className="mt-1 size-4 shrink-0 text-teal" aria-hidden />
                  {doc}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              បន្ទាប់ពីផ្ទៀងផ្ទាត់ ការផលិតប័ណ្ណថ្មីនឹងចំណាយពេលពី ២ ទៅ ៤ សប្តាហ៍។
            </p>
          </StageCard>
        )}

        {state.stage >= 3 && (
          <StageCard icon={CreditCard} title="ប័ណ្ណបណ្តោះអាសន្នរបស់អ្នកត្រូវបានអនុម័ត">
            <p className="mt-3 text-sm text-foreground/80">
              សំណើប័ណ្ណបណ្តោះអាសន្នរបស់អ្នកត្រូវបានអនុម័តហើយ។ អ្នកអាចប្រើប័ណ្ណបណ្តោះអាសន្នបាន
              ក្នុងពេលរង់ចាំអត្តសញ្ញាណប័ណ្ណថ្មី។
            </p>
            <Button asChild variant="outline" className={`${actionClass} mt-4`}>
              <Link to="/emergency-pass">មើលប័ណ្ណបណ្តោះអាសន្ន</Link>
            </Button>
          </StageCard>
        )}

        {state.stage >= 4 && (
          <StageCard icon={BadgeCheck} title="អត្តសញ្ញាណប័ណ្ណថ្មីរបស់អ្នករួចរាល់ហើយ">
            <p className="mt-3 text-sm text-foreground/80">
              សូមអញ្ជើញមកទទួលអត្តសញ្ញាណប័ណ្ណថ្មីនៅទីកន្លែងដដែល ហើយបង្ហាញលេខកូដផ្ទៀងផ្ទាត់ខាងក្រោម៖
            </p>
            <p
              data-testid="pickup-code"
              className="mt-4 rounded-xl bg-secondary px-3 py-3.5 text-center font-mono text-lg font-bold"
            >
              {state.pickupCode}
            </p>
          </StageCard>
        )}
      </div>

      {canAdvance(state) && (
        <Button
          variant="outline"
          className={`${actionClass} mt-4 border-dashed`}
          onClick={() => lostIdStore.advance()}
        >
          (សាកល្បង) បន្តទៅជំហានបន្ទាប់
        </Button>
      )}
    </div>
  );
}

function StageCard(props: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <h2 className="flex items-start gap-2.5 text-sm font-bold">
        <props.icon className="mt-0.5 size-5 shrink-0" aria-hidden />
        {props.title}
      </h2>
      {props.children}
    </section>
  );
}

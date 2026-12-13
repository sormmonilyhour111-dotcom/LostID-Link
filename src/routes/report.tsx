import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, CircleCheck, ScanFace, User } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MSG_REQUIRED,
  isValidPhone,
  toDateString,
  toLatinDigits,
  validateLoss,
  validatePersonal,
  validatePhoneStep,
} from "@/lib/lostid-logic";
import { lostIdStore } from "@/lib/lostid-store";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/report")({
  head: () => pageHead("រាយការណ៍"),
  component: ReportPage,
});

const STEP_TITLES = [
  "ព័ត៌មានផ្ទាល់ខ្លួន",
  "ព័ត៌មានអត្តសញ្ញាណប័ណ្ណបាត់",
  "ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ",
  "ផ្ទៀងផ្ទាត់មុខដោយ AI",
] as const;

const FACE_STEPS = [
  "ដាក់មុខរបស់អ្នកក្នុងរង្វង់",
  "ចាប់ផ្តើមស្កេនមុខ",
  "កំពុងប្រៀបធៀបជាមួយកំណត់ត្រារដ្ឋាភិបាល",
  "បានផ្ទៀងផ្ទាត់អត្តសញ្ញាណ",
] as const;

const FACE_VERIFIED = FACE_STEPS.length - 1;

const fieldClass = "h-11 rounded-lg bg-background text-base md:text-base";
const actionClass = "h-12 rounded-xl text-base font-semibold";

type Draft = {
  fullName: string;
  dob: string;
  idNumber: string;
  lostPlace: string;
  lostDate: string;
  reason: string;
  phone: string;
  otp: string;
};

const EMPTY_DRAFT: Draft = {
  fullName: "",
  dob: "",
  idNumber: "",
  lostPlace: "",
  lostDate: "",
  reason: "",
  phone: "",
  otp: "",
};

function ReportPage() {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [error, setError] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [facePhase, setFacePhase] = useState(0);
  const [done, setDone] = useState(false);
  const [today, setToday] = useState<string>();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => setToday(toDateString(new Date())), []);

  // Move focus to the new step's heading so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step, done]);

  // The simulated scan runs on its own once started.
  useEffect(() => {
    if (facePhase !== 1 && facePhase !== 2) return;
    const timer = window.setTimeout(() => setFacePhase(facePhase + 1), 1600);
    return () => window.clearTimeout(timer);
  }, [facePhase]);

  const set = (key: keyof Draft) => (value: string) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setError(null);
  };

  const goTo = (next: number) => {
    moved.current = true;
    setError(null);
    setStep(next);
  };

  const validateStep = (): string | null => {
    const now = toDateString(new Date());
    if (step === 1) return validatePersonal(draft, now);
    if (step === 2) return validateLoss(draft, now);
    if (step === 3) return validatePhoneStep(draft);
    return facePhase === FACE_VERIFIED ? null : MSG_REQUIRED;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const problem = validateStep();
    if (problem) {
      setError(problem);
      return;
    }
    if (step < 4) {
      goTo(step + 1);
      return;
    }
    lostIdStore.submitReport({
      fullName: draft.fullName.trim(),
      dob: draft.dob,
      idNumber: toLatinDigits(draft.idNumber).trim(),
      lostPlace: draft.lostPlace.trim(),
      lostDate: draft.lostDate,
      reason: draft.reason.trim(),
      phone: toLatinDigits(draft.phone).trim(),
      submittedAt: new Date().toISOString(),
    });
    moved.current = true;
    setDone(true);
  };

  const sendOtp = () => {
    if (!isValidPhone(draft.phone)) {
      setError(MSG_REQUIRED);
      return;
    }
    setError(null);
    setOtpSent(true);
  };

  if (done) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col items-center px-5 pt-16 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-teal/15 text-teal-foreground">
          <CircleCheck className="size-10" aria-hidden />
        </span>
        <h1 ref={headingRef} tabIndex={-1} className="mt-6 text-xl font-bold outline-hidden">
          បានដាក់ស្នើរបាយការណ៍ដោយជោគជ័យ
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          យើងនឹងជួយស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នក។ សូមតាមដានស្ថានភាពនៅទំព័រតាមដាន។
        </p>
        <Button asChild className={cn(actionClass, "mt-8 w-full")}>
          <Link to="/tracking">មើលស្ថានភាពសំណើ</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 pt-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {step === 1 ? (
          <Link
            to="/"
            aria-label="ត្រឡប់ទៅទំព័រដើម"
            className="-ml-2 flex size-9 items-center justify-center rounded-full text-foreground hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </Link>
        ) : (
          <button
            type="button"
            aria-label="ថយក្រោយ"
            onClick={() => goTo(step - 1)}
            className="-ml-2 flex size-9 cursor-pointer items-center justify-center rounded-full text-foreground hover:bg-secondary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </button>
        )}
        <p>ជំហានទី {step} នៃ ៤</p>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden>
        {STEP_TITLES.map((title, index) => (
          <span
            key={title}
            className={cn("h-1 rounded-full", index < step ? "bg-teal" : "bg-secondary")}
          />
        ))}
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-6">
        <h1 ref={headingRef} tabIndex={-1} className="text-xl font-bold outline-hidden">
          {STEP_TITLES[step - 1]}
        </h1>

        <div className="mt-4 space-y-4">
          {step === 1 && (
            <>
              <Field id="fullName" label="ឈ្មោះពេញ *">
                <Input
                  id="fullName"
                  className={fieldClass}
                  placeholder="ឧ. សុខ ចាន់ធា"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={draft.fullName}
                  onChange={(e) => set("fullName")(e.target.value)}
                />
              </Field>
              <Field id="dob" label="ថ្ងៃខែឆ្នាំកំណើត *">
                <Input
                  id="dob"
                  type="date"
                  className={fieldClass}
                  autoComplete="bday"
                  max={today}
                  required
                  value={draft.dob}
                  onChange={(e) => set("dob")(e.target.value)}
                />
              </Field>
              <Field id="idNumber" label="លេខអត្តសញ្ញាណប័ណ្ណ (បើមាន)">
                <Input
                  id="idNumber"
                  className={fieldClass}
                  inputMode="numeric"
                  maxLength={20}
                  value={draft.idNumber}
                  onChange={(e) => set("idNumber")(e.target.value)}
                />
              </Field>
            </>
          )}

          {step === 2 && (
            <>
              <Field id="lostPlace" label="ទីកន្លែងដែលបាត់ *">
                <Input
                  id="lostPlace"
                  className={fieldClass}
                  placeholder="ឧ. ផ្សារធំថ្មី ភ្នំពេញ"
                  maxLength={200}
                  required
                  value={draft.lostPlace}
                  onChange={(e) => set("lostPlace")(e.target.value)}
                />
              </Field>
              <Field id="lostDate" label="កាលបរិច្ឆេទដែលបាត់ *">
                <Input
                  id="lostDate"
                  type="date"
                  className={fieldClass}
                  max={today}
                  required
                  value={draft.lostDate}
                  onChange={(e) => set("lostDate")(e.target.value)}
                />
              </Field>
              <Field id="reason" label="មូលហេតុ ឬកាលៈទេសៈ *">
                <Textarea
                  id="reason"
                  className="min-h-28 rounded-lg bg-background text-base md:text-base"
                  maxLength={1000}
                  required
                  value={draft.reason}
                  onChange={(e) => set("reason")(e.target.value)}
                />
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <Field id="phone" label="លេខទូរស័ព្ទ">
                <Input
                  id="phone"
                  type="tel"
                  className={fieldClass}
                  autoComplete="tel"
                  maxLength={20}
                  required
                  value={draft.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                />
              </Field>
              <Button
                type="button"
                variant="outline"
                className={cn(actionClass, "w-full")}
                onClick={sendOtp}
              >
                {otpSent ? "ផ្ញើលេខកូដម្តងទៀត" : "ផ្ញើលេខកូដ OTP"}
              </Button>
              {otpSent && (
                <Field id="otp" label="លេខកូដ ៦ ខ្ទង់ (សាកល្បង៖ វាយលេខណាមួយ)">
                  <Input
                    id="otp"
                    className={cn(fieldClass, "tracking-[0.4em]")}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    autoFocus
                    value={draft.otp}
                    onChange={(e) => set("otp")(e.target.value)}
                  />
                </Field>
              )}
            </>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "relative flex size-44 items-center justify-center overflow-hidden rounded-full border-4 bg-secondary text-primary/40",
                  facePhase === FACE_VERIFIED ? "border-teal" : "border-dashed border-primary/30",
                )}
                aria-hidden
              >
                {facePhase === FACE_VERIFIED ? (
                  <CircleCheck className="size-20 text-teal" />
                ) : (
                  <User className="size-24" strokeWidth={1.25} />
                )}
                {(facePhase === 1 || facePhase === 2) && (
                  <span className="animate-face-scan absolute inset-x-0 top-1/2 h-0.5 bg-teal shadow-[0_0_12px_2px_var(--teal)]" />
                )}
              </div>

              <ol className="mt-6 w-full space-y-2">
                {FACE_STEPS.map((label, index) => {
                  const reached = index < facePhase || facePhase === FACE_VERIFIED;
                  const current = index === facePhase && !reached;
                  return (
                    <li
                      key={label}
                      className={cn(
                        "flex items-center gap-3 text-sm",
                        reached || current ? "font-medium" : "text-muted-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs",
                          reached && "border-teal bg-teal text-teal-foreground",
                          current && "border-primary text-primary",
                        )}
                        aria-hidden
                      >
                        {reached ? <Check className="size-3.5" /> : index + 1}
                      </span>
                      {label}
                    </li>
                  );
                })}
              </ol>
              <p className="sr-only" role="status">
                {FACE_STEPS[facePhase]}
              </p>

              {facePhase === 0 && (
                <Button
                  type="button"
                  variant="outline"
                  className={cn(actionClass, "mt-5 w-full")}
                  onClick={() => {
                    setError(null);
                    setFacePhase(1);
                  }}
                >
                  <ScanFace aria-hidden />
                  ចាប់ផ្តើមស្កេនមុខ
                </Button>
              )}
            </div>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <div className={cn("mt-6 grid gap-3", step > 1 && "grid-cols-2")}>
          {step > 1 && (
            <Button
              type="button"
              variant="outline"
              className={actionClass}
              onClick={() => goTo(step - 1)}
            >
              ថយក្រោយ
            </Button>
          )}
          {step < 4 ? (
            <Button type="submit" className={actionClass}>
              បន្ទាប់
            </Button>
          ) : (
            <Button type="submit" className={actionClass} disabled={facePhase !== FACE_VERIFIED}>
              ដាក់ស្នើរបាយការណ៍
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm leading-6 font-medium">
        {label}
      </Label>
      {children}
    </div>
  );
}

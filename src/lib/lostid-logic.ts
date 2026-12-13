// Rules of the lost-ID flow, kept free of browser APIs so they can be tested.

export const MSG_REQUIRED = "សូមបំពេញព័ត៌មានដែលចាំបាច់";
export const MSG_OTP = "សូមបញ្ចូលលេខកូដ ៦ ខ្ទង់";
export const MSG_FUTURE_DATE = "កាលបរិច្ឆេទមិនអាចនៅពេលអនាគតបានទេ";

export type Report = {
  fullName: string;
  dob: string;
  idNumber: string;
  lostPlace: string;
  lostDate: string;
  reason: string;
  phone: string;
  submittedAt: string;
};

/** 1 searching, 2 verify in person, 3 emergency pass approved, 4 new ID ready for pickup. */
export type TrackingStage = 1 | 2 | 3 | 4;
export const LAST_STAGE: TrackingStage = 4;

export type AppState = {
  report: Report | null;
  requestSubmittedAt: string | null;
  stage: TrackingStage;
  pickupCode: string | null;
  emergencyRequestedAt: string | null;
};

export const EMPTY_STATE: AppState = {
  report: null,
  requestSubmittedAt: null,
  stage: 1,
  pickupCode: null,
  emergencyRequestedAt: null,
};

const KHMER_ZERO = 0x17e0;

/** Turns Khmer digits (០-៩) into 0-9 so either can be typed. */
export function toLatinDigits(value: string): string {
  return value.replace(/[\u17e0-\u17e9]/g, (d) => String(d.charCodeAt(0) - KHMER_ZERO));
}

/** Local calendar day as YYYY-MM-DD, the format date inputs use. */
export function toDateString(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function checkDate(value: string, today: string): string | null {
  if (!DATE_RE.test(value)) return MSG_REQUIRED;
  if (value > today) return MSG_FUTURE_DATE;
  return null;
}

export function validatePersonal(v: { fullName: string; dob: string }, today: string) {
  if (!v.fullName.trim()) return MSG_REQUIRED;
  return checkDate(v.dob, today);
}

export function validateLoss(
  v: { lostPlace: string; lostDate: string; reason: string },
  today: string,
) {
  if (!v.lostPlace.trim() || !v.reason.trim()) return MSG_REQUIRED;
  return checkDate(v.lostDate, today);
}

export function isValidPhone(phone: string): boolean {
  const digits = toLatinDigits(phone).replace(/[\s+-]/g, "");
  return /^\d{8,12}$/.test(digits);
}

/** Demo OTP: any six digits pass. */
export function isValidOtp(otp: string): boolean {
  return /^\d{6}$/.test(toLatinDigits(otp).trim());
}

export function validatePhoneStep(v: { phone: string; otp: string }) {
  if (!isValidPhone(v.phone)) return MSG_REQUIRED;
  if (!isValidOtp(v.otp)) return MSG_OTP;
  return null;
}

/** A new report starts tracking over from the first stage. */
export function withReport(report: Report, prev: AppState = EMPTY_STATE): AppState {
  return { ...EMPTY_STATE, report, emergencyRequestedAt: prev.emergencyRequestedAt };
}

/** Demo: an emergency pass request is approved as soon as it is made. */
export function withEmergencyRequest(state: AppState, now: string): AppState {
  if (state.emergencyRequestedAt) return state;
  return { ...state, emergencyRequestedAt: now };
}

/** The emergency pass is shown only after it was requested. */
export function hasEmergencyPass(state: AppState): boolean {
  return state.emergencyRequestedAt !== null;
}

/** A new-ID request needs a submitted report, whose details it reuses. */
export function withRequest(state: AppState, now: string): AppState {
  if (!state.report || state.requestSubmittedAt) return state;
  return { ...state, requestSubmittedAt: now };
}

/** Tracking moves past the search stage only once a new ID was requested. */
export function canAdvance(state: AppState): boolean {
  return state.requestSubmittedAt !== null && state.stage < LAST_STAGE;
}

/**
 * Reaching stage 3 approves the emergency pass, so it can be opened and used;
 * reaching stage 4 issues the pickup code.
 */
export function advanceStage(state: AppState, makeCode: () => string, now: string): AppState {
  if (!canAdvance(state)) return state;
  if (state.stage === 1) return { ...state, stage: 2 };
  if (state.stage === 2) {
    return { ...state, stage: 3, emergencyRequestedAt: state.emergencyRequestedAt ?? now };
  }
  return { ...state, stage: 4, pickupCode: state.pickupCode ?? makeCode() };
}

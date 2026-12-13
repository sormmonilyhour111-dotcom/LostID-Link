// The report, request and tracking stage live on this device only (localStorage).
import { useSyncExternalStore } from "react";
import { z } from "zod";

import {
  EMPTY_STATE,
  advanceStage,
  withEmergencyRequest,
  withReport,
  withRequest,
  type AppState,
  type Report,
} from "./lostid-logic";

const KEY = "lostid-link:v1";

const stateSchema = z.object({
  report: z
    .object({
      fullName: z.string(),
      dob: z.string(),
      idNumber: z.string(),
      lostPlace: z.string(),
      lostDate: z.string(),
      reason: z.string(),
      phone: z.string(),
      submittedAt: z.string(),
    })
    .nullable(),
  requestSubmittedAt: z.string().nullable(),
  stage: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
  pickupCode: z.string().nullable(),
  // Absent in data saved before the emergency request step existed.
  emergencyRequestedAt: z.string().nullable().default(null),
});

let cache: AppState | undefined;
const listeners = new Set<() => void>();

function read(): AppState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = stateSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return EMPTY_STATE;
    // Data saved before the emergency pass stage existed: stage 3 was the pickup stage.
    if (parsed.data.stage === 3 && parsed.data.pickupCode) return { ...parsed.data, stage: 4 };
    return parsed.data;
  } catch {
    return EMPTY_STATE;
  }
}

function getSnapshot(): AppState {
  cache ??= read();
  return cache;
}

function getServerSnapshot(): AppState {
  return EMPTY_STATE;
}

function emit() {
  for (const listener of listeners) listener();
}

function onStorage(event: StorageEvent) {
  if (event.key !== null && event.key !== KEY) return;
  cache = undefined;
  emit();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function write(next: AppState) {
  if (next === cache) return;
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: the state still holds for this visit.
  }
  emit();
}

function makePickupCode(): string {
  const values = new Uint32Array(1);
  window.crypto.getRandomValues(values);
  const serial = String((values[0] ?? 0) % 100_000).padStart(5, "0");
  return `LID-${new Date().getFullYear()}-${serial}`;
}

/** Call from event handlers only. */
export const lostIdStore = {
  submitReport(report: Report) {
    write(withReport(report, getSnapshot()));
  },
  submitRequest() {
    write(withRequest(getSnapshot(), new Date().toISOString()));
  },
  requestEmergencyPass() {
    write(withEmergencyRequest(getSnapshot(), new Date().toISOString()));
  },
  advance() {
    write(advanceStage(getSnapshot(), makePickupCode, new Date().toISOString()));
  },
};

export function useLostIdState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

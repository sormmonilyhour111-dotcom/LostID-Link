import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";
import {
  EMPTY_STATE,
  MSG_OTP,
  MSG_REQUIRED,
  advanceStage,
  hasEmergencyPass,
  withEmergencyRequest,
  validateLoss,
  validatePersonal,
  validatePhoneStep,
  withReport,
  withRequest,
  type Report,
} from "@/lib/lostid-logic";

const TODAY = "2026-12-13";
const report: Report = {
  fullName: "សុខ ចាន់ធា",
  dob: "1995-04-02",
  idNumber: "",
  lostPlace: "ផ្សារធំថ្មី ភ្នំពេញ",
  lostDate: "2026-12-01",
  reason: "ធ្លាក់បាត់",
  phone: "012345678",
  submittedAt: "2026-12-13T03:00:00.000Z",
};

describe("report wizard", () => {
  it("asks for the required personal details", () => {
    expect(validatePersonal({ fullName: " ", dob: "1995-04-02" }, TODAY)).toBe(MSG_REQUIRED);
    expect(validatePersonal({ fullName: "សុខ", dob: "" }, TODAY)).toBe(MSG_REQUIRED);
    expect(validatePersonal({ fullName: "សុខ", dob: "1995-04-02" }, TODAY)).toBeNull();
  });

  it("asks for the place, date and reason of the loss", () => {
    const ok = { lostPlace: "ផ្សារ", lostDate: "2026-12-01", reason: "ធ្លាក់" };
    expect(validateLoss(ok, TODAY)).toBeNull();
    expect(validateLoss({ ...ok, lostPlace: "" }, TODAY)).toBe(MSG_REQUIRED);
    expect(validateLoss({ ...ok, lostDate: "" }, TODAY)).toBe(MSG_REQUIRED);
    expect(validateLoss({ ...ok, reason: "" }, TODAY)).toBe(MSG_REQUIRED);
  });

  it("accepts any six digits as the demo OTP, and nothing else", () => {
    expect(validatePhoneStep({ phone: "012 345 678", otp: "000000" })).toBeNull();
    expect(validatePhoneStep({ phone: "012 345 678", otp: "១២៣៤៥៦" })).toBeNull();
    expect(validatePhoneStep({ phone: "012 345 678", otp: "12345" })).toBe(MSG_OTP);
    expect(validatePhoneStep({ phone: "012 345 678", otp: "12345a" })).toBe(MSG_OTP);
    expect(validatePhoneStep({ phone: "", otp: "123456" })).toBe(MSG_REQUIRED);
  });
});

describe("request and tracking", () => {
  it("reuses the report for the request and needs one to exist", () => {
    expect(withRequest(EMPTY_STATE, TODAY).requestSubmittedAt).toBeNull();
    const requested = withRequest(withReport(report), TODAY);
    expect(requested.requestSubmittedAt).toBe(TODAY);
    expect(requested.report?.fullName).toBe("សុខ ចាន់ធា");
  });

  it("advances search → in-person check → emergency pass approved → ready for pickup", () => {
    const code = () => "LID-2026-00123";
    const searching = withReport(report);
    expect(advanceStage(searching, code, TODAY).stage).toBe(1);

    const approved = advanceStage(withRequest(searching, TODAY), code, TODAY);
    expect(approved.stage).toBe(2);
    expect(hasEmergencyPass(approved)).toBe(false);

    // The emergency pass message comes before the pickup message and makes the pass usable.
    const pass = advanceStage(approved, code, TODAY);
    expect(pass.stage).toBe(3);
    expect(hasEmergencyPass(pass)).toBe(true);
    expect(pass.pickupCode).toBeNull();

    const ready = advanceStage(pass, code, TODAY);
    expect(ready.stage).toBe(4);
    expect(ready.pickupCode).toBe("LID-2026-00123");
    expect(advanceStage(ready, () => "other", TODAY)).toBe(ready);
  });

  it("starts tracking over when a new report is submitted", () => {
    expect(withReport(report)).toEqual({ ...EMPTY_STATE, report });
  });
});

describe("emergency pass", () => {
  it("is shown only after it was requested, and a new report keeps it", () => {
    expect(hasEmergencyPass(EMPTY_STATE)).toBe(false);
    const requested = withEmergencyRequest(EMPTY_STATE, TODAY);
    expect(hasEmergencyPass(requested)).toBe(true);
    expect(hasEmergencyPass(withReport(report, requested))).toBe(true);
  });
});

describe("contact form", () => {
  it("needs a name, a phone number and a message", () => {
    expect(contactSchema.safeParse({ name: "ដារា", phone: "០១២ ៣៤៥ ៦៧៨", message: "សួស្តី" }).success).toBe(true);
    expect(contactSchema.safeParse({ name: "", phone: "012345678", message: "សួស្តី" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "ដារា", phone: "abc", message: "សួស្តី" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "ដារា", phone: "012345678", message: " " }).success).toBe(false);
  });
});

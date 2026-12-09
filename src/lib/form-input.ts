// Shared by the API routes that take a visitor's name and number
// (/api/lead and /api/enquiry), so both accept and refuse the same input.

/** Trim, drop control characters, cap the length. */
export const clip = (v: unknown, n: number) =>
  String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

/** Like clip, but keeps line breaks (for a multi-line requirement). */
export const clipText = (v: unknown, n: number) =>
  String(v ?? "").replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").trim().slice(0, n);

/**
 * A 10-digit Indian mobile number, or null. Accepts +91, 91 and a leading 0,
 * and refuses numbers that cannot be real (not starting 6-9, all one digit).
 */
export function indianMobile(raw: unknown): string | null {
  let digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits) || /^(\d)\1{9}$/.test(digits)) return null;
  return digits;
}

export const formatMobile = (digits: string) => "+91 " + digits.slice(0, 5) + " " + digits.slice(5);

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

// Mirrors backend-booking-hotel/content-service's voucher usecase
// (internal/usecase/voucher.go) exactly — same eligibility checks, same
// discount formula, same "validate previews, redeem consumes a use"
// split — so swapping this file's body for real fetch() calls to
// content-service later changes nothing about how callers use it.
import { readCollection, writeCollection, delay } from "@/src/lib/local-db";
import { seedVouchers } from "@/src/data/seed";
import type { Voucher, VoucherValidationResult } from "@/src/types";

const VOUCHERS_COLLECTION = "vouchers";

function getVouchers(): Voucher[] {
  return readCollection<Voucher>(VOUCHERS_COLLECTION, seedVouchers);
}

function saveVouchers(vouchers: Voucher[]): void {
  writeCollection(VOUCHERS_COLLECTION, vouchers);
}

function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

function checkEligibility(voucher: Voucher, amount: number): string | null {
  const now = new Date();
  if (!voucher.isActive) return "Voucher tidak lagi aktif.";
  if (voucher.validFrom && now < new Date(voucher.validFrom)) return "Voucher belum berlaku.";
  if (voucher.validUntil && now > new Date(`${voucher.validUntil}T23:59:59`)) return "Voucher sudah kedaluwarsa.";
  if (voucher.usageLimit != null && voucher.usedCount >= voucher.usageLimit) {
    return "Voucher sudah mencapai batas penggunaan.";
  }
  if (amount < voucher.minBookingAmount) return "Total booking belum memenuhi minimum untuk voucher ini.";
  return null;
}

function computeDiscount(voucher: Voucher, amount: number): number {
  let discount = 0;
  if (voucher.discountType === "PERCENTAGE") {
    discount = Math.floor((amount * voucher.discountValue) / 100);
    if (voucher.maxDiscountAmount != null && discount > voucher.maxDiscountAmount) {
      discount = voucher.maxDiscountAmount;
    }
  } else {
    discount = voucher.discountValue;
  }
  return Math.min(discount, amount);
}

/** Preview-only — does not consume a use. Called live as the guest types a code. */
export async function validateVoucher(code: string, amount: number): Promise<VoucherValidationResult> {
  await delay(200);

  const voucher = getVouchers().find((v) => v.code === normalizeCode(code));
  if (!voucher) {
    return { valid: false, message: "Kode voucher tidak ditemukan.", discountAmount: 0 };
  }

  const reason = checkEligibility(voucher, amount);
  if (reason) {
    return { valid: false, message: reason, discountAmount: 0 };
  }

  return { valid: true, message: "Voucher berhasil diterapkan.", discountAmount: computeDiscount(voucher, amount) };
}

/**
 * Consumes exactly one use — called once by booking.api.ts's createBooking,
 * at the moment a booking is actually persisted, never for a preview (that
 * is validateVoucher above). Re-validates first since the amount or the
 * voucher's own state may have changed since an earlier preview.
 */
export async function redeemVoucher(code: string, amount: number): Promise<VoucherValidationResult> {
  const result = await validateVoucher(code, amount);
  if (!result.valid) return result;

  const vouchers = getVouchers();
  const index = vouchers.findIndex((v) => v.code === normalizeCode(code));
  if (index === -1) return result;

  const voucher = vouchers[index];
  if (voucher.usageLimit != null && voucher.usedCount >= voucher.usageLimit) {
    return { valid: false, message: "Voucher sudah mencapai batas penggunaan.", discountAmount: 0 };
  }

  const next = [...vouchers];
  next[index] = { ...voucher, usedCount: voucher.usedCount + 1, updatedAt: new Date().toISOString() };
  saveVouchers(next);

  return result;
}

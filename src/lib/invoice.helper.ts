import type { Booking, Room } from "@/src/types";
import type { Language } from "@/src/context/LanguageContext";
import { pickLocale } from "./locale.helper";
import { formatIDRCurrency } from "./currency.helper";
import { formatDate } from "./date.helper";

/**
 * Builds and triggers the download of a plain-text invoice/receipt for a
 * booking. This is the one real implementation of "download invoice" in
 * the app — booking/success/[id]/page.tsx already had this logic; it is
 * pulled out here so account/page.tsx (whose own "Download Invoice"
 * buttons previously only fired a toast — no file, nothing downloaded) can
 * share the exact same behavior instead of faking it.
 */
export function downloadInvoice(booking: Booking, room: Room | undefined, lang: Language): void {
  const nights = Math.max(
    1,
    Math.ceil((new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / (1000 * 60 * 60 * 24)),
  );

  const roomName = room ? pickLocale(lang, room.nameId, room.nameEn) : "-";

  const lines = [
    `L'Éclat — Booking Invoice`,
    `Reference: ${booking.bookingCode}`,
    `Suite: ${roomName}`,
    `Check-in: ${formatDate(booking.checkIn)}`,
    `Check-out: ${formatDate(booking.checkOut)}`,
    `Duration: ${nights} Night${nights > 1 ? "s" : ""}`,
    `Guest: ${booking.guestName ?? "-"} (${booking.guestEmail ?? "-"})`,
  ];

  if (booking.voucherCode && booking.discountAmount) {
    const subtotal = booking.totalPrice + booking.discountAmount;
    lines.push(
      `Subtotal: ${formatIDRCurrency(subtotal)}`,
      `Voucher (${booking.voucherCode}): -${formatIDRCurrency(booking.discountAmount)}`,
    );
  }

  lines.push(
    `Total: ${formatIDRCurrency(booking.totalPrice)}`,
    `Payment Status: ${booking.paymentStatus}`,
    `Booking Status: ${booking.status}`,
  );

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${booking.bookingCode}-invoice.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

import { readCollection, writeCollection, delay, generateId } from "@/src/lib/local-db";
import { seedBookings } from "@/src/data/seed";
import { redeemVoucher } from "@/src/features/voucher/api/voucher.api";
import type { Booking, BookingStatus, PaymentStatus } from "@/src/types";

const BOOKINGS_COLLECTION = "bookings";

function getBookingsSync(): Booking[] {
  return readCollection<Booking>(BOOKINGS_COLLECTION, seedBookings);
}

function saveBookings(bookings: Booking[]): void {
  writeCollection(BOOKINGS_COLLECTION, bookings);
}

export interface CreateBookingInput {
  userId: string;
  roomId: number;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  /** Final price the guest pays — already net of any voucher discount. */
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  paymentMethod: string;
  /** Optional. When present, redeemed (usage count consumed) as part of creating this booking — see createBooking. */
  voucherCode?: string;
  /** The room subtotal (before discount) the voucher was validated/redeemed against — required if voucherCode is set. */
  subtotalBeforeDiscount?: number;
  discountAmount?: number;
}

function computeCancellationDeadline(checkIn: string): string {
  const checkInDate = new Date(checkIn);
  const deadline = new Date(checkInDate.getTime() - 4 * 24 * 60 * 60 * 1000);
  return deadline.toISOString().slice(0, 10);
}

export async function createBooking(input: CreateBookingInput): Promise<Booking> {
  await delay(500);

  // Voucher redemption happens here, at the moment the booking is actually
  // persisted — never during a live preview (that's validateVoucher,
  // called directly by the booking page as the guest types a code). This
  // mirrors backend-booking-hotel/booking-service's usecase exactly: a
  // previewed-but-abandoned code must never consume a limited voucher's
  // usage count.
  if (input.voucherCode) {
    const result = await redeemVoucher(input.voucherCode, input.subtotalBeforeDiscount ?? input.totalPrice);
    if (!result.valid) throw new Error(result.message);
  }

  const bookings = getBookingsSync();
  const now = new Date().toISOString();

  const newBooking: Booking = {
    id: generateId("book"),
    bookingCode: `LX-${Math.floor(10000 + Math.random() * 89999)}`,
    userId: input.userId,
    roomId: input.roomId,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guestCount: input.guestCount,
    totalPrice: input.totalPrice,
    status: "CONFIRMED",
    paymentStatus: "PAID",
    cancellationDeadline: computeCancellationDeadline(input.checkIn),
    guestName: input.guestName,
    guestEmail: input.guestEmail,
    guestPhone: input.guestPhone,
    paymentMethod: input.paymentMethod,
    voucherCode: input.voucherCode ?? null,
    discountAmount: input.discountAmount ?? 0,
    createdAt: now,
    updatedAt: now,
  };

  saveBookings([...bookings, newBooking]);
  return newBooking;
}

export async function getBookingById(id: string): Promise<Booking | undefined> {
  await delay(150);
  return getBookingsSync().find((booking) => booking.id === id);
}

export async function getUserBookings(userId: string): Promise<Booking[]> {
  await delay(150);
  return getBookingsSync().filter((booking) => booking.userId === userId);
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  paymentStatus?: PaymentStatus,
): Promise<Booking> {
  await delay(200);

  const bookings = getBookingsSync();
  const index = bookings.findIndex((booking) => booking.id === id);
  if (index === -1) throw new Error("Booking tidak ditemukan.");

  const updated: Booking = {
    ...bookings[index],
    status,
    ...(paymentStatus ? { paymentStatus } : {}),
    updatedAt: new Date().toISOString(),
  };

  const next = [...bookings];
  next[index] = updated;
  saveBookings(next);
  return updated;
}

export async function cancelBooking(id: string): Promise<Booking> {
  return updateBookingStatus(id, "CANCELLED", "REFUNDED");
}

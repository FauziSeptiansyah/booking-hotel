import { Booking } from "../types";

/**
 * Menghitung total uang yang benar-benar dibayar user
 * Hanya menghitung booking dengan paymentStatus === "PAID"
 */
export function calculateTotalSpent(bookings: Booking[]): number {
  return bookings
    .filter((booking) => booking.paymentStatus === "PAID")
    .reduce((total, booking) => total + booking.totalPrice, 0);
}

/**
 * Menghitung jumlah booking yang sudah selesai
 */
export function countCompletedBookings(bookings: Booking[]): number {
  return bookings.filter(
    (booking) => booking.status === "COMPLETED"
  ).length;
}

/**
 * Menghitung jumlah booking yang masih aktif (confirmed)
 */
export function countActiveBookings(bookings: Booking[]): number {
  return bookings.filter(
    (booking) => booking.status === "CONFIRMED"
  ).length;
}

/**
 * Menghitung jumlah booking yang dibatalkan
 */
export function countCancelledBookings(bookings: Booking[]): number {
  return bookings.filter(
    (booking) => booking.status === "CANCELLED"
  ).length;
}
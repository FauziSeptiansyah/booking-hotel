import { Booking, Room } from "../types";

/**
 * Mengambil semua booking milik user tertentu
 * Digunakan di Dashboard Account
 */
export function getUserBookings(
  userId: string,
  bookings: Booking[]
): Booking[] {
  return bookings.filter((booking) => booking.userId === userId);
}

/**
 * Menggabungkan data booking dengan data room
 * Supaya booking punya informasi lengkap tentang room
 * (karena sekarang belum ada backend join)
 */
export function attachRoomToBookings(
  bookings: Booking[],
  rooms: Room[]
) {
  return bookings.map((booking) => ({
    ...booking,
    room: rooms.find((room) => room.id === booking.roomId),
  }));
}
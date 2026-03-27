export type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "ONGOING"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus =
  | "UNPAID"
  | "PAID"
  | "REFUNDED";

export interface Booking {
  id: string;
  bookingCode: string;
  userId: string;
  roomId: number;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  cancellationDeadline?: string;
  createdAt: string;
  updatedAt: string;
}
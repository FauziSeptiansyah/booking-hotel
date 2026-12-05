import {
  updateCurrentUser,
  changePassword,
  requestPasswordReset,
  resetPassword,
} from "@/src/features/auth/api/auth.api";
import { cancelBooking, getUserBookings } from "@/src/features/booking/api/booking.api";
import type { User } from "@/src/types";

export async function updateProfile(
  userId: string,
  patch: Partial<Pick<User, "name" | "email" | "phone" | "profileImage">>,
): Promise<User> {
  return updateCurrentUser(userId, patch);
}

export { cancelBooking, getUserBookings, changePassword, requestPasswordReset, resetPassword };

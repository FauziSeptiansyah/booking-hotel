import {
  readCollection,
  writeCollection,
  readValue,
  writeValue,
  removeValue,
  delay,
  generateId,
  hashPassword,
} from "@/src/lib/local-db";
import { seedUsers } from "@/src/data/seed";
import type { User } from "@/src/types";

const USERS_COLLECTION = "users";
const SESSION_KEY = "session";

export interface Session {
  token: string;
  user: User;
}

function getUsers(): User[] {
  return readCollection<User>(USERS_COLLECTION, seedUsers);
}

function saveUsers(users: User[]): void {
  writeCollection(USERS_COLLECTION, users);
}

export async function getSession(): Promise<Session | null> {
  return readValue<Session | null>(SESSION_KEY, null);
}

export async function login(email: string, password: string): Promise<Session> {
  await delay();

  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) throw new Error("Email tidak terdaftar.");
  if (!user.isActive) throw new Error("Akun Anda tidak aktif. Hubungi concierge kami.");

  const hashedInput = await hashPassword(password);
  if (hashedInput !== user.passwordHash) throw new Error("Password salah.");

  const session: Session = { token: generateId("tok"), user };
  writeValue<Session | null>(SESSION_KEY, session);
  return session;
}

export async function register(name: string, email: string, password: string): Promise<Session> {
  await delay();

  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
  if (exists) throw new Error("Email sudah terdaftar. Silakan masuk.");

  const passwordHash = await hashPassword(password);
  const newUser: User = {
    id: generateId("usr"),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    phone: null,
    profileImage: null,
    role: "USER",
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveUsers([...users, newUser]);

  const session: Session = { token: generateId("tok"), user: newUser };
  writeValue<Session | null>(SESSION_KEY, session);
  return session;
}

export async function logout(): Promise<void> {
  await delay(80);
  removeValue(SESSION_KEY);
}

export async function updateCurrentUser(
  userId: string,
  patch: Partial<Pick<User, "name" | "email" | "phone" | "profileImage">>,
): Promise<User> {
  await delay();

  const users = getUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) throw new Error("Pengguna tidak ditemukan.");

  const updated: User = { ...users[index], ...patch, updatedAt: new Date().toISOString() };
  const nextUsers = [...users];
  nextUsers[index] = updated;
  saveUsers(nextUsers);

  const session = await getSession();
  if (session && session.user.id === userId) {
    writeValue<Session | null>(SESSION_KEY, { ...session, user: updated });
  }

  return updated;
}

/**
 * Mirrors backend-booking-hotel/auth-service's PATCH /users/me/password —
 * requires the current password (verified here the same way login() does),
 * distinct from resetPassword below, which requires only a valid reset
 * token (no current password) because the guest has, by definition, lost
 * it — see auth-service/internal/usecase/auth.go's doc comments for the
 * full rationale behind that asymmetry.
 */
export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  await delay();

  const users = getUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) throw new Error("Pengguna tidak ditemukan.");

  const hashedCurrent = await hashPassword(currentPassword);
  if (hashedCurrent !== users[index].passwordHash) throw new Error("Password saat ini salah.");

  const passwordHash = await hashPassword(newPassword);
  const nextUsers = [...users];
  nextUsers[index] = { ...users[index], passwordHash, updatedAt: new Date().toISOString() };
  saveUsers(nextUsers);
}

interface PasswordResetToken {
  token: string;
  userId: string;
  expiresAt: string;
  usedAt: string | null;
}

const RESET_TOKENS_COLLECTION = "password_reset_tokens";
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

function getResetTokens(): PasswordResetToken[] {
  return readCollection<PasswordResetToken>(RESET_TOKENS_COLLECTION, []);
}

/**
 * Always resolves successfully, whether or not the email matches an
 * account — revealing that difference is exactly what lets an attacker
 * enumerate which emails are registered (same reasoning as login()'s single
 * generic "Password salah" for both unknown-email and wrong-password).
 *
 * There is no real email server in this frontend mock, so the "sent" link
 * is returned directly to the caller instead of being emailed — the
 * forgot-password page shows it on-screen, clearly labeled as a
 * demo/testing convenience. The real backend (auth-service) instead
 * "sends" it via a mock email provider that logs it server-side — see
 * backend-booking-hotel/auth-service/internal/provider.
 */
export async function requestPasswordReset(email: string): Promise<{ resetLink: string | null }> {
  await delay();

  const user = getUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) return { resetLink: null };

  const token = generateId("reset");
  const record: PasswordResetToken = {
    token,
    userId: user.id,
    expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS).toISOString(),
    usedAt: null,
  };
  writeCollection(RESET_TOKENS_COLLECTION, [...getResetTokens(), record]);

  return { resetLink: `/reset-password?token=${token}` };
}

export async function resetPassword(token: string, newPassword: string): Promise<void> {
  await delay();

  const tokens = getResetTokens();
  const tokenIndex = tokens.findIndex((t) => t.token === token);
  if (tokenIndex === -1) throw new Error("Tautan reset password tidak valid.");

  const record = tokens[tokenIndex];
  if (record.usedAt || new Date(record.expiresAt) < new Date()) {
    throw new Error("Tautan reset password sudah kedaluwarsa atau sudah digunakan.");
  }

  const users = getUsers();
  const userIndex = users.findIndex((u) => u.id === record.userId);
  if (userIndex === -1) throw new Error("Pengguna tidak ditemukan.");

  const passwordHash = await hashPassword(newPassword);
  const nextUsers = [...users];
  nextUsers[userIndex] = { ...users[userIndex], passwordHash, updatedAt: new Date().toISOString() };
  saveUsers(nextUsers);

  const nextTokens = [...tokens];
  nextTokens[tokenIndex] = { ...record, usedAt: new Date().toISOString() };
  writeCollection(RESET_TOKENS_COLLECTION, nextTokens);

  // A password reset implies the account may have been compromised, so
  // every existing session is invalidated — same as the real backend.
  removeValue(SESSION_KEY);
}

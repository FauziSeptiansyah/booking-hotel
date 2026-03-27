/**
 * Tipe membership user berdasarkan total pengeluaran
 */
export type MemberTier = "SILVER" | "GOLD" | "PLATINUM";

/**
 * Menentukan tier membership berdasarkan totalSpent user
 * 
 * Rule:
 * - < 50 juta  → SILVER
 * - 50–149 juta → GOLD
 * - ≥ 150 juta → PLATINUM
 */
export function determineMemberTier(totalSpent: number): MemberTier {
  if (totalSpent >= 150_000_000) return "PLATINUM";
  if (totalSpent >= 50_000_000) return "GOLD";
  return "SILVER";
}
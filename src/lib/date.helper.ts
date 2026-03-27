/**
 * Format ISO date string menjadi format tanggal Indonesia
 * Contoh output: 14 Februari 2026
 * Digunakan untuk:
 * - Check-in
 * - Check-out
 * - CreatedAt booking
 */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
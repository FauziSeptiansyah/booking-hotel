/**
 * Format angka menjadi mata uang Rupiah (IDR)
 * Digunakan untuk:
 * - Harga room
 * - Total booking
 * - Total spent di dashboard
 */
export function formatIDRCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}
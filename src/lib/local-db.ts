// Local persistence layer — pengganti backend selama belum ada API asli.
// Kontrak fungsi (async, Promise) sengaja dibuat identik dengan pola axios/fetch
// di features/*/api/*.api.ts, supaya nanti tinggal ganti isi fungsinya ke HTTP call
// tanpa menyentuh komponen manapun.

const PREFIX = "leclat";

function storageKey(name: string): string {
  return `${PREFIX}:${name}`;
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/** Baca koleksi dari localStorage; seed sekali di percobaan pertama. */
export function readCollection<T>(name: string, seed: T[]): T[] {
  if (!isBrowser()) return seed;

  const raw = window.localStorage.getItem(storageKey(name));
  if (raw === null) {
    window.localStorage.setItem(storageKey(name), JSON.stringify(seed));
    return seed;
  }

  try {
    return JSON.parse(raw) as T[];
  } catch {
    return seed;
  }
}

export function writeCollection<T>(name: string, data: T[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(storageKey(name), JSON.stringify(data));
}

export function readValue<T>(name: string, seed: T): T {
  if (!isBrowser()) return seed;

  const raw = window.localStorage.getItem(storageKey(name));
  if (raw === null) {
    window.localStorage.setItem(storageKey(name), JSON.stringify(seed));
    return seed;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return seed;
  }
}

export function writeValue<T>(name: string, value: T): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(storageKey(name), JSON.stringify(value));
}

export function removeValue(name: string): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(storageKey(name));
}

/** Simulasikan latensi jaringan supaya UX loading state terasa nyata. */
export function delay(ms = 250): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

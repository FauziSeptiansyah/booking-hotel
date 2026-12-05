import { readCollection, delay } from "@/src/lib/local-db";
import { seedRooms } from "@/src/data/seed";
import type { Room } from "@/src/types";

const ROOMS_COLLECTION = "rooms";

function getRoomsSync(): Room[] {
  return readCollection<Room>(ROOMS_COLLECTION, seedRooms);
}

export async function getRooms(): Promise<Room[]> {
  await delay(120);
  return getRoomsSync();
}

export async function getRoomBySlug(slug: string): Promise<Room | undefined> {
  await delay(120);
  return getRoomsSync().find((room) => room.slug === slug);
}

export async function getRoomById(id: number): Promise<Room | undefined> {
  await delay(80);
  return getRoomsSync().find((room) => room.id === id);
}

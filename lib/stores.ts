import storesData from "../content/stores.json";

export type StoreType =
  | "指壓按摩"
  | "油壓按摩"
  | "足底按摩"
  | "運動按摩"
  | "泰式按摩"
  | "SPA舒壓";

export const STORE_TYPES: StoreType[] = [
  "指壓按摩",
  "油壓按摩",
  "足底按摩",
  "運動按摩",
  "泰式按摩",
  "SPA舒壓",
];

export interface Store {
  id: string;
  name: string;
  district: string;
  types: StoreType[];
  phone?: string;
  address?: string;
  services?: string;
  source?: string;
}

/**
 * Store directory seed data.
 * Only real stores verified from an actual source may be listed here.
 * The migrated site had knowledge content only and no store listings,
 * so this starts empty. Do not add invented stores.
 */
export const stores: Store[] = storesData as Store[];

export function getStore(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}

export function getDistricts(): string[] {
  return [...new Set(stores.map((s) => s.district))].sort();
}

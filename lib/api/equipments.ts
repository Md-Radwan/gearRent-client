// API-এর জন্য data access functions।
import type { Equipment, EquipmentList } from "@/lib/types"
import { notFound } from "next/navigation"
import { authFetch } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000";

// সব approved equipment (search/sort/pagination সহ) — all equipment page
export const getEquipments = async (query = ""): Promise<EquipmentList> => {
  const qs = query ? `?${query}` : "";
  const res = await fetch(`${BASE_URL}/equipments${qs}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to load equipments (status ${res.status})`);
  }
  const data = await res.json();
  // API array দিলেও page crash না হয় — তাই shape guard করা
  if (Array.isArray(data)) {
    return { items: data, total: data.length, page: 1, totalPages: 1 };
  }
  return {
    items: Array.isArray(data.items) ? data.items : [],
    total: data.total ?? 0,
    page: data.page ?? 1,
    totalPages: data.totalPages ?? 1,
  };
};

export const getEquipment = async (id: string): Promise<Equipment> => {
  const res = await fetch(`${BASE_URL}/equipment/${id}`, { cache: "no-store" });
  if (res.status === 404) notFound();
  if (!res.ok) {
    throw new Error(`Failed to load equipment (status ${res.status})`);
  }
  return res.json();
};

// export const getMyEquipment = getEquipment;
export const getMyEquipment = async (id: string): Promise<Equipment> => {
  const res = await authFetch(`${BASE_URL}/equipment/mine/${id}`);
  if (res.status === 404) notFound();
  if (!res.ok) {
    throw new Error(`Failed to load equipment (status ${res.status})`);
  }
  return res.json();
};

// export const getMyEquipments = async () => turfs
export const getMyEquipments = async (): Promise<Equipment[]> => {
  const res = await authFetch(`${BASE_URL}/equipment/mine`);
  if (!res.ok) {
    throw new Error(`Failed to load my equipments (status ${res.status})`);
  }
  const data = await res.json();
  // API array না দিলে dashboard crash হয় — তাই guard করা
  return Array.isArray(data) ? data : [];
}

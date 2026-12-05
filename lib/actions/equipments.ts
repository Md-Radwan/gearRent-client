"use server"

import type { EquipmentInput } from "@/lib/types"
import { protectedMutation } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000";

// যে response-এ message থাকে সেটাই error — form ও ActionButton দুটোই এটাই দেখে
const asResult = async (res: Response) => {
    const data = await res.json().catch(() => ({}))
    if (!res.ok && !data.message) data.message = `Request failed (status ${res.status})`
    return data as { message?: string; url?: string; insertedId?: string }
}

export const createEquipments = async (input: EquipmentInput) =>
    asResult(await protectedMutation(`${BASE_URL}/equipment`, "POST", input))

export const updateEquipment = async (id: string, data: EquipmentInput) =>
    asResult(await protectedMutation(`${BASE_URL}/equipment/${id}`, "PATCH", data))

export const setEquipmentActive = async (id: string, isActive: boolean) =>
    asResult(await protectedMutation(`${BASE_URL}/equipment/${id}/active`, "PATCH", { isActive }))

export const deleteEquipment = async (id: string) =>
    asResult(await protectedMutation(`${BASE_URL}/equipment/${id}`, "DELETE"))

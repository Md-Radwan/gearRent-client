"use server"

import type { EquipmentInput } from "@/lib/types"
import { protectedMutation } from "../core/server"

const demo = async () => ({ message: "Demo only — not saved", url: undefined as string | undefined, insertedId: undefined as string | undefined })

// export const createEquipment = async (_data: EquipmentInput) => demo()
export const updateEquipment = async (_id: string, _data: EquipmentInput) => demo()
export const setEquipmentActive = async (_id: string, _isActive: boolean) => demo()
export const deleteEquipment = async (_id: string) => demo()

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000";


export const createEquipments = async (input: EquipmentInput) => {
    const res = await protectedMutation(`${BASE_URL}/equipment`, "POST", input);
    return res.json()
}
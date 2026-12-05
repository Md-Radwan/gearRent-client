"use server"

import type { Role } from "@/lib/types"
import { protectedMutation } from "../core/server"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000";

const demo = async () => ({ message: "Demo only — not saved", url: undefined as string | undefined, insertedId: undefined as string | undefined })

export const setUserRole = async (_id: string, _role: Role) => demo()
export const setUserBlocked = async (_id: string, _isBlocked: boolean) => demo()
export const removeTurf = async (_id: string) => demo()
export const setTurfStatus = async (id: string, status: "pending" | "approved" | "rejected") => {
    const res = await protectedMutation(`${BASE_URL}/admin/equipments/${id}/status`, "PATCH", { status });
    return res.json()
}
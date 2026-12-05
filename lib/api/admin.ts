import { bookings, payments, stats, turfs, users } from "@/lib/dummy-data"
import { authFetch } from "../core/server";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:4000";


export const getAdminStats = async () => stats
export const getAllUsers = async (_query = "") => users
export const getAllBookings = async () => bookings
export const getAllPayments = async () => payments


export const getAllEquipments = async (query = "") => {
    const res = await authFetch(`${BASE_URL}/admin/equipments`);
    return res.json();
}

export type Role = "customer" | "owner" | "admin"

// GearRent-এর equipment categories — owner form ও all-equipment filter দুটোতেই এটাই ব্যবহার হয়
export const CATEGORIES = [
    "Excavator",
    "Crane",
    "Bulldozer",
    "Generator",
    "Scaffolding",
    "Power Tools",
    "Welding Machine",
    "Air Compressor",
    "Water Pump",
    "Ladder",
    "Other",
] as const

// ভাড়া কীভাবে গোনা হয়
export const RENTAL_TYPES = ["Per Hour", "Per Day", "Per Week", "Per Month"] as const
export const SLOTS = ["06:00 - 07:30", "08:00 - 09:30", "16:00 - 17:30", "18:00 - 19:30", "20:00 - 21:30"]

export type CurrentUser = {
    id: string
    name: string
    email: string
    role: Role
    image?: string | null
    phone?: string | null
    isBlocked?: boolean | null
}

export type User = {
    _id: string
    name: string
    email: string
    role: Role
    image?: string
    isBlocked?: boolean
    createdAt: string
}

export type Equipment = {
    _id: string
    name: string
    category: string
    location: string
    description: string
    image: string
    rentalPrice: number
    rentalType: string
    ownerId: string
    ownerName: string
    status: "pending" | "approved" | "rejected"
    isActive: boolean
    createdAt: string
}

export type EquipmentInput = Pick<
    Equipment,
    "name" | "category" | "location" | "description" | "image" | "rentalPrice" | "rentalType" | "isActive"
>

export type EquipmentList = { items: Equipment[]; total: number; page: number; totalPages: number }

export type Booking = {
    _id: string
    turfId: string
    turfName: string
    turfImage: string
    area: string
    price: number
    playerName: string
    playerEmail: string
    date: string
    slot: string
    phone: string
    note: string
    status: "pending" | "confirmed" | "rejected" | "cancelled" | "completed"
    paymentStatus: "unpaid" | "paid"
    createdAt: string
}

export type BookingInput = { turfId: string; date: string; slot: string; phone: string; note: string }

export type Payment = {
    _id: string
    transactionId: string
    amount: number
    currency: string
    playerName: string
    playerEmail: string
    turfName: string
    paidAt: string
}

export type AdminStats = {
    totalUsers: number
    totalTurfs: number
    pendingTurfs: number
    totalBookings: number
    revenue: number
    bySport: { sport: string; count: number }[]
}
import { PageTitle, StatCard } from "@/components/ui"
import { getOwnerBookings } from "@/lib/api/bookings"
import { getMyEquipments } from "@/lib/api/equipments"

export default async function OwnerOverview() {
    const [equipments, bookings] = await Promise.all([getMyEquipments(), getOwnerBookings()])

    return (
        <>
            <PageTitle title="Owner Dashboard" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="My Equipments" value={equipments.length} />
                <StatCard label="Approved" value={equipments.filter((e) => e.status === "approved").length} />
                <StatCard label="Pending Requests" value={bookings.filter((b) => b.status === "pending").length} />
                <StatCard label="Earnings" value={`$${bookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.price, 0)}`} />
            </div>
        </>
    )
}
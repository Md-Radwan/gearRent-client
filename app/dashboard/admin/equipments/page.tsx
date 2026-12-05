import { ActionButton } from "@/components/action-button"
import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { removeTurf, setTurfStatus } from "@/lib/actions/admin"
import { getAllEquipments } from "@/lib/api/admin"
import type { Equipment } from "@/lib/types"
import Link from "next/link"

const FILTERS = ["", "pending", "approved", "rejected"]

export default async function AdminEquipmentsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
    const { status = "" } = await searchParams
    const equipments: Equipment[] = await getAllEquipments(status ? `status=${encodeURIComponent(status)}` : "")

    return (
        <>
            <PageTitle title="Manage Equipments">
                <div className="flex gap-2">
                    {FILTERS.map((f) => (
                        <Link key={f} href={f ? `?status=${f}` : "?"} className={f === status ? "btn-primary btn-sm" : "btn-outline btn-sm"}>
                            {f || "all"}
                        </Link>
                    ))}
                </div>
            </PageTitle>
            {equipments.length === 0 ? (
                <EmptyState message="No equipments found." />
            ) : (
                <TableCard>
                    <table className="table">
                        <thead><tr><th>Equipment</th><th>Owner</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
                        <tbody>
                            {equipments.map((e) => (
                                <tr key={e._id}>
                                    <td><p className="font-semibold">{e.name}</p><p className="text-xs text-slate-500">{e.category} · {e.location}</p></td>
                                    <td>{e.ownerName}</td>
                                    <td>${e.rentalPrice}<span className="text-xs text-slate-500"> {e.rentalType.toLowerCase()}</span></td>
                                    <td><Badge value={e.status} /></td>
                                    <td>
                                        <div className="flex gap-2">
                                            {e.status !== "approved" ? (
                                                <ActionButton action={setTurfStatus.bind(null, e._id, "approved")} success="Turf approved" className="btn-primary btn-sm">Approve</ActionButton>
                                            ) : null}
                                            {e.status !== "rejected" ? (
                                                <ActionButton action={setTurfStatus.bind(null, e._id, "rejected")} success="Turf rejected" confirm={`Reject ${e.name}?`}>Reject</ActionButton>
                                            ) : null}
                                            <ActionButton action={removeTurf.bind(null, e._id)} success="Turf deleted" confirm={`Delete ${e.name}?`} className="btn-danger btn-sm">Delete</ActionButton>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </TableCard>
            )}
        </>
    )
}
import type { Equipment } from "@/lib/types"
import Link from "next/link"

export function EquipmentCard({ equipment }: { equipment: Equipment }) {
    return (
        <article className="card flex h-full flex-col overflow-hidden">
            <img src={equipment.image} alt={equipment.name} className="h-44 w-full bg-slate-200 object-cover" />
            <div className="flex flex-1 flex-col gap-1 p-4">
                <p className="text-xs font-semibold uppercase text-emerald-700">{equipment.sport}</p>
                <h3 className="font-bold text-slate-900">{equipment.name}</h3>
                <p className="text-sm text-slate-500">📍 {equipment.area}</p>
                <p className="text-sm text-slate-500">Owner: {equipment.ownerName}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                    <p className="font-bold">${equipment.pricePerSlot}<span className="text-xs font-normal text-slate-500"> / slot</span></p>
                    <Link href={`/equipments/${equipment._id}`} className="btn-primary btn-sm">View Details</Link>
                </div>
            </div>
        </article>
    )
}
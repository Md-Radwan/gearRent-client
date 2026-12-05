import { getEquipment } from "@/lib/api/equipments"
import { BookingForm } from "./booking-form"

export default async function TurfDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const turf = await getEquipment(id) // না থাকলে 404 page

    return (
        <div className="container-page grid gap-8 py-8 lg:grid-cols-[1.5fr_1fr]">
            <section>
                <img src={turf.image} alt={turf.name} className="h-80 w-full rounded-xl bg-slate-200 object-cover" />
                <p className="mt-5 text-sm font-semibold uppercase text-emerald-700">{turf.category}</p>
                <h1 className="h-title">{turf.name}</h1>
                <p className="mt-1 text-slate-500">📍 {turf.location} · Owner: {turf.ownerName}</p>
                <p className="mt-4 leading-relaxed">{turf.description}</p>
                <p className="mt-4 text-2xl font-bold">${turf.rentalPrice} <span className="text-sm font-normal text-slate-500">{turf.rentalType.toLowerCase()}</span></p>
            </section>
            <aside>
                <BookingForm turfId={turf._id} />
            </aside>
        </div>
    )
}
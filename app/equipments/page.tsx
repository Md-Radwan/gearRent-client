import { EquipmentCard } from "@/components/equipment-card"
import { EmptyState, PageTitle } from "@/components/ui"
import { getEquipments } from "@/lib/api/equipments"
import { CATEGORIES } from "@/lib/types"
import Link from "next/link"

type Params = { search?: string; category?: string; sort?: string; page?: string }

export default async function EquipmentPage({ searchParams }: { searchParams: Promise<Params> }) {
    const params = await searchParams
    const query = new URLSearchParams(params as Record<string, string>)
    const { items, total, page, totalPages } = await getEquipments(query.toString())

    const pageHref = (p: number) => {
        const next = new URLSearchParams(query)
        next.set("page", String(p))
        return `/equipments?${next}`
    }

    return (
        <div className="container-page py-8">
            <PageTitle title={`Browse Equipments (${total})`} />

            {/* সাধারণ GET form: filter URL-এ থাকে, তাই reload করলেও হারায় না */}
            <form className="card mb-6 grid gap-3 p-4 sm:grid-cols-4" key={query.toString()}>
                <input className="input" name="search" placeholder="Search name or location" defaultValue={params.search} />
                <select className="input" name="category" defaultValue={params.category || ""}>
                    <option value="">All categories</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
                <select className="input" name="sort" defaultValue={params.sort || "newest"}>
                    <option value="newest">Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                </select>
                <button className="btn-primary">Apply</button>
            </form>

            {items.length ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((equipment) => <EquipmentCard key={equipment._id} equipment={equipment} />)}
                </div>
            ) : (
                <EmptyState message="No equipments match your search.">
                    <Link href="/equipments" className="btn-outline">Clear filters</Link>
                </EmptyState>
            )}

            {totalPages > 1 ? (
                <div className="mt-8 flex justify-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <Link key={p} href={pageHref(p)} className={p === page ? "btn-primary btn-sm" : "btn-outline btn-sm"}>{p}</Link>
                    ))}
                </div>
            ) : null}
        </div>
    )
}
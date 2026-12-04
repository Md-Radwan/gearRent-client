import { TurfForm } from "@/components/turf-form"
import { PageTitle } from "@/components/ui"
import { getMyTurf } from "@/lib/api/turfs"

export default async function EditEquipmentPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const turf = await getMyTurf(id)

    return (
        <>
            <PageTitle title="Edit Equipment" />
            <TurfForm turf={turf} />
        </>
    )
}
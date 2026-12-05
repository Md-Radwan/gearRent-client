import { EquipmentForm } from "@/components/equipment-form"
import { PageTitle } from "@/components/ui"
import { getMyEquipment } from "@/lib/api/equipments"

export default async function EditEquipmentPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const equipment = await getMyEquipment(id)

    return (
        <>
            <PageTitle title="Edit Equipment" />
            <EquipmentForm equipment={equipment} />
        </>
    )
}
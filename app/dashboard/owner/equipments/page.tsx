import { ActionButton } from "@/components/action-button"
import { Badge, EmptyState, PageTitle, TableCard } from "@/components/ui"
import { deleteEquipment, setEquipmentActive } from "@/lib/actions/equipments"
import { getMyEquipments } from "@/lib/api/equipments"
import Link from "next/link"

export default async function MyEquipmentsPage() {
  const equipments = await getMyEquipments();

  return (
    <>
      <PageTitle title="My Equipments">
        <Link href="/dashboard/owner/equipments/new" className="btn-primary">
          Add Equipment
        </Link>
      </PageTitle>
      {equipments.length === 0 ? (
        <EmptyState message="You have not added any equipment." />
      ) : (
        <TableCard>
          <table className="table">
            <thead>
              <tr>
                <th>Equipment</th>
                <th>Category</th>
                <th>Price</th>
                <th>Approval</th>
                <th>Available</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {equipments.map((e) => (
                <tr key={e._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={e.image}
                        alt=""
                        className="size-12 rounded bg-slate-200 object-cover"
                      />
                      <span className="font-semibold">{e.name}</span>
                    </div>
                  </td>
                  <td>{e.category}</td>
                  <td>${e.rentalPrice}<span className="text-xs text-slate-500"> {e.rentalType.toLowerCase()}</span></td>
                  <td>
                    <Badge value={e.status} />
                  </td>
                  <td>
                    <ActionButton
                      action={setEquipmentActive.bind(null, e._id, !e.isActive)}
                      success="Availability updated"
                    >
                      {e.isActive ? "On" : "Off"}
                    </ActionButton>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/owner/equipments/${e._id}/edit`}
                        className="btn-outline btn-sm"
                      >
                        Edit
                      </Link>
                      <ActionButton
                        action={deleteEquipment.bind(null, e._id)}
                        success="Equipment deleted"
                        confirm={`Delete ${e.name}?`}
                        className="btn-danger btn-sm"
                      >
                        Delete
                      </ActionButton>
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

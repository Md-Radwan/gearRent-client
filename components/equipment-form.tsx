"use client"

// Add এবং Edit — দুটোতেই একই form
import { createEquipments, updateEquipment } from "@/lib/actions/equipments"
import { protectedMutation } from "@/lib/core/server"
import { uploadImage } from "@/lib/imgbb"
import { EquipmentInput, SPORTS, type Equipment } from "@/lib/types"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

// export const createEquipments = async (input) => {
//   const res = await fetch("http://localhost:4000/equipment", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(input),
//   })
//   return res.json()
// }




export function EquipmentForm({ equipment }: { equipment?: Equipment }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setLoading(true)

    try {
      // নতুন ছবি দিলে upload, না দিলে আগেরটাই
      const file = data.get("photo") as File
      const image = file.size ? await uploadImage(file) : equipment?.image || ""
      const input = {
        name: String(data.get("name")),
        sport: String(data.get("sport")),
        area: String(data.get("area")),
        description: String(data.get("description")),
        pricePerSlot: Number(data.get("pricePerSlot")),
        image,
      }
      const result = equipment
        ? await updateEquipment(equipment._id, input)
        : await createEquipments(input)
      console.log("create equipment", result)
      if (result.message) throw new Error(result.message)
      toast.success(
        equipment
          ? "Equipment updated. Waiting for approval again."
          : "Equipment submitted. Waiting for admin approval."
      )
      router.push("/dashboard/owner/equipments")
      router.refresh()
    } catch (err) {
      setLoading(false)
      toast.error((err as Error).message)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2"
    >
      <label>
        <span className="label">Equipment name</span>
        <input
          className="input"
          name="name"
          defaultValue={equipment?.name}
          required
        />
      </label>
      <label>
        <span className="label">Sport</span>
        <select className="input" name="sport" defaultValue={equipment?.sport}>
          {SPORTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="label">Area</span>
        <input
          className="input"
          name="area"
          defaultValue={equipment?.area}
          required
        />
      </label>
      <label>
        <span className="label">Price per slot (USD)</span>
        <input
          className="input"
          type="number"
          min="1"
          step="0.01"
          name="pricePerSlot"
          defaultValue={equipment?.pricePerSlot}
          required
        />
      </label>
      <label className="sm:col-span-2">
        <span className="label">Description</span>
        <textarea
          className="input"
          name="description"
          rows={4}
          defaultValue={equipment?.description}
          required
        />
      </label>
      <label className="sm:col-span-2">
        <span className="label">
          Photo {equipment ? "(leave empty to keep current)" : ""}
        </span>
        <input
          className="input"
          type="file"
          name="photo"
          accept="image/*"
          required={!equipment}
        />
      </label>
      <button className="btn-primary sm:col-span-2" disabled={loading}>
        {loading
          ? "Saving..."
          : equipment
            ? "Update Equipment"
            : "Add Equipment"}
      </button>
    </form>
  )
}

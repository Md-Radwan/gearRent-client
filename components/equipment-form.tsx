"use client"

// Add এবং Edit — দুটোতেই একই form
import { createEquipments, updateEquipment } from "@/lib/actions/equipments"
import { uploadImage } from "@/lib/imgbb"
import { CATEGORIES, RENTAL_TYPES, type Equipment, type EquipmentInput } from "@/lib/types"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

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
      if (!image) throw new Error("Equipment image is required")

      const input: EquipmentInput = {
        name: String(data.get("name")).trim(),
        category: String(data.get("category")),
        rentalPrice: Number(data.get("rentalPrice")),
        rentalType: String(data.get("rentalType")),
        location: String(data.get("location")).trim(),
        isActive: data.get("isActive") === "available",
        description: String(data.get("description")).trim(),
        image,
      }

      if (!input.name) throw new Error("Equipment name is required")
      if (!input.location) throw new Error("Location is required")
      if (!Number.isFinite(input.rentalPrice) || input.rentalPrice <= 0)
        throw new Error("Rental price must be greater than 0")

      const result = equipment
        ? await updateEquipment(equipment._id, input)
        : await createEquipments(input)
      if (result.message) throw new Error(result.message)

      toast.success(
        equipment
          ? "Equipment updated. Waiting for approval again."
          : "Equipment submitted. Waiting for admin approval."
      )
      router.push("/dashboard/owner/equipments")
      router.refresh()
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2"
    >
      {/* Equipment Image */}
      <label className="sm:col-span-2">
        <span className="label">
          Equipment Image {equipment ? "(leave empty to keep current)" : ""}
        </span>
        <input
          className="input"
          type="file"
          name="photo"
          accept="image/*"
          required={!equipment}
        />
      </label>

      {/* Equipment Name */}
      <label>
        <span className="label">Equipment Name</span>
        <input
          className="input"
          name="name"
          defaultValue={equipment?.name}
          placeholder="e.g. Caterpillar 320 Excavator"
          required
        />
      </label>

      {/* Category */}
      <label>
        <span className="label">Category</span>
        <select className="input" name="category" defaultValue={equipment?.category || CATEGORIES[0]}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>

      {/* Rental Price */}
      <label>
        <span className="label">Rental Price (USD)</span>
        <input
          className="input"
          type="number"
          min="1"
          step="0.01"
          name="rentalPrice"
          defaultValue={equipment?.rentalPrice}
          required
        />
      </label>

      {/* Rental Type */}
      <label>
        <span className="label">Rental Type</span>
        <select className="input" name="rentalType" defaultValue={equipment?.rentalType || RENTAL_TYPES[1]}>
          {RENTAL_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      {/* Location */}
      <label>
        <span className="label">Location</span>
        <input
          className="input"
          name="location"
          defaultValue={equipment?.location}
          placeholder="e.g. Gazipur, Dhaka"
          required
        />
      </label>

      {/* Availability Status */}
      <label>
        <span className="label">Availability Status</span>
        <select
          className="input"
          name="isActive"
          defaultValue={(equipment?.isActive ?? true) ? "available" : "unavailable"}
        >
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
      </label>

      {/* Description */}
      <label className="sm:col-span-2">
        <span className="label">Description</span>
        <textarea
          className="input"
          name="description"
          rows={4}
          defaultValue={equipment?.description}
          placeholder="Condition, included attachments, delivery options..."
          required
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

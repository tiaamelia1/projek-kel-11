import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import {
  getAllRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../services/simakosApi";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [selectedType, setSelectedType] = useState("Semua Tipe");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    room_number: "",
    room_type: "Standar",
    price: "",
    facilities: "",
    status: "tersedia",
  });

  async function loadRooms() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getAllRooms();
      setRooms(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function resetForm() {
    setFormData({
      room_number: "",
      room_type: "Standar",
      price: "",
      facilities: "",
      status: "tersedia",
    });

    setEditingId(null);
    setShowForm(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formData.room_number || !formData.room_type || !formData.price) {
      alert("Nomor kamar, tipe kamar, dan harga wajib diisi.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        room_number: formData.room_number,
        room_type: formData.room_type,
        price: Number(formData.price),
        facilities: formData.facilities,
        status: formData.status,
      };

      if (editingId) {
        await updateRoom(editingId, payload);
        alert("Data kamar berhasil diperbarui.");
      } else {
        await createRoom(payload);
        alert("Data kamar berhasil ditambahkan.");
      }

      resetForm();
      loadRooms();
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(room) {
    setEditingId(room.id);
    setShowForm(true);

    setFormData({
      room_number: room.room_number || "",
      room_type: room.room_type || "Standar",
      price: room.price || "",
      facilities: room.facilities || "",
      status: room.status || "tersedia",
    });
  }

  async function handleDelete(roomId) {
    const confirmDelete = confirm("Yakin ingin menghapus kamar ini?");

    if (!confirmDelete) return;

    try {
      await deleteRoom(roomId);
      alert("Data kamar berhasil dihapus.");
      loadRooms();
    } catch (error) {
      alert(error.message);
    }
  }

  const filteredRooms =
    selectedType === "Semua Tipe"
      ? rooms
      : rooms.filter((room) => room.room_type === selectedType);

  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <PageHeader
        title="Kelola Kamar"
        rightContent={
          <div className="flex gap-3">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="h-11 w-44 border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
            >
              <option>Semua Tipe</option>
              <option>Standar</option>
              <option>Deluxe</option>
              <option>VIP</option>
            </select>

            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="h-11 bg-teal-600 px-5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              + Tambah Kamar
            </button>
          </div>
        }
      />

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="mb-5 text-lg font-semibold text-slate-800">
            {editingId ? "Edit Kamar" : "Tambah Kamar"}
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Nomor Kamar
              </label>
              <input
                name="room_number"
                value={formData.room_number}
                onChange={handleChange}
                placeholder="Contoh: A01"
                className="h-11 w-full border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Tipe Kamar
              </label>
              <select
                name="room_type"
                value={formData.room_type}
                onChange={handleChange}
                className="h-11 w-full border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
              >
                <option>Standar</option>
                <option>Deluxe</option>
                <option>VIP</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Harga
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Contoh: 500000"
                className="h-11 w-full border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="h-11 w-full border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
              >
                <option value="tersedia">Tersedia</option>
                <option value="dipesan">Dipesan</option>
                <option value="terisi">Terisi</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Fasilitas
              </label>
              <textarea
                name="facilities"
                value={formData.facilities}
                onChange={handleChange}
                placeholder="Contoh: Kasur, Lemari, WiFi, Kamar Mandi Dalam"
                rows="3"
                className="w-full border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-teal-600 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Kamar"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {loading && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
          Memuat data kamar...
        </div>
      )}

      {!loading && errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
          Gagal mengambil data kamar: {errorMessage}
        </div>
      )}

      {!loading && !errorMessage && filteredRooms.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
          Belum ada data kamar.
        </div>
      )}

      {!loading && !errorMessage && filteredRooms.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-5 py-4 font-semibold">No</th>
                <th className="px-5 py-4 font-semibold">Nomor Kamar</th>
                <th className="px-5 py-4 font-semibold">Tipe</th>
                <th className="px-5 py-4 font-semibold">Harga</th>
                <th className="px-5 py-4 font-semibold">Fasilitas</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredRooms.map((room, index) => (
                <tr key={room.id} className="border-t border-slate-100">
                  <td className="px-5 py-4 text-slate-600">{index + 1}</td>

                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {room.room_number}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {room.room_type}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    Rp {Number(room.price).toLocaleString("id-ID")}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {room.facilities || "-"}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                      {room.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(room)}
                        className="border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(room.id)}
                        className="border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
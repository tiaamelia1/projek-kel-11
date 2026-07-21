import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import {
  getAllRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  getRoomImageUrl,
} from "../services/simakosApi";

export default function ManageRoom() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [searchKeyword, setSearchKeyword] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [imageFiles, setImageFiles] = useState([null, null, null]);
  const [imagePreviews, setImagePreviews] = useState(["", "", ""]);

  const [formData, setFormData] = useState({
    room_number: "",
    room_type: "Standar",
    price: "",
    facilities: "",
    status: "tersedia",
    image_url: "",
    image_url_2: "",
    image_url_3: "",
  });

  async function loadRooms() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getAllRooms();
      setRooms(data || []);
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

  function handleImageChange(e, index) {
    const file = e.target.files[0];

    if (!file) return;

    const newFiles = [...imageFiles];
    const newPreviews = [...imagePreviews];

    newFiles[index] = file;
    newPreviews[index] = URL.createObjectURL(file);

    setImageFiles(newFiles);
    setImagePreviews(newPreviews);
  }

  function resetForm() {
    setFormData({
      room_number: "",
      room_type: "Standar",
      price: "",
      facilities: "",
      status: "tersedia",
      image_url: "",
      image_url_2: "",
      image_url_3: "",
    });

    setImageFiles([null, null, null]);
    setImagePreviews(["", "", ""]);
    setEditingId(null);
    setShowForm(false);
  }

  function handleAddClick() {
    resetForm();
    setShowForm(true);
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
      image_url: room.image_url || "",
      image_url_2: room.image_url_2 || "",
      image_url_3: room.image_url_3 || "",
    });

    setImageFiles([null, null, null]);

    setImagePreviews([
      room.image_url ? getRoomImageUrl(room.image_url) : "",
      room.image_url_2 ? getRoomImageUrl(room.image_url_2) : "",
      room.image_url_3 ? getRoomImageUrl(room.image_url_3) : "",
    ]);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formData.room_number.trim()) {
      alert("Nomor kamar wajib diisi.");
      return;
    }

    if (!formData.room_type) {
      alert("Tipe kamar wajib dipilih.");
      return;
    }

    if (!formData.price || Number(formData.price) <= 0) {
      alert("Harga kamar wajib diisi dengan benar.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        room_number: formData.room_number.trim(),
        room_type: formData.room_type,
        price: Number(formData.price),
        facilities: formData.facilities.trim(),
        status: formData.status,
        image_url: formData.image_url,
        image_url_2: formData.image_url_2,
        image_url_3: formData.image_url_3,
      };

      if (editingId) {
        await updateRoom(editingId, payload, imageFiles);
        alert("Data kamar berhasil diperbarui.");
      } else {
        await createRoom(payload, imageFiles);
        alert("Data kamar berhasil ditambahkan.");
      }

      resetForm();
      await loadRooms();
    } catch (error) {
      console.error("Gagal menyimpan kamar:", error);
      alert("Gagal menyimpan kamar: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(roomId) {
    const confirmDelete = window.confirm("Yakin ingin menghapus kamar ini?");

    if (!confirmDelete) return;

    try {
      const result = await deleteRoom(roomId);

      console.log("HASIL DELETE:", result);

      alert("Data kamar berhasil dihapus.");

      await loadRooms();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }
  const filteredRooms = rooms.filter((room) => {
    const keyword = searchKeyword.toLowerCase();

    return (
      room.room_number?.toLowerCase().includes(keyword) ||
      room.room_type?.toLowerCase().includes(keyword) ||
      room.status?.toLowerCase().includes(keyword)
    );
  });

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((room) => room.status === "terisi").length;
  const availableRooms = rooms.filter(
    (room) => room.status === "tersedia",
  ).length;

  const occupancy =
    totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

  if (loading) {
    return (
      <Loading
        title="Memuat Data Kamar"
        subtitle="Sedang mengambil data kamar dari Supabase."
      />
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <div className="relative">
          <PageHeader
            title="Kelola Kamar"
            subtitle="Kelola data kamar, harga sewa, gambar kamar, dan status ketersediaan kamar."
          />
        </div>
      </div>

      <div className="border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            type="text"
            placeholder="Cari nomor kamar, tipe, atau status..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 md:w-96"
          />

          <button
            type="button"
            onClick={handleAddClick}
            className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            + Tambah Kamar
          </button>
        </div>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Form Kamar
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              {editingId ? "Edit Data Kamar" : "Tambah Data Kamar"}
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Isi data kamar sesuai dengan kondisi kamar kos.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Nomor Kamar
              </label>
              <input
                type="text"
                name="room_number"
                value={formData.room_number}
                onChange={handleChange}
                placeholder="Contoh: A01"
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Tipe Kamar
              </label>
              <select
                name="room_type"
                value={formData.room_type}
                onChange={handleChange}
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
              >
                <option value="Standar">Standar</option>
                <option value="Deluxe">Deluxe</option>
                <option value="VIP">VIP</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Harga Sewa
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Contoh: 500000"
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Status Kamar
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
              >
                <option value="tersedia">Tersedia</option>
                <option value="dipesan">Dipesan</option>
                <option value="terisi">Terisi</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Fasilitas
              </label>
              <textarea
                name="facilities"
                value={formData.facilities}
                onChange={handleChange}
                placeholder="Contoh: Kasur, Lemari, WiFi, Kamar Mandi Dalam"
                rows="3"
                className="w-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Gambar Kamar
              </label>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[0, 1, 2].map((index) => (
                  <div key={index}>
                    <p className="mb-2 text-xs font-semibold text-slate-500">
                      Gambar {index + 1}
                    </p>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, index)}
                      className="w-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500"
                    />

                    {imagePreviews[index] && (
                      <img
                        src={imagePreviews[index]}
                        alt={`Preview kamar ${index + 1}`}
                        className="mt-3 h-36 w-full border border-slate-200 object-cover"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            >
              {saving
                ? "Menyimpan..."
                : editingId
                  ? "Simpan Perubahan"
                  : "Tambah Kamar"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <RoomStat
          title="Total Kamar"
          value={totalRooms}
          color="text-blue-600"
        />

        <RoomStat
          title="Kamar Terisi"
          value={occupiedRooms}
          color="text-emerald-600"
        />

        <RoomStat
          title="Kamar Kosong"
          value={availableRooms}
          color="text-amber-600"
        />

        <RoomStat
          title="Okupansi"
          value={`${occupancy}%`}
          color="text-teal-600"
        />
      </div>

      {errorMessage && (
        <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          Gagal mengambil data kamar: {errorMessage}
        </div>
      )}

      <div className="border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Data Kamar
          </p>

          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            Daftar Kamar Kos
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Menampilkan seluruh kamar yang tersedia pada kos.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[1000px] text-sm">
            <thead>
              <tr className="border-b border-teal-100 bg-teal-50 text-left text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Gambar</th>
                <th className="px-4 py-3">Kamar</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Harga</th>
                <th className="px-4 py-3">Fasilitas</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredRooms.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-4 py-8 text-center text-slate-500"
                  >
                    Belum ada data kamar.
                  </td>
                </tr>
              ) : (
                filteredRooms.map((room, index) => (
                  <RoomRow
                    key={room.id}
                    no={index + 1}
                    room={room}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RoomStat({ title, value, color }) {
  return (
    <div className="border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs text-slate-500">{title}</p>
      <h2 className={`mt-2 text-3xl font-bold ${color}`}>{value}</h2>
    </div>
  );
}

function RoomRow({ no, room, onEdit, onDelete }) {
  const statusLabel = {
    tersedia: "Kosong",
    dipesan: "Dipesan",
    terisi: "Terisi",
    maintenance: "Maintenance",
  };

  const badge =
    room.status === "terisi"
      ? "bg-emerald-100 text-emerald-700"
      : room.status === "tersedia"
        ? "bg-amber-100 text-amber-700"
        : room.status === "dipesan"
          ? "bg-blue-100 text-blue-700"
          : "bg-slate-100 text-slate-700";

  return (
    <tr className="border-b border-slate-200 hover:bg-teal-50/50">
      <td className="px-4 py-4">{no}</td>

      <td className="px-4 py-4">
        <div className="flex gap-2">
          {[room.image_url, room.image_url_2, room.image_url_3].map(
            (image, index) =>
              image ? (
                <img
                  key={index}
                  src={getRoomImageUrl(image)}
                  alt={`${room.room_number}-${index + 1}`}
                  className="h-14 w-16 border border-slate-200 object-cover"
                />
              ) : (
                <div
                  key={index}
                  className="flex h-14 w-16 items-center justify-center border border-slate-200 bg-slate-50 text-[10px] text-slate-400"
                >
                  No Image
                </div>
              ),
          )}
        </div>
      </td>

      <td className="px-4 py-4 font-semibold text-slate-900">
        {room.room_number}
      </td>

      <td className="px-4 py-4">{room.room_type}</td>

      <td className="px-4 py-4">
        Rp {Number(room.price).toLocaleString("id-ID")}
      </td>

      <td className="px-4 py-4">{room.facilities || "-"}</td>

      <td className="px-4 py-4">
        <span className={`${badge} px-3 py-1 text-xs font-semibold`}>
          {statusLabel[room.status] || room.status}
        </span>
      </td>

      <td className="px-4 py-4 text-right">
        <button
          type="button"
          onClick={() => onEdit(room)}
          className="mr-2 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(room.id)}
          className="border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
        >
          Hapus
        </button>
      </td>
    </tr>
  );
}

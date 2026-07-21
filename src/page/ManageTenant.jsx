import { useEffect, useState } from "react";
import { Users, Search, CheckCircle, Pencil, Trash2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";
import {
  getAllTenants,
  updateTenant,
  deleteTenant,
} from "../services/simakosApi";

export default function ManageTenant() {
  const [tenants, setTenants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingTenant, setEditingTenant] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
  });

  async function loadTenants() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getAllTenants();
      setTenants(data || []);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTenants();
  }, []);

  function handleEdit(tenant) {
    setEditingTenant(tenant);
    setFormData({
      full_name: tenant.full_name || "",
      phone: tenant.phone || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleCancelEdit() {
    setEditingTenant(null);
    setFormData({
      full_name: "",
      phone: "",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!editingTenant) return;

    if (!formData.full_name.trim()) {
      alert("Nama penghuni wajib diisi.");
      return;
    }

    try {
      setSaving(true);

      await updateTenant(editingTenant.id, {
        full_name: formData.full_name.trim(),
        phone: formData.phone.trim(),
      });

      alert("Data penghuni berhasil diperbarui.");
      handleCancelEdit();
      await loadTenants();
    } catch (error) {
      alert("Gagal memperbarui penghuni: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(tenant) {
    const confirmDelete = window.confirm(
      `Yakin ingin menghapus ${tenant.full_name} dari daftar penghuni kos?`
    );

    if (!confirmDelete) return;

    try {
      await deleteTenant(tenant.id, tenant.room_id);

      alert("Penghuni berhasil dihapus dari daftar penghuni kos.");
      await loadTenants();
    } catch (error) {
      alert("Gagal menghapus penghuni: " + error.message);
    }
  }

  const filteredTenants = tenants.filter((tenant) => {
    const keyword = search.toLowerCase();
    const name = tenant.full_name || "";
    const roomNumber = tenant.rooms?.room_number || "";
    const phone = tenant.phone || "";

    return (
      name.toLowerCase().includes(keyword) ||
      roomNumber.toLowerCase().includes(keyword) ||
      phone.toLowerCase().includes(keyword)
    );
  });

  if (loading) {
    return (
      <Loading
        title="Memuat Data Penghuni"
        subtitle="Sedang mengambil data penghuni kos dari Supabase."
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
            title="Kelola Penghuni"
            subtitle="Menampilkan penghuni kos yang pembayarannya sudah diterima oleh pemilik."
          />
        </div>
      </div>

      {editingTenant && (
        <form
          onSubmit={handleSubmit}
          className="border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Edit Penghuni
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              Ubah Data Penghuni
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Data kamar mengikuti hasil validasi pembayaran.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Nama Penghuni
              </label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    full_name: e.target.value,
                  }))
                }
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
                placeholder="Masukkan nama penghuni"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                No. HP
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    phone: e.target.value,
                  }))
                }
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
                placeholder="Masukkan nomor HP"
              />
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </button>

            <button
              type="button"
              onClick={handleCancelEdit}
              className="border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      <div className="border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Cari nama, kamar, atau nomor HP..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 w-full border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
            <CheckCircle size={16} />
            Data otomatis dari pembayaran diterima
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          Gagal mengambil data penghuni: {errorMessage}
        </div>
      )}

      <div className="border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Data Penghuni
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Daftar Penghuni Kos
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Hanya menampilkan user dengan role penghuni_kos.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-teal-100 bg-teal-50 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">No. Kamar</th>
                <th className="px-4 py-3">Tipe Kamar</th>
                <th className="px-4 py-3">No. HP</th>
                <th className="px-4 py-3">Status Pembayaran</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredTenants.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    Belum ada penghuni kos yang sudah divalidasi.
                  </td>
                </tr>
              ) : (
                filteredTenants.map((tenant, index) => (
                  <tr
                    key={tenant.id}
                    className="border-b border-slate-200 transition last:border-none hover:bg-teal-50/50"
                  >
                    <td className="px-4 py-4 text-slate-600">{index + 1}</td>

                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-slate-900">
                        {tenant.full_name || "Tanpa Nama"}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Penghuni aktif
                      </p>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                      {tenant.rooms?.room_number || "-"}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {tenant.rooms?.room_type || "-"}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {tenant.phone || "-"}
                    </td>

                    <td className="px-4 py-4">
                      <span className="bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                        Lunas
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleEdit(tenant)}
                        className="mr-2 inline-flex items-center gap-1 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(tenant)}
                        className="inline-flex items-center gap-1 border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 size={14} />
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
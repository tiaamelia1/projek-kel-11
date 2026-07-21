import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Upload,
  FileWarning,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";
import {
  createDamageReport,
  getMyDamageReports,
  getDamageReportPhotoUrl,
} from "../services/simakosApi";

export default function DamageReport() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [reports, setReports] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
  });

  async function loadReports() {
    try {
      setLoading(true);
      const data = await getMyDamageReports();
      setReports(data || []);
    } catch (error) {
      alert("Gagal mengambil laporan: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReports();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title || !formData.category || !formData.description) {
      alert("Judul, kategori, dan deskripsi wajib diisi.");
      return;
    }

    try {
      setSaving(true);

      await createDamageReport({
        title: formData.title,
        category: formData.category,
        description: formData.description,
        file: selectedFile,
      });

      alert("Laporan kerusakan berhasil dikirim.");

      setFormData({
        title: "",
        category: "",
        description: "",
      });
      setSelectedFile(null);

      await loadReports();
    } catch (error) {
      alert("Gagal mengirim laporan: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  const activeReports = reports.filter(
    (item) => item.status === "menunggu" || item.status === "diproses"
  ).length;

  if (loading) {
    return (
      <Loading
        title="Memuat Laporan"
        subtitle="Sedang mengambil data laporan kerusakan."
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
            title="Laporan Kerusakan"
            subtitle="Laporkan kerusakan fasilitas kamar kepada pemilik kos."
          />

          <div className="mt-6 border border-teal-100 bg-white/80 p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-orange-700">
              Status Laporan
            </p>

            <h1 className="mt-2 text-4xl font-bold text-slate-900">
              {activeReports} Aktif
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Laporan kerusakan sedang diproses oleh pemilik kos.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
              <Clock size={16} />
              Sedang Diproses
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Form Laporan
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Buat Laporan Baru
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Isi detail kerusakan agar pemilik kos dapat segera memproses.
            </p>
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Judul Laporan
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Contoh: Keran kamar mandi bocor"
              className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
            />
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Kategori Kerusakan
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
            >
              <option value="">Pilih Kategori</option>
              <option value="Kamar Mandi">Kamar Mandi</option>
              <option value="Listrik">Listrik</option>
              <option value="Furniture">Furniture</option>
              <option value="AC">AC</option>
              <option value="Air">Air</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Deskripsi
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Contoh: AC kamar tidak dingin sejak kemarin malam..."
              rows="5"
              className="w-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500"
            />
          </div>

          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Upload Foto
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              className="w-full border border-dashed border-teal-300 bg-teal-50 px-4 py-4 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
          >
            <Upload size={18} />
            {saving ? "Mengirim..." : "Kirim Laporan"}
          </button>
        </form>

        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Riwayat
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Riwayat Laporan
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Daftar laporan kerusakan yang pernah kamu kirim.
            </p>
          </div>

          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
                Belum ada laporan kerusakan.
              </div>
            ) : (
              reports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportCard({ report }) {
  const isDone = report.status === "selesai";
  const photoUrl = getDamageReportPhotoUrl(report.photo_url);

  return (
    <div className="border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-start gap-4">
        <div
          className={`p-3 ${
            isDone
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border border-amber-200 bg-amber-50 text-amber-700"
          }`}
        >
          {isDone ? <CheckCircle size={24} /> : <AlertTriangle size={24} />}
        </div>

        <div className="flex-1">
          <h3 className="font-bold text-slate-900">{report.title}</h3>

          <p className="mt-1 text-xs font-semibold text-orange-700">
            {getStatusLabel(report.status)}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {formatDate(report.created_at)}
          </p>

          {photoUrl && (
            <a
              href={photoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-blue-600"
            >
              Lihat Foto
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function getStatusLabel(status) {
  if (status === "menunggu") return "Menunggu";
  if (status === "diproses") return "Sedang Diproses";
  if (status === "selesai") return "Selesai";
  if (status === "ditolak") return "Ditolak";
  return status;
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
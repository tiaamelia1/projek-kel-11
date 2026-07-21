import { useEffect, useState } from "react";
import {
  FileWarning,
  Clock,
  CheckCircle,
  Wrench,
  Eye,
  Search,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";
import {
  getAllDamageReports,
  updateDamageReportStatus,
  getDamageReportPhotoUrl,
} from "../services/simakosApi";

export default function AdminDamageReport() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  async function loadReports() {
    try {
      setLoading(true);
      const data = await getAllDamageReports();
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

  async function handleUpdateStatus(reportId, status) {
    try {
      setProcessingId(reportId);

      await updateDamageReportStatus(reportId, status);

      alert("Status laporan berhasil diperbarui.");
      setSelectedReport(null);
      await loadReports();
    } catch (error) {
      alert("Gagal memperbarui status: " + error.message);
    } finally {
      setProcessingId(null);
    }
  }

  const filteredReports = reports.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.profiles?.full_name?.toLowerCase().includes(keyword) ||
      item.rooms?.room_number?.toLowerCase().includes(keyword) ||
      item.category?.toLowerCase().includes(keyword) ||
      item.status?.toLowerCase().includes(keyword) ||
      item.title?.toLowerCase().includes(keyword)
    );
  });

  const totalReports = reports.length;
  const waitingReports = reports.filter((item) => item.status === "menunggu").length;
  const processReports = reports.filter((item) => item.status === "diproses").length;
  const doneReports = reports.filter((item) => item.status === "selesai").length;

  if (loading) {
    return (
      <Loading
        title="Memuat Laporan Kerusakan"
        subtitle="Sedang mengambil laporan kerusakan dari penghuni."
      />
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <PageHeader
          title="Laporan Kerusakan"
          subtitle="Kelola laporan kerusakan yang dikirim oleh penghuni kos."
        />
      </div>

      <div className="border border-slate-200 bg-white p-5 shadow-sm">
        <div className="relative w-full md:w-[520px]">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Cari penghuni, kamar, kategori, atau status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none focus:border-teal-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <StatCard
          title="Total Laporan"
          value={totalReports}
          icon={<FileWarning size={24} />}
          color="text-blue-600"
        />
        <StatCard
          title="Menunggu"
          value={waitingReports}
          icon={<Clock size={24} />}
          color="text-amber-600"
        />
        <StatCard
          title="Diproses"
          value={processReports}
          icon={<Wrench size={24} />}
          color="text-blue-600"
        />
        <StatCard
          title="Selesai"
          value={doneReports}
          icon={<CheckCircle size={24} />}
          color="text-emerald-600"
        />
      </div>

      <div className="border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Data Kerusakan
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Daftar Laporan dari Penghuni
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Menampilkan laporan kerusakan yang masuk dari penghuni kos.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-teal-100 bg-teal-50 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Penghuni</th>
                <th className="px-4 py-3">Kamar</th>
                <th className="px-4 py-3">Judul</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Detail</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.length === 0 ? (
                <tr>
                  <td
                    colSpan="9"
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    Belum ada laporan kerusakan.
                  </td>
                </tr>
              ) : (
                filteredReports.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 transition last:border-none hover:bg-teal-50/50"
                  >
                    <td className="px-4 py-4">{index + 1}</td>

                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {item.profiles?.full_name || "Tanpa Nama"}
                    </td>

                    <td className="px-4 py-4 font-semibold text-slate-800">
                      {item.rooms?.room_number || "-"}
                    </td>

                    <td className="px-4 py-4">{item.title}</td>

                    <td className="px-4 py-4">{item.category}</td>

                    <td className="px-4 py-4">{formatDate(item.created_at)}</td>

                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 text-[11px] font-semibold ${getStatusStyle(
                          item.status
                        )}`}
                      >
                        {getStatusLabel(item.status)}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => setSelectedReport(item)}
                        className="inline-flex items-center gap-2 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <Eye size={15} />
                        Lihat
                      </button>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => handleUpdateStatus(item.id, "diproses")}
                        disabled={processingId === item.id}
                        className="mr-2 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-60"
                      >
                        Proses
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(item.id, "selesai")}
                        disabled={processingId === item.id}
                        className="mr-2 border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                      >
                        Selesai
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(item.id, "ditolak")}
                        disabled={processingId === item.id}
                        className="border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                      >
                        Tolak
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedReport && (
        <ReportModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
          onUpdateStatus={handleUpdateStatus}
          processingId={processingId}
        />
      )}
    </div>
  );
}

function ReportModal({ report, onClose, onUpdateStatus, processingId }) {
  const [photoUrl, setPhotoUrl] = useState("");
  const [loadingPhoto, setLoadingPhoto] = useState(true);

  useEffect(() => {
    async function loadPhoto() {
      try {
        setLoadingPhoto(true);

        if (!report?.photo_url) {
          setPhotoUrl("");
          return;
        }

        const url = await getDamageReportPhotoSignedUrl(report.photo_url);
        setPhotoUrl(url);
      } catch (error) {
        console.error("Gagal mengambil foto:", error.message);
        setPhotoUrl("");
      } finally {
        setLoadingPhoto(false);
      }
    }

    loadPhoto();
  }, [report]);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-teal-100 bg-white shadow-2xl">
        <div className="relative overflow-hidden border-b border-teal-100 bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-6">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/20"></div>

          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
                Detail Laporan Kerusakan
              </p>

              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                {report.title}
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                {report.profiles?.full_name || "Tanpa Nama"} - Kamar{" "}
                {report.rooms?.room_number || "-"}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center border border-teal-100 bg-white/80 text-xl font-bold text-slate-500 shadow-sm transition hover:bg-white hover:text-slate-900"
            >
              ×
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DetailBox
              label="Penghuni"
              value={report.profiles?.full_name || "Tanpa Nama"}
            />
            <DetailBox
              label="Nomor Kamar"
              value={report.rooms?.room_number || "-"}
            />
            <DetailBox label="Kategori" value={report.category} />
            <DetailBox label="Tanggal" value={formatDate(report.created_at)} />

            <div className="border border-slate-200 bg-slate-50 p-4 md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Status Laporan
              </p>

              <span
                className={`mt-3 inline-flex px-4 py-2 text-xs font-bold ${getStatusStyle(
                  report.status
                )}`}
              >
                {getStatusLabel(report.status)}
              </span>
            </div>
          </div>

          <div className="border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Deskripsi Kerusakan
            </p>

            <p className="mt-3 border border-slate-100 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {report.description}
            </p>
          </div>

          <div className="border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Foto Kerusakan
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Bukti foto yang dikirim oleh penghuni.
              </p>
            </div>

            {loadingPhoto ? (
              <div className="flex h-72 items-center justify-center border border-slate-200 bg-slate-50 text-sm text-slate-500">
                Memuat foto...
              </div>
            ) : photoUrl ? (
              <div className="overflow-hidden border border-teal-100 bg-slate-50">
                <img
                  src={photoUrl}
                  alt="Foto kerusakan"
                  className="h-72 w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-72 items-center justify-center border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
                Foto kerusakan tidak tersedia.
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <button
              type="button"
              onClick={() => onUpdateStatus(report.id, "diproses")}
              disabled={processingId === report.id}
              className="bg-blue-600 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              {processingId === report.id ? "Memproses..." : "Proses"}
            </button>

            <button
              type="button"
              onClick={() => onUpdateStatus(report.id, "selesai")}
              disabled={processingId === report.id}
              className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            >
              {processingId === report.id ? "Memproses..." : "Selesai"}
            </button>

            <button
              type="button"
              onClick={() => onUpdateStatus(report.id, "ditolak")}
              disabled={processingId === report.id}
              className="bg-rose-600 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-60"
            >
              {processingId === report.id ? "Memproses..." : "Tolak"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 py-2">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function DetailBox({ label, value }) {
  return (
    <div className="border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-sm font-bold text-slate-900">
        {value || "-"}
      </p>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className={`mt-2 text-3xl font-bold ${color}`}>{value}</h2>
        </div>

        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>
      </div>
    </div>
  );
}

function getStatusLabel(status) {
  if (status === "menunggu") return "Menunggu";
  if (status === "diproses") return "Diproses";
  if (status === "selesai") return "Selesai";
  if (status === "ditolak") return "Ditolak";
  return status;
}

function getStatusStyle(status) {
  if (status === "selesai") return "bg-emerald-100 text-emerald-700";
  if (status === "diproses") return "bg-blue-100 text-blue-700";
  if (status === "ditolak") return "bg-rose-100 text-rose-700";
  return "bg-amber-100 text-amber-700";
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
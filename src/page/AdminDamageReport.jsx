import {
  Search,
  FileWarning,
  Clock,
  Wrench,
  CheckCircle,
  XCircle,
  Eye,
  Image,
  User,
  Home,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

export default function AdminDamageReport() {
  const [search, setSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);

  const [reports, setReports] = useState([
    {
      id: 1,
      tenant: "Dinda Zaskia Putri",
      room: "A-001",
      title: "Keran kamar mandi bocor",
      category: "Kamar Mandi",
      date: "12 Juni 2026",
      status: "Menunggu",
      photo: "/laporan-kerusakan/kerusakan-1.jpg",
      description:
        "Keran kamar mandi bocor dan air terus menetes walaupun sudah ditutup. Mohon segera diperbaiki.",
    },
    {
      id: 2,
      tenant: "Suroyya Amanda",
      room: "A-002",
      title: "Lampu kamar mati",
      category: "Listrik",
      date: "13 Juni 2026",
      status: "Diproses",
      photo: "/laporan-kerusakan/kerusakan-2.jpg",
      description:
        "Lampu utama kamar tidak menyala sejak semalam, kemungkinan perlu diganti.",
    },
    {
      id: 3,
      tenant: "Nabila Putri",
      room: "B-001",
      title: "Lemari rusak",
      category: "Furniture",
      date: "14 Juni 2026",
      status: "Selesai",
      photo: "/laporan-kerusakan/kerusakan-3.jpg",
      description:
        "Pintu lemari sulit ditutup dan engselnya longgar. Sudah diperbaiki oleh petugas.",
    },
  ]);

  const filteredReports = reports.filter(
    (item) =>
      item.tenant.toLowerCase().includes(search.toLowerCase()) ||
      item.room.toLowerCase().includes(search.toLowerCase()) ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.status.toLowerCase().includes(search.toLowerCase()),
  );

  const updateStatus = (id, newStatus) => {
    const updatedReports = reports.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item,
    );

    setReports(updatedReports);

    if (selectedReport?.id === id) {
      setSelectedReport({
        ...selectedReport,
        status: newStatus,
      });
    }
  };

  const getStatusStyle = (status) => {
    if (status === "Selesai") {
      return "bg-emerald-50 text-emerald-700";
    }

    if (status === "Diproses") {
      return "bg-blue-50 text-blue-700";
    }

    if (status === "Ditolak") {
      return "bg-rose-50 text-rose-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  const totalReports = reports.length;
  const waitingReports = reports.filter(
    (item) => item.status === "Menunggu",
  ).length;
  const processReports = reports.filter(
    (item) => item.status === "Diproses",
  ).length;
  const doneReports = reports.filter(
    (item) => item.status === "Selesai",
  ).length;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Loading
        title="Memuat Dashboard"
        subtitle="Sedang menyiapkan informasi kamar dan pembayaran."
      />
    );
  }
  return (
   
      <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
        {/* HEADER */}
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative">
            <PageHeader
              title="Laporan Kerusakan"
              subtitle="Kelola laporan kerusakan fasilitas yang dikirim oleh penghuni kos."
            />
          </div>
        </div>

        {/* SEARCH */}
        <div className="border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 border border-slate-200 bg-slate-50 px-4 py-3 lg:w-[420px]">
            <Search size={18} className="text-slate-400" />

            <input
              type="text"
              placeholder="Cari penghuni, kamar, kategori, atau status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {/* STATISTIK */}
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

        {/* TABEL */}
        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Data Kerusakan
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Daftar Laporan dari Penghuni
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Menampilkan laporan kerusakan yang masuk dari penghuni kos.
          </p>

          <div className="mt-6 overflow-x-auto border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-teal-50 text-xs uppercase tracking-wider text-teal-700">
                <tr>
                  <th className="px-5 py-4">No</th>
                  <th className="px-5 py-4">Penghuni</th>
                  <th className="px-5 py-4">Kamar</th>
                  <th className="px-5 py-4">Judul</th>
                  <th className="px-5 py-4">Kategori</th>
                  <th className="px-5 py-4">Tanggal</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Detail</th>
                  <th className="px-5 py-4 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredReports.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-200 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">{index + 1}</td>

                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {item.tenant}
                    </td>

                    <td className="px-5 py-4 font-semibold">{item.room}</td>

                    <td className="px-5 py-4">{item.title}</td>

                    <td className="px-5 py-4">{item.category}</td>

                    <td className="px-5 py-4">{item.date}</td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 text-xs font-bold ${getStatusStyle(
                          item.status,
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedReport(item)}
                        className="inline-flex items-center gap-2 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100"
                      >
                        <Eye size={15} />
                        Lihat
                      </button>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => updateStatus(item.id, "Diproses")}
                          className="bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100"
                        >
                          Proses
                        </button>

                        <button
                          onClick={() => updateStatus(item.id, "Selesai")}
                          className="bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                        >
                          Selesai
                        </button>

                        <button
                          onClick={() => updateStatus(item.id, "Ditolak")}
                          className="bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          Tolak
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredReports.length === 0 && (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-5 py-8 text-center text-slate-500"
                    >
                      Data laporan kerusakan tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* MODAL DETAIL */}
        {selectedReport && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-lg bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Detail Laporan Kerusakan
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Laporan dari {selectedReport.tenant}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedReport(null)}
                  className="text-2xl font-bold text-slate-400 hover:text-slate-900"
                >
                  ×
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <User size={20} className="text-teal-700" />
                    <div>
                      <p className="text-xs text-slate-500">Penghuni</p>
                      <p className="text-sm font-bold text-slate-900">
                        {selectedReport.tenant}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <Home size={20} className="text-teal-700" />
                    <div>
                      <p className="text-xs text-slate-500">Kamar</p>
                      <p className="text-sm font-bold text-slate-900">
                        {selectedReport.room}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 border border-teal-100 bg-teal-50 p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="bg-white p-3 text-teal-700 shadow-sm">
                    <Image size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Foto Kerusakan
                    </p>
                    <p className="text-xs text-slate-500">
                      Dikirim tanggal {selectedReport.date}
                    </p>
                  </div>
                </div>

                <img
                  src={selectedReport.photo}
                  alt="Foto Kerusakan"
                  className="h-[280px] w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextSibling.style.display = "flex";
                  }}
                />

                <div className="hidden h-[280px] items-center justify-center bg-white text-center text-sm text-teal-700">
                  Foto kerusakan belum tersedia.
                  <br />
                  Simpan gambar di folder public/laporan-kerusakan.
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Judul</span>
                  <b className="text-right">{selectedReport.title}</b>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Kategori</span>
                  <b>{selectedReport.category}</b>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Status</span>
                  <span
                    className={`px-3 py-1 text-xs font-bold ${getStatusStyle(
                      selectedReport.status,
                    )}`}
                  >
                    {selectedReport.status}
                  </span>
                </div>

                <div>
                  <p className="mb-2 text-slate-500">Deskripsi</p>
                  <p className="border border-slate-200 bg-slate-50 p-4 leading-relaxed text-slate-700">
                    {selectedReport.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => updateStatus(selectedReport.id, "Diproses")}
                  className="flex-1 bg-blue-600 py-3 text-xs font-bold text-white hover:bg-blue-700"
                >
                  Proses
                </button>

                <button
                  onClick={() => updateStatus(selectedReport.id, "Selesai")}
                  className="flex-1 bg-emerald-600 py-3 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  Selesai
                </button>

                <button
                  onClick={() => updateStatus(selectedReport.id, "Ditolak")}
                  className="flex-1 bg-rose-600 py-3 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Tolak
                </button>
              </div>
            </div>
          </div>
        )}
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

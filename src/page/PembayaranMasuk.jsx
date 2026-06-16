import {
  Bell,
  Wallet,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  FileText,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

export default function PembayaranMasuk() {
  const [search, setSearch] = useState("");
  const [selectedPayment, setSelectedPayment] = useState(null);

  const payments = [
    {
      id: 1,
      tenant: "Dinda Zaskia Putri",
      room: "A-001",
      month: "Juni 2026",
      amount: "Rp 500.000",
      date: "12 Juni 2026",
      status: "Menunggu Konfirmasi",
      proof: "/bukti-transfer/bukti-1.jpg",
    },
    {
      id: 2,
      tenant: "Suroyya Amanda",
      room: "A-002",
      month: "Juni 2026",
      amount: "Rp 500.000",
      date: "13 Juni 2026",
      status: "Diterima",
      proof: "/bukti-transfer/bukti-2.jpg",
    },
    {
      id: 3,
      tenant: "Nabila Putri",
      room: "B-001",
      month: "Juni 2026",
      amount: "Rp 800.000",
      date: "14 Juni 2026",
      status: "Ditolak",
      proof: "/bukti-transfer/bukti-3.jpg",
    },
  ];

  const filteredPayments = payments.filter(
    (item) =>
      item.tenant.toLowerCase().includes(search.toLowerCase()) ||
      item.room.toLowerCase().includes(search.toLowerCase()) ||
      item.status.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPayment = payments.length;

  const waitingPayment = payments.filter(
    (item) => item.status === "Menunggu Konfirmasi",
  ).length;

  const acceptedPayment = payments.filter(
    (item) => item.status === "Diterima",
  ).length;

  const rejectedPayment = payments.filter(
    (item) => item.status === "Ditolak",
  ).length;

  const getStatusStyle = (status) => {
    if (status === "Diterima") {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }

    if (status === "Ditolak") {
      return "bg-rose-50 text-rose-700 border-rose-200";
    }

    return "bg-amber-50 text-amber-700 border-amber-200";
  };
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
              title="Pembayaran Masuk"
              subtitle="Kelola bukti transfer pembayaran sewa kamar dari penghuni kos."
              rightContent={
                <button className="relative border border-[#A7D9CF] bg-white p-3 text-slate-700 shadow-sm transition hover:bg-teal-50">
                  <Bell size={20} />
                  <span className="absolute -right-1 -top-1 h-3 w-3 bg-rose-500" />
                </button>
              }
            />
          </div>
        </div>

        {/* STAT CARD */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <StatCard
            title="Total Pembayaran"
            value={totalPayment}
            icon={<Wallet size={24} />}
            color="text-blue-600"
          />

          <StatCard
            title="Menunggu"
            value={waitingPayment}
            icon={<Clock size={24} />}
            color="text-amber-600"
          />

          <StatCard
            title="Diterima"
            value={acceptedPayment}
            icon={<CheckCircle size={24} />}
            color="text-emerald-600"
          />

          <StatCard
            title="Ditolak"
            value={rejectedPayment}
            icon={<XCircle size={24} />}
            color="text-rose-600"
          />
        </div>

        {/* SEARCH */}
        <div className="border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <input
              type="text"
              placeholder="Cari nama penghuni, kamar, atau status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 w-96 border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
            />

            <button className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90">
              + Tambah Pembayaran
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Data Pembayaran
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Daftar Bukti Transfer
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Menampilkan data pembayaran yang dikirim oleh penghuni kos.
            </p>
          </div>

          <div className="overflow-hidden border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-teal-100 bg-teal-50 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Nama Penghuni</th>
                  <th className="px-4 py-3">Kamar</th>
                  <th className="px-4 py-3">Bulan</th>
                  <th className="px-4 py-3">Nominal</th>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-center">Bukti</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 transition last:border-none hover:bg-teal-50/50"
                  >
                    <td className="px-4 py-4 text-slate-600">{index + 1}</td>

                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.tenant}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Penghuni aktif
                      </p>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                      {item.room}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {item.month}
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-slate-900">
                      {item.amount}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {item.date}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`border px-3 py-1 text-[11px] font-semibold ${getStatusStyle(
                          item.status,
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => setSelectedPayment(item)}
                        className="inline-flex items-center gap-2 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <Eye size={15} />
                        Lihat
                      </button>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <button className="mr-2 border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">
                        Terima
                      </button>

                      <button className="border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100">
                        Tolak
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredPayments.length === 0 && (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-5 py-8 text-center text-slate-500"
                    >
                      Data pembayaran tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* MODAL BUKTI TRANSFER */}
        {selectedPayment && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-md bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Bukti Transfer
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {selectedPayment.tenant} - Kamar {selectedPayment.room}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPayment(null)}
                  className="text-2xl font-bold text-slate-400 hover:text-slate-900"
                >
                  ×
                </button>
              </div>

              <div className="mt-5 border border-teal-100 bg-teal-50 p-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="bg-white p-3 text-teal-700 shadow-sm">
                    <FileText size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Bukti Transfer
                    </p>
                    <p className="text-xs text-slate-500">
                      Dikirim tanggal {selectedPayment.date}
                    </p>
                  </div>
                </div>

                <img
                  src={selectedPayment.proof}
                  alt="Bukti Transfer"
                  className="h-[300px] w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextSibling.style.display = "flex";
                  }}
                />

                <div className="hidden h-[300px] items-center justify-center bg-white text-center text-sm text-teal-700">
                  Gambar bukti transfer belum tersedia.
                  <br />
                  Simpan gambar di folder public/bukti-transfer.
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Bulan</span>
                  <span className="font-semibold">{selectedPayment.month}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Nominal</span>
                  <span className="font-semibold">
                    {selectedPayment.amount}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Tanggal Bayar</span>
                  <span className="font-semibold">{selectedPayment.date}</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90">
                  Terima Pembayaran
                </button>

                <button className="flex-1 bg-rose-600 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700">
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

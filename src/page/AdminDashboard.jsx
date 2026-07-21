import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);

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
      <div className="relative overflow-hidden border border-[#BFE6DE] bg-gradient-to-r from-[#CDEEE7] via-[#B7E7DE] to-[#9EDFD4] p-7 shadow-sm">
        <div className="relative">
          <PageHeader
            title="Dashboard Admin"
            subtitle="Pantau aktivitas kos, pembayaran, kamar, dan laporan penghuni."
            rightContent={
              <div className="border border-[#A7D9CF] bg-white px-4 py-2 text-xs font-semibold text-teal-700 shadow-sm">
                {new Date().toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            }
          />

          <div className="mt-6 grid grid-cols-4 gap-4">
            <StatBox
              title="Total Penghuni"
              value="24"
              note="+3 bulan ini"
              color="blue"
            />

            <StatBox
              title="Kamar Terisi"
              value="20"
              note="80% okupansi"
              color="teal"
            />

            <StatBox
              title="Kamar Kosong"
              value="4"
              note="Masih tersedia"
              color="amber"
            />

            <StatBox
              title="Pemasukan Bulan Ini"
              value="Rp 5.000.000"
              note="Pendapatan berjalan"
              color="emerald"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Transaksi
              </p>

              <h3 className="mt-1 text-lg font-semibold text-slate-900">
                Pembayaran Masuk Terbaru
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Ringkasan pembayaran penghuni kos bulan ini.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin-payment")}
              className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Lihat Semua
            </button>
          </div>

          <div className="border border-slate-200">
            <div className="grid grid-cols-4 border-b border-teal-100 bg-teal-50 px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
              <p>Penghuni</p>
              <p>Nominal</p>
              <p>Status</p>
              <p className="text-right">Aksi</p>
            </div>

            <PaymentRow
              name="Dinda"
              room="A-001"
              amount="Rp.500.000"
              status="Lunas"
              statusColor="green"
              onDetail={() => navigate("/admin-payment")}
            />

            <PaymentRow
              name="Dinda"
              room="A-001"
              amount="Rp.500.000"
              status="Belum"
              statusColor="red"
              onDetail={() => navigate("/admin-payment")}
            />

            <PaymentRow
              name="Dinda"
              room="A-001"
              amount="Rp.500.000"
              status="Lunas"
              statusColor="green"
              onDetail={() => navigate("/admin-payment")}
            />
          </div>
        </div>

        <div className="col-span-4 space-y-5">
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Okupansi
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              Status Kamar
            </h3>

            <div className="mt-5">
              <div className="mb-2 flex justify-between text-xs font-medium text-slate-600">
                <span>Kamar Terisi</span>
                <span>80%</span>
              </div>

              <div className="h-3 bg-slate-100">
                <div className="h-full w-[80%] bg-gradient-to-r from-[#0F766E] to-[#14B8A6]"></div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="border border-teal-100 bg-teal-50 p-4">
                <p className="text-xs text-slate-500">Terisi</p>
                <p className="mt-1 text-xl font-semibold text-teal-700">20</p>
              </div>

              <div className="border border-amber-100 bg-amber-50 p-4">
                <p className="text-xs text-slate-500">Kosong</p>
                <p className="mt-1 text-xl font-semibold text-amber-700">4</p>
              </div>
            </div>
          </div>

          <div className="border border-amber-200 bg-white p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-600">
              Maintenance
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              Laporan Kerusakan
            </h3>

            <div className="mt-5 border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    AC Tidak Dingin
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Kamar A-01</p>
                </div>

                <span className="bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-700">
                  Diproses
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-600">
                Laporan sedang menunggu pengecekan dan tindak lanjut admin.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin-damage-report")}
              className="mt-5 w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Lihat Semua Laporan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBox({ title, value, note, color = "teal" }) {
  const colors = {
    teal: {
      bg: "bg-teal-50",
      border: "border-teal-500",
      text: "text-teal-700",
    },
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-500",
      text: "text-blue-700",
    },
    amber: {
      bg: "bg-amber-50",
      border: "border-amber-500",
      text: "text-amber-700",
    },
    emerald: {
      bg: "bg-emerald-50",
      border: "border-emerald-500",
      text: "text-emerald-700",
    },
  };

  const style = colors[color];

  return (
    <div
      className={`${style.bg} border border-slate-200 border-l-4 ${style.border} p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}
    >
      <p className="text-xs font-medium text-slate-500">{title}</p>

      <h2 className={`mt-2 text-2xl font-semibold ${style.text}`}>
        {value}
      </h2>

      <p className="mt-1 text-xs text-slate-400">{note}</p>
    </div>
  );
}

function PaymentRow({ name, room, amount, status, statusColor, onDetail }) {
  const badgeColor =
    statusColor === "green"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-rose-100 text-rose-700";

  return (
    <div className="grid grid-cols-4 items-center border-t border-slate-200 px-4 py-3 text-sm transition hover:bg-teal-50/50">
      <div>
        <p className="text-sm font-semibold text-slate-900">{name}</p>
        <p className="mt-1 text-xs text-slate-500">{room}</p>
      </div>

      <p className="text-sm font-semibold text-slate-800">{amount}</p>

      <span
        className={`${badgeColor} w-fit px-3 py-1 text-[11px] font-semibold`}
      >
        {status}
      </span>

      <button
        type="button"
        onClick={onDetail}
        className="text-right text-xs font-semibold text-teal-700 hover:underline"
      >
        Detail
      </button>
    </div>
  );
}
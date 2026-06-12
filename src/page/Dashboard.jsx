import {
  Bell,
  Home,
  CreditCard,
  AlertTriangle,
  CalendarDays,
  Wifi,
  Snowflake,
  Bath,
  CheckCircle,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
  return (
    <MainLayout role="user">
      <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative">
            <PageHeader
              title="Dashboard Penghuni"
              subtitle="Halo, Dinda pantau kamar dan pembayaran kos kamu."
              rightContent={
                <button className="relative border border-[#A7D9CF] bg-white p-3 text-slate-700 shadow-sm transition hover:bg-teal-50">
                  <Bell size={20} />
                  <span className="absolute -right-1 -top-1 h-3 w-3 bg-rose-500"></span>
                </button>
              }
            />

            <div className="mt-6 border border-teal-100 bg-white/80 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                    Kamar Aktif
                  </p>

                  <h1 className="mt-2 text-4xl font-bold text-slate-900">
                    A-12
                  </h1>

                  <p className="mt-2 text-sm text-slate-600">
                    Deluxe Room • Rp700.000 / bulan
                  </p>
                </div>

                <div className="text-6xl opacity-80">🏠</div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Badge icon={<Wifi size={15} />} text="Wi-Fi" />
                <Badge icon={<Snowflake size={15} />} text="AC" />
                <Badge icon={<Bath size={15} />} text="KM Luar" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card title="Status Bayar" value="Lunas" color="green" />
          <Card title="Tagihan" value="Rp700.000" color="teal" />
          <Card title="Jatuh Tempo" value="5 Juni" color="blue" />
          <Card title="Laporan Aktif" value="1" color="orange" />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Informasi
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Detail Kamar
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Informasi kamar yang sedang kamu tempati.
              </p>
            </div>

            <Info icon={<Home />} label="Nomor Kamar" value="A-12" />
            <Info icon={<CreditCard />} label="Harga Bulanan" value="Rp700.000" />
            <Info icon={<CalendarDays />} label="Jatuh Tempo" value="5 Juni 2025" />
            <Info icon={<AlertTriangle />} label="Laporan Terakhir" value="Kran bocor" />
          </div>

          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Pembayaran
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Status Pembayaran
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Status pembayaran kos bulan berjalan.
              </p>
            </div>

            <div className="mb-5 border border-emerald-100 bg-emerald-50 p-5">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-3 text-emerald-700">
                  <CheckCircle size={24} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-emerald-700">
                    Lunas
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pembayaran Juni 2025 sudah diverifikasi.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-teal-100 bg-teal-50 p-5">
              <p className="text-xs font-medium text-slate-500">
                Tagihan Berikutnya
              </p>

              <h3 className="mt-2 text-2xl font-bold text-teal-700">
                Rp700.000
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Jatuh tempo 5 Juli 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function Card({ title, value, color }) {
  const colors = {
    green: "bg-emerald-50 border-emerald-300 text-emerald-700",
    teal: "bg-teal-50 border-teal-300 text-teal-700",
    blue: "bg-blue-50 border-blue-300 text-blue-700",
    orange: "bg-orange-50 border-orange-300 text-orange-700",
  };

  return (
    <div className="border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-xs font-medium text-slate-500">{title}</p>

      <h3
        className={`mt-3 inline-block border-l-4 px-4 py-2 text-sm font-semibold ${colors[color]}`}
      >
        {value}
      </h3>
    </div>
  );
}

function Badge({ icon, text }) {
  return (
    <span className="flex items-center gap-2 border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700">
      {icon}
      {text}
    </span>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>
        <span className="text-sm font-medium text-slate-500">{label}</span>
      </div>

      <b className="text-right text-sm font-semibold text-slate-900">{value}</b>
    </div>
  );
}
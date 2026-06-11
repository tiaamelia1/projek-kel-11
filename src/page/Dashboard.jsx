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
      <PageHeader
        title="Dashboard Penghuni"
        subtitle="Halo, Dinda 👋 pantau kamar dan pembayaran kos kamu"
        rightContent={
          <button className="relative bg-white p-3 rounded-2xl shadow-md hover:scale-105 transition">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full"></span>
          </button>
        }
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#8735a6] via-[#a64cc4] to-[#e0aaff] rounded-[28px] p-8 text-white shadow-xl mb-8">
        <div className="absolute right-8 top-8 text-8xl opacity-20">🏠</div>

        <p className="font-semibold text-purple-100">Kamar Aktif</p>
        <h1 className="text-5xl font-black mt-2">A-12</h1>
        <p className="mt-2 text-purple-100">
          Deluxe Room • Rp700.000 / bulan
        </p>

        <div className="flex gap-3 mt-6 flex-wrap">
          <Badge icon={<Wifi size={16} />} text="Wi-Fi" />
          <Badge icon={<Snowflake size={16} />} text="AC" />
          <Badge icon={<Bath size={16} />} text="KM Luar" />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <Card title="Status Bayar" value="Lunas" color="green" />
        <Card title="Tagihan" value="Rp700.000" color="purple" />
        <Card title="Jatuh Tempo" value="5 Juni" color="blue" />
        <Card title="Laporan Aktif" value="1" color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[26px] p-6 shadow-lg border border-purple-100">
          <h2 className="text-xl font-black mb-5">Detail Kamar</h2>

          <Info icon={<Home />} label="Nomor Kamar" value="A-12" />
          <Info icon={<CreditCard />} label="Harga Bulanan" value="Rp700.000" />
          <Info icon={<CalendarDays />} label="Jatuh Tempo" value="5 Juni 2025" />
          <Info icon={<AlertTriangle />} label="Laporan Terakhir" value="Kran bocor" />
        </div>

        <div className="bg-white rounded-[26px] p-6 shadow-lg border border-green-100">
          <h2 className="text-xl font-black mb-5">Status Pembayaran</h2>

          <div className="bg-green-50 rounded-3xl p-6 border border-green-200 mb-5">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-green-600" size={30} />
              <div>
                <h3 className="font-black text-green-700 text-xl">Lunas</h3>
                <p className="text-sm text-gray-500">
                  Pembayaran Juni 2025 sudah diverifikasi.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-3xl p-6 border border-purple-200">
            <p className="text-gray-500 font-semibold">Tagihan Berikutnya</p>
            <h3 className="text-2xl font-black text-[#8735a6] mt-2">
              Rp700.000
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Jatuh tempo 5 Juli 2025
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function Card({ title, value, color }) {
  const colors = {
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
    blue: "bg-blue-100 text-blue-700",
    orange: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="bg-white rounded-[24px] p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition">
      <p className="text-gray-400 font-semibold">{title}</p>
      <h3 className={`inline-block mt-3 px-4 py-2 rounded-2xl font-black ${colors[color]}`}>
        {value}
      </h3>
    </div>
  );
}

function Badge({ icon, text }) {
  return (
    <span className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full font-bold backdrop-blur">
      {icon}
      {text}
    </span>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="flex justify-between items-center py-4 border-b last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="bg-purple-100 text-[#8735a6] p-3 rounded-2xl">
          {icon}
        </div>
        <span className="font-bold text-gray-500">{label}</span>
      </div>

      <b className="text-right">{value}</b>
    </div>
  );
}
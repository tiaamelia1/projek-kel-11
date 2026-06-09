import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

export default function AdminDashboard({ goTo }) {
  return (
    <MainLayout role="admin" active="admin-dashboard" goTo={goTo}>
      <PageHeader
        title="Halo, Admin 👋"
        subtitle="Ringkasan informasi kos anda"
        rightContent={<p className="font-bold text-sm">Mei 2025</p>}
      />

      <div className="grid grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Penghuni" value="24" />
        <StatCard title="Kamar Terisi" value="20" />
        <StatCard title="Kamar Kosong" value="4" />
        <StatCard
          title="Pemasukan Bulan Ini"
          value="5.000.000"
          color="green"
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border-2 border-[#8735a6] rounded-xl p-5">
          <h3 className="font-black mb-5">Pembayaran Masuk Terbaru</h3>

          <PaymentRow
            name="Dinda"
            room="A-001"
            amount="Rp.500.000"
            status="Lunas"
            statusColor="green"
          />

          <PaymentRow
            name="Dinda"
            room="A-001"
            amount="Rp.500.000"
            status="Belum"
            statusColor="red"
          />

          <PaymentRow
            name="Dinda"
            room="A-001"
            amount="Rp.500.000"
            status="Lunas"
            statusColor="green"
          />

          <button className="text-green-600 font-bold text-sm mt-4 float-right">
            Lihat Semua
          </button>
        </div>

        <div className="bg-white border-2 border-[#8735a6] rounded-xl p-5">
          <h3 className="font-black mb-5">Laporan Kerusakan Terbaru</h3>

          <div className="flex items-center justify-between text-sm py-3">
            <div>
              <p className="font-bold">AC Tidak Dingin</p>
              <p className="text-gray-500 text-xs">Kamar A-01</p>
            </div>

            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-black">
              Diproses
            </span>
          </div>

          <button className="text-blue-600 font-bold text-sm mt-4 float-right">
            Lihat Semua
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

function PaymentRow({ name, room, amount, status, statusColor }) {
  const badgeColor =
    statusColor === "green"
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600";

  return (
    <div className="grid grid-cols-4 items-center gap-3 py-3 text-sm border-b border-gray-100 last:border-none">
      <div>
        <p className="font-bold">{name}</p>
        <p className="text-gray-500 text-xs">{room}</p>
      </div>

      <p className="font-bold">{amount}</p>

      <span
        className={`${badgeColor} px-3 py-1 rounded-full text-xs font-black text-center w-fit`}
      >
        {status}
      </span>

      <button className="text-green-600 font-bold text-xs text-right">
        Detail
      </button>
    </div>
  );
}
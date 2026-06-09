import { Bell } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

export default function Dashboard({ goTo }) {
  return (
    <MainLayout role="user" active="dashboard" goTo={goTo}>
      <PageHeader
        title="Halo, Dinda 👋"
        subtitle="Selamat datang kembali!"
        rightContent={<Bell />}
      />

      <div className="grid grid-cols-4 gap-5 mb-6">
        <StatCard title="Kamar Saya" value="A-12" />
        <StatCard title="Status Pembayaran" value="Lunas" color="green" />
        <StatCard title="Tagihan Bulan Ini" value="Rp.700.000" color="green" />
        <StatCard title="Laporan Aktif" value="1" color="orange" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border-2 border-[#8735a6] rounded-xl p-5">
          <h3 className="font-black mb-4">Informasi Kamar</h3>
          <InfoRow label="No. Kamar" value="A-12" />
          <InfoRow label="Tipe Kamar" value="Deluxe" />
          <InfoRow label="Harga" value="Rp.700.000 / bulan" />
          <InfoRow label="Fasilitas" value="AC, Wi-Fi, Kamar Mandi Luar" />
        </div>

        <div className="bg-white border-2 border-[#8735a6] rounded-xl p-5">
          <h3 className="font-black mb-4">Pengumuman Terbaru</h3>
          <InfoRow label="Pembersihan Rutin" value="16 Mei 2025" />
          <p className="text-gray-500 text-sm mb-4">
            Akan dilakukan pembersihan area bersama.
          </p>

          <hr className="my-3" />

          <InfoRow label="Pembayaran Bulan Juni" value="16 Mei 2025" />
          <p className="text-gray-500 text-sm">
            Pembayaran paling lambat 5 Juni 2025.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between py-2 text-sm">
      <span className="text-gray-600">{label}</span>
      <b>{value}</b>
    </div>
  );
}
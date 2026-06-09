import { Bell, FileText, Check } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";

export default function Payment({ goTo }) {
  return (
    <MainLayout role="user" active="payment" goTo={goTo}>
      <PageHeader title="Pembayaran" rightContent={<Bell />} />

      <div className="flex gap-10 border-b-2 border-gray-400 mb-7">
        <button className="pb-3 text-green-600 font-black border-b-4 border-green-600">
          Tagihan Bulan Ini
        </button>
        <button className="pb-3 text-gray-400 font-black">
          Riwayat Pembayaran
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white border border-gray-300 rounded-xl p-5">
          <h3 className="font-black mb-4">Tagihan Bulan Ini</h3>
          <InfoRow label="Bulan" value="Mei 2025" />
          <InfoRow label="Jumlah" value="Rp.700.000" />
          <div className="flex justify-between py-2 text-sm">
            <span className="text-gray-600">Status</span>
            <span className="bg-green-100 text-green-600 rounded-full px-3 py-1 font-black">
              Lunas
            </span>
          </div>
          <InfoRow label="Jatuh Tempo" value="05 Mei 2025" />
        </div>

        <div className="bg-white border border-gray-300 rounded-xl p-5">
          <h3 className="font-black mb-4">Bukti Pembayaran</h3>

          <div className="border border-gray-300 rounded-xl p-4 flex justify-between items-center mb-5">
            <div className="flex gap-3">
              <FileText />
              <div>
                <b>bukti15_mei2025.jpg</b>
                <p className="text-gray-400 text-xs">
                  Uploaded tanggal 03 Mei 2025
                </p>
              </div>
            </div>
            <Check />
          </div>

          <button className="w-full bg-green-600 text-white py-3 rounded-lg font-black">
            Upload Bukti Pembayaran
          </button>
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
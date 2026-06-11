import {
  Bell,
  FileText,
  CheckCircle,
  Upload,
  CalendarDays,
  Wallet,
  Clock,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";

export default function Payment() {
  return (
    <MainLayout role="user">
      <PageHeader
        title="Pembayaran"
        subtitle="Pantau tagihan dan upload bukti pembayaran kos"
        rightContent={
          <button className="relative bg-white p-3 rounded-2xl shadow-md">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full" />
          </button>
        }
      />

      <section className="relative overflow-hidden bg-gradient-to-r from-[#8735a6] via-[#6d28d9] to-green-500 rounded-[30px] p-8 text-white shadow-xl mb-8">
        <div className="absolute right-8 top-6 text-8xl opacity-20">💸</div>
        <p className="font-semibold text-purple-100">Tagihan Bulan Ini</p>
        <h1 className="text-5xl font-black mt-2">Rp700.000</h1>
        <p className="mt-2 text-purple-100">Status pembayaran: Lunas</p>

        <span className="inline-flex items-center gap-2 bg-white text-[#8735a6] px-5 py-2 rounded-full font-black mt-5 shadow">
          <CheckCircle size={18} />
          Sudah Diverifikasi
        </span>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[28px] p-6 shadow-lg border border-purple-200">
          <h2 className="text-xl font-black mb-5">Detail Tagihan</h2>

          <Info icon={<CalendarDays />} label="Bulan" value="Mei 2025" />
          <Info icon={<Wallet />} label="Jumlah" value="Rp700.000" />
          <Info icon={<CheckCircle />} label="Status" value="Lunas" green />
          <Info icon={<Clock />} label="Jatuh Tempo" value="05 Mei 2025" />
        </div>

        <div className="bg-white rounded-[28px] p-6 shadow-lg border border-purple-200">
          <h2 className="text-xl font-black mb-5">Bukti Pembayaran</h2>

          <div className="bg-gradient-to-r from-purple-50 to-green-50 border border-purple-200 rounded-3xl p-5 mb-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-4 items-center">
                <div className="bg-white p-4 rounded-2xl text-[#8735a6] shadow-sm">
                  <FileText size={28} />
                </div>

                <div>
                  <b>bukti15_mei2025.jpg</b>
                  <p className="text-gray-500 text-sm">
                    Uploaded tanggal 03 Mei 2025
                  </p>
                </div>
              </div>

              <CheckCircle className="text-green-600" size={30} />
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-[#8735a6] to-green-500 hover:opacity-90 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg">
            <Upload size={20} />
            Upload Bukti Pembayaran
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

function Info({ icon, label, value, green }) {
  return (
    <div className="flex justify-between items-center py-4 border-b last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-r from-[#8735a6] to-green-500 text-white p-3 rounded-2xl shadow-md">
          {icon}
        </div>
        <span className="font-bold text-gray-500">{label}</span>
      </div>

      <b className={green ? "text-green-600" : "text-gray-800"}>
        {value}
      </b>
    </div>
  );
}
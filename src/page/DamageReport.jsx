import {
  Bell,
  Camera,
  CheckCircle,
  Clock,
  Send,
  AlertTriangle,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";

export default function DamageReport() {
  return (
    <MainLayout role="user">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black">Laporan Kerusakan</h1>
          <p className="text-gray-500">Laporkan kerusakan fasilitas kos</p>
        </div>

        <button className="relative bg-white p-3 rounded-2xl shadow-md">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full" />
        </button>
      </div>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#8735a6] via-orange-500 to-orange-300 rounded-[32px] p-8 text-white shadow-xl mb-8">
        <div className="absolute right-8 top-6 text-8xl opacity-20">🛠️</div>

        <p className="font-semibold text-orange-100">Status Laporan</p>
        <h1 className="text-5xl font-black mt-2">1 Aktif</h1>
        <p className="text-orange-100 mt-2">
          Laporan kerusakan sedang diproses oleh pemilik kos
        </p>

        <div className="mt-6 inline-flex items-center gap-2 bg-white/20 px-5 py-2 rounded-full font-bold">
          <Clock size={18} />
          Sedang Diproses
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-[30px] p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-purple-100">
          <h2 className="text-xl font-black mb-5">Buat Laporan Baru</h2>

          <label className="font-bold block mb-2">Kategori Kerusakan</label>
          <select className="w-full h-14 rounded-2xl border border-gray-300 px-4 bg-gray-50 mb-5 outline-none">
            <option>Pilih Kategori</option>
            <option>AC</option>
            <option>Kran Air</option>
            <option>Listrik</option>
            <option>Kamar Mandi</option>
            <option>Lainnya</option>
          </select>

          <label className="font-bold block mb-2">Deskripsi</label>
          <textarea
            className="w-full h-32 rounded-2xl border border-gray-300 px-4 py-3 bg-gray-50 resize-none mb-5 outline-none"
            placeholder="Contoh: AC kamar tidak dingin sejak kemarin malam..."
          />

          <label className="font-bold block mb-2">Upload Foto</label>
          <div className="h-44 bg-gradient-to-br from-orange-50 to-purple-50 border-2 border-dashed border-orange-300 rounded-3xl grid place-items-center mb-5 text-[#8735a6]">
            <div className="text-center font-black">
              <Camera className="mx-auto mb-2" size={32} />
              Klik untuk upload foto
              <p className="text-xs text-gray-400 font-semibold mt-1">
                JPG, PNG, maksimal 2MB
              </p>
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-[#8735a6] to-orange-500 hover:opacity-90 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg">
            <Send size={20} />
            Kirim Laporan
          </button>
        </div>

        <div className="bg-white rounded-[30px] p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-orange-100">
          <h2 className="text-xl font-black mb-5">Riwayat Laporan</h2>

          <ReportCard
            icon={<AlertTriangle />}
            color="orange"
            title="AC Tidak Dingin"
            status="Sedang Diproses"
            date="12 Mei 2025"
          />

          <ReportCard
            icon={<CheckCircle />}
            color="green"
            title="Kran Air Bocor"
            status="Selesai"
            date="05 Mei 2025"
          />
        </div>
      </div>
    </MainLayout>
  );
}

function ReportCard({ icon, color, title, status, date }) {
  const colors = {
    orange: "bg-orange-100 text-orange-600 border-orange-200",
    green: "bg-green-100 text-green-600 border-green-200",
  };

  return (
    <div className="flex items-center gap-4 bg-gray-50 rounded-3xl p-5 mb-4 border border-gray-100 hover:shadow-md transition">
      <div className={`${colors[color]} p-3 rounded-2xl border`}>
        {icon}
      </div>

      <div>
        <h3 className="font-black">{title}</h3>
        <p
          className={
            color === "green"
              ? "text-green-600 font-bold"
              : "text-orange-600 font-bold"
          }
        >
          {status}
        </p>
        <small className="text-gray-400">{date}</small>
      </div>
    </div>
  );
}
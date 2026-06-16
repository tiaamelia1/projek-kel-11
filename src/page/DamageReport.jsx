import {
  Bell,
  Camera,
  CheckCircle,
  Clock,
  Send,
  AlertTriangle,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

export default function DamageReport() {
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
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative">
            <PageHeader
              title="Laporan Kerusakan"
              subtitle="Laporkan kerusakan fasilitas kos agar segera ditindaklanjuti."
            />

            <div className="mt-6 border border-amber-100 bg-white/80 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-700">
                    Status Laporan
                  </p>

                  <h1 className="mt-2 text-4xl font-bold text-slate-900">
                    1 Aktif
                  </h1>

                  <p className="mt-2 text-sm text-slate-600">
                    Laporan kerusakan sedang diproses oleh pemilik kos.
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
                    <Clock size={16} />
                    Sedang Diproses
                  </span>
                </div>

                <div className="text-6xl opacity-80">🛠️</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Form Laporan
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Buat Laporan Baru
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Isi detail kerusakan agar pemilik kos dapat segera memproses.
              </p>
            </div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Kategori Kerusakan
            </label>
            <select className="mb-5 h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white">
              <option>Pilih Kategori</option>
              <option>AC</option>
              <option>Kran Air</option>
              <option>Listrik</option>
              <option>Kamar Mandi</option>
              <option>Lainnya</option>
            </select>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Deskripsi
            </label>
            <textarea
              className="mb-5 h-32 w-full resize-none border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
              placeholder="Contoh: AC kamar tidak dingin sejak kemarin malam..."
            />

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Upload Foto
            </label>
            <div className="mb-5 grid h-44 place-items-center border-2 border-dashed border-teal-200 bg-teal-50 text-teal-700">
              <div className="text-center font-semibold">
                <Camera className="mx-auto mb-2" size={30} />
                Klik untuk upload foto
                <p className="mt-1 text-xs font-medium text-slate-400">
                  JPG, PNG, maksimal 2MB
                </p>
              </div>
            </div>

            <button className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90">
              <Send size={18} />
              Kirim Laporan
            </button>
          </div>

          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Riwayat
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Riwayat Laporan
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Daftar laporan kerusakan yang pernah kamu kirim.
              </p>
            </div>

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
      </div>
  
  );
}

function ReportCard({ icon, color, title, status, date }) {
  const colors = {
    orange: {
      box: "bg-amber-50 text-amber-700 border-amber-200",
      text: "text-amber-700",
    },
    green: {
      box: "bg-emerald-50 text-emerald-700 border-emerald-200",
      text: "text-emerald-700",
    },
  };

  const style = colors[color];

  return (
    <div className="mb-4 flex items-center gap-4 border border-slate-200 bg-slate-50 p-5 transition hover:border-teal-200 hover:bg-teal-50/40">
      <div className={`${style.box} border p-3`}>{icon}</div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className={`mt-1 text-xs font-semibold ${style.text}`}>{status}</p>
        <small className="text-xs text-slate-400">{date}</small>
      </div>
    </div>
  );
}

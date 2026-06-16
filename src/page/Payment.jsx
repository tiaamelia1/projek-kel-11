import { useEffect, useState } from "react";
import Loading from "../components/Loading";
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
              title="Pembayaran"
              subtitle="Pantau tagihan dan upload bukti pembayaran kos."
              
            />

            <div className="mt-6 border border-teal-100 bg-white/80 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                    Tagihan Bulan Ini
                  </p>

                  <h1 className="mt-2 text-4xl font-bold text-slate-900">
                    Rp700.000
                  </h1>

                  <p className="mt-2 text-sm text-slate-600">
                    Status pembayaran: Lunas
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle size={16} />
                    Sudah Diverifikasi
                  </span>
                </div>

                <div className="text-6xl opacity-80">💸</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Tagihan
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Detail Tagihan
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Informasi tagihan pembayaran kos bulan ini.
              </p>
            </div>

            <Info icon={<CalendarDays />} label="Bulan" value="Mei 2025" />
            <Info icon={<Wallet />} label="Jumlah" value="Rp700.000" />
            <Info icon={<CheckCircle />} label="Status" value="Lunas" green />
            <Info icon={<Clock />} label="Jatuh Tempo" value="05 Mei 2025" />
          </div>

          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Upload
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Bukti Pembayaran
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Bukti pembayaran yang telah diunggah dan diverifikasi.
              </p>
            </div>

            <div className="mb-5 border border-teal-100 bg-teal-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 text-teal-700 shadow-sm">
                    <FileText size={24} />
                  </div>

                  <div>
                    <b className="text-sm font-semibold text-slate-900">
                      bukti15_mei2025.jpg
                    </b>
                    <p className="mt-1 text-xs text-slate-500">
                      Uploaded tanggal 03 Mei 2025
                    </p>
                  </div>
                </div>

                <CheckCircle className="text-emerald-600" size={26} />
              </div>
            </div>

            <button className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90">
              <Upload size={18} />
              Upload Bukti Pembayaran
            </button>
          </div>
        </div>
      </div>
    
  );
}

function Info({ icon, label, value, green }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>
        <span className="text-sm font-medium text-slate-500">{label}</span>
      </div>

      <b
        className={
          green
            ? "text-sm font-semibold text-emerald-600"
            : "text-sm font-semibold text-slate-900"
        }
      >
        {value}
      </b>
    </div>
  );
}
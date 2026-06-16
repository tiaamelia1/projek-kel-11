import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

export default function Customers({ goTo }) {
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
              title="Kelola Penghuni"
              subtitle="Kelola data penghuni kos, kamar, nomor HP, dan status pembayaran."
            />
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="w-96">
              <input
                className="h-11 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
                placeholder="Cari nama atau kamar..."
              />
            </div>

            <button className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90">
              + Tambah Penghuni
            </button>
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Data Penghuni
            </p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              Daftar Penghuni Kos
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Menampilkan data penghuni yang terdaftar di kos.
            </p>
          </div>

          <div className="overflow-hidden border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-teal-100 bg-teal-50 text-left text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">No. Kamar</th>
                  <th className="px-4 py-3">No. HP</th>
                  <th className="px-4 py-3">Status Pembayaran</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody>
                <TenantRow no="1" name="Dinda Amelia" />
                <TenantRow no="2" name="Riska Amelia" />
                <TenantRow no="3" name="Dinda Amelia" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
  );
}

function TenantRow({ no, name }) {
  return (
    <tr className="border-b border-slate-200 transition last:border-none hover:bg-teal-50/50">
      <td className="px-4 py-4 text-sm text-slate-600">{no}</td>

      <td className="px-4 py-4">
        <p className="text-sm font-semibold text-slate-900">{name}</p>
        <p className="mt-1 text-xs text-slate-500">Penghuni aktif</p>
      </td>

      <td className="px-4 py-4 text-sm font-semibold text-slate-800">A-001</td>

      <td className="px-4 py-4 text-sm text-slate-600">0812345678</td>

      <td className="px-4 py-4">
        <span className="bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700">
          Lunas
        </span>
      </td>

      <td className="px-4 py-4 text-right">
        <button className="mr-2 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100">
          Edit
        </button>

        <button className="border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100">
          Hapus
        </button>
      </td>
    </tr>
  );
}

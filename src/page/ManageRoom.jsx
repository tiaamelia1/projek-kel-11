import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";

export default function ManageRoom() {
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
              title="Kelola Kamar"
              subtitle="Kelola data kamar, harga sewa, dan status ketersediaan kamar."
              
            />
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <input
              type="text"
              placeholder="Cari nomor kamar..."
              className="h-11 w-80 border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500"
            />

            <button className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90">
              + Tambah Kamar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <RoomStat
            title="Total Kamar"
            value="24"
            color="text-blue-600"
          />

          <RoomStat
            title="Kamar Terisi"
            value="20"
            color="text-emerald-600"
          />

          <RoomStat
            title="Kamar Kosong"
            value="4"
            color="text-amber-600"
          />

          <RoomStat
            title="Okupansi"
            value="80%"
            color="text-teal-600"
          />
        </div>

        <div className="border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Data Kamar
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              Daftar Kamar Kos
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Menampilkan seluruh kamar yang tersedia pada kos.
            </p>
          </div>

          <div className="overflow-hidden border border-slate-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-teal-100 bg-teal-50 text-left text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Kamar</th>
                  <th className="px-4 py-3">Tipe</th>
                  <th className="px-4 py-3">Harga</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody>
                <RoomRow
                  no="1"
                  room="A-001"
                  type="Standard"
                  price="Rp 500.000"
                  status="Terisi"
                />

                <RoomRow
                  no="2"
                  room="A-002"
                  type="Standard"
                  price="Rp 500.000"
                  status="Kosong"
                />

                <RoomRow
                  no="3"
                  room="B-001"
                  type="VIP"
                  price="Rp 800.000"
                  status="Terisi"
                />

                <RoomRow
                  no="4"
                  room="B-002"
                  type="VIP"
                  price="Rp 800.000"
                  status="Kosong"
                />
              </tbody>
            </table>
          </div>
        </div>
      </div>
  
  );
}

function RoomStat({ title, value, color }) {
  return (
    <div className="border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs text-slate-500">{title}</p>

      <h2 className={`mt-2 text-3xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}

function RoomRow({ no, room, type, price, status }) {
  const badge =
    status === "Terisi"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-amber-100 text-amber-700";

  return (
    <tr className="border-b border-slate-200 hover:bg-teal-50/50">
      <td className="px-4 py-4">{no}</td>

      <td className="px-4 py-4 font-semibold text-slate-900">
        {room}
      </td>

      <td className="px-4 py-4">{type}</td>

      <td className="px-4 py-4">{price}</td>

      <td className="px-4 py-4">
        <span className={`${badge} px-3 py-1 text-xs font-semibold`}>
          {status}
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
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BedDouble,
  DoorOpen,
  ShowerHead,
  Home,
  Ruler,
  MapPin,
  CheckCircle,
  XCircle,
  ClipboardList,
} from "lucide-react";

export default function RoomDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const rooms = [
    {
      id: 1,
      name: "Kamar A01",
      price: "Rp800.000",
      status: "Kosong",
      facility: "Kasur, Lemari, WiFi, Kamar Mandi Dalam",
      size: "3 x 4 meter",
      floor: "Lantai 1",
      desc: "Kamar nyaman dengan fasilitas lengkap, cocok untuk mahasiswa atau pekerja.",
    },
    {
      id: 2,
      name: "Kamar A02",
      price: "Rp900.000",
      status: "Kosong",
      facility: "AC, WiFi, Lemari, Kamar Mandi Dalam",
      size: "3 x 4 meter",
      floor: "Lantai 1",
      desc: "Kamar lebih lengkap dengan AC dan kamar mandi dalam.",
    },
    {
      id: 3,
      name: "Kamar A03",
      price: "Rp750.000",
      status: "Terisi",
      facility: "Kasur, Lemari, WiFi",
      size: "3 x 3 meter",
      floor: "Lantai 1",
      desc: "Kamar sederhana dengan harga terjangkau dan fasilitas utama.",
    },
  ];

  const room = rooms.find((item) => item.id === Number(id));

  if (!room) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-8">
        <div className="border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Kamar Tidak Ditemukan
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Data kamar yang kamu cari tidak tersedia.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            <ArrowLeft size={18} />
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  const facilities = room.facility.split(",").map((item) => item.trim());

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-8 py-8">
      {/* BUTTON KEMBALI */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-2 border border-teal-200 bg-white px-5 py-3 text-sm font-bold text-teal-700 shadow-sm transition hover:-translate-x-1 hover:bg-teal-50"
      >
        <ArrowLeft size={18} />
        Kembali ke Daftar Kamar
      </button>

      {/* HERO */}
      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
              Detail Kamar
            </p>

            <h1 className="mt-2 text-4xl font-black text-slate-900">
              {room.name}
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Informasi lengkap kamar, fasilitas, harga sewa, dan status
              ketersediaan kamar kos.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start px-4 py-2 text-sm font-bold shadow-sm md:self-center ${
              room.status === "Kosong"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {room.status === "Kosong" ? (
              <CheckCircle size={18} />
            ) : (
              <XCircle size={18} />
            )}
            {room.status}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* KIRI */}
        <div className="space-y-6 lg:col-span-8">
          {/* FOTO */}
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                  Galeri
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Foto Kamar
                </h2>
              </div>

              <div className="bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700">
                Preview Kamar
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex h-72 items-center justify-center border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700">
                <div className="text-center">
                  <BedDouble className="mx-auto mb-3" size={72} />
                  <p className="text-sm font-semibold text-slate-600">
                    Area Tempat Tidur
                  </p>
                </div>
              </div>

              <div className="grid grid-rows-2 gap-4">
                <div className="flex items-center justify-center border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700">
                  <div className="text-center">
                    <DoorOpen className="mx-auto mb-2" size={50} />
                    <p className="text-xs font-semibold text-slate-600">
                      Area Pintu / Lemari
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50 text-teal-700">
                  <div className="text-center">
                    <ShowerHead className="mx-auto mb-2" size={50} />
                    <p className="text-xs font-semibold text-slate-600">
                      Kamar Mandi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* DESKRIPSI */}
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Deskripsi
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Deskripsi Kamar
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {room.desc}
            </p>
          </div>

          {/* FASILITAS */}
          <div className="border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Fasilitas
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Fasilitas yang Tersedia
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {facilities.map((facility) => (
                <span
                  key={facility}
                  className="border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700"
                >
                  {facility}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* KANAN */}
        <div className="lg:col-span-4">
          <div className="sticky top-8 border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                  Informasi
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Informasi Kamar
                </h2>
              </div>

              <span
                className={`px-3 py-1 text-[11px] font-bold ${
                  room.status === "Kosong"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {room.status}
              </span>
            </div>

            <div className="mb-6 border border-teal-100 bg-teal-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                Harga Sewa
              </p>

              <h3 className="mt-2 text-3xl font-black text-teal-700">
                {room.price}
              </h3>

              <p className="mt-1 text-xs font-medium text-slate-500">
                per bulan
              </p>
            </div>

            <div className="space-y-4">
              <Info icon={<Home size={18} />} label="Nama Kamar" value={room.name} />
              <Info icon={<Ruler size={18} />} label="Ukuran" value={room.size} />
              <Info icon={<MapPin size={18} />} label="Lokasi" value={room.floor} />
              <Info
                icon={<ClipboardList size={18} />}
                label="Fasilitas"
                value={room.facility}
              />
            </div>

            <button
              onClick={() =>
                navigate("/register", {
                  state: {
                    roomId: room.id,
                    roomName: room.name,
                    roomPrice: room.price,
                  },
                })
              }
              disabled={room.status !== "Kosong"}
              className={`mt-7 flex w-full items-center justify-center gap-2 py-3 text-sm font-bold text-white shadow-sm transition ${
                room.status === "Kosong"
                  ? "bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:opacity-90"
                  : "cursor-not-allowed bg-slate-300"
              }`}
            >
              {room.status === "Kosong" ? (
                <>
                  <CheckCircle size={18} />
                  Pesan Kamar
                </>
              ) : (
                <>
                  <XCircle size={18} />
                  Kamar Terisi
                </>
              )}
            </button>

            <p className="mt-3 text-center text-xs text-slate-500">
              Kamu akan diarahkan ke halaman registrasi untuk melanjutkan
              pemesanan kamar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 pb-4 last:border-none">
      <div className="bg-teal-50 p-2 text-teal-700">{icon}</div>

      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
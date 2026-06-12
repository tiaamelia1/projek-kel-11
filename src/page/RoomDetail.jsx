import { useNavigate, useParams } from "react-router-dom";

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
      <div className="min-h-screen bg-[#F8FAFC] p-8">
        <p className="text-slate-700">Kamar tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 bg-white border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
      >
        ← Kembali
      </button>

      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
          Detail Kamar
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          {room.name}
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Informasi lengkap kamar, fasilitas, harga, dan status ketersediaan.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-5">
          <div className="border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              Foto Kamar
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex h-64 items-center justify-center border border-teal-100 bg-teal-50 text-7xl">
                🛏️
              </div>

              <div className="grid grid-rows-2 gap-4">
                <div className="flex items-center justify-center border border-teal-100 bg-teal-50 text-5xl">
                  🚪
                </div>

                <div className="flex items-center justify-center border border-teal-100 bg-teal-50 text-5xl">
                  🚿
                </div>
              </div>
            </div>
          </div>

          <div className="border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Deskripsi Kamar
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {room.desc}
            </p>
          </div>
        </div>

        <div className="col-span-4">
          <div className="border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Informasi Kamar
              </h2>

              <span
                className={`px-3 py-1 text-[11px] font-semibold ${
                  room.status === "Kosong"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {room.status}
              </span>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <Info label="Nama Kamar" value={room.name} />
              <Info label="Harga" value={`${room.price} / bulan`} />
              <Info label="Ukuran" value={room.size} />
              <Info label="Lokasi" value={room.floor} />
              <Info label="Fasilitas" value={room.facility} />
            </div>

            <button
              onClick={() => navigate("/login")}
              disabled={room.status !== "Kosong"}
              className={`mt-6 w-full py-3 text-xs font-semibold text-white ${
                room.status === "Kosong"
                  ? "bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:opacity-90"
                  : "bg-slate-300 cursor-not-allowed"
              }`}
            >
              {room.status === "Kosong" ? "Pesan Kamar" : "Kamar Terisi"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="border-b border-slate-100 pb-3 last:border-none">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-900">{value}</p>
    </div>
  );
}
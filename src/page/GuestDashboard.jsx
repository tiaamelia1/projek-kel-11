import { useNavigate } from "react-router-dom";

export default function GuestDashboard() {
  const navigate = useNavigate();

  const rooms = [
    {
      id: 1,
      name: "Kamar A01",
      price: "Rp800.000",
      status: "Kosong",
      facility: "Kasur, Lemari, WiFi, Kamar Mandi Dalam",
    },
    {
      id: 2,
      name: "Kamar A02",
      price: "Rp900.000",
      status: "Kosong",
      facility: "AC, WiFi, Lemari, Kamar Mandi Dalam",
    },
    {
      id: 3,
      name: "Kamar A03",
      price: "Rp750.000",
      status: "Terisi",
      facility: "Kasur, Lemari, WiFi",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <section className="px-8 py-8">
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
                SiMaKos Guest
              </p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900">
                Selamat Datang di SiMaKos
              </h1>

              <p className="mt-2 text-sm text-slate-600">
                Cari kamar kos, lihat detail fasilitas, dan lakukan pemesanan
                kamar dengan mudah.
              </p>
            </div>

            
          </div>
        </div>
      </section>

      <section className="px-8 pb-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Kamar Kos
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Daftar Kamar Tersedia
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Pilih kamar sesuai kebutuhan dan lihat detail sebelum memesan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-400 hover:shadow-md"
            >
              <div className="mb-4 flex h-40 items-center justify-center border border-teal-100 bg-teal-50 text-6xl">
                🏠
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {room.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {room.facility}
                  </p>
                </div>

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

              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">Harga sewa</p>

                <p className="mt-1 text-xl font-bold text-teal-700">
                  {room.price}
                  <span className="text-xs font-medium text-slate-500">
                    {" "}
                    / bulan
                  </span>
                </p>
              </div>

              <button
                onClick={() => navigate(`/room-detail/${room.id}`)}
                className="mt-5 w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm hover:opacity-90"
              >
                Detail
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
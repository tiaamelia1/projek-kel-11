import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, ShieldCheck, LogIn, MessageCircle } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

export default function GuestDashboard() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadRooms() {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("rooms")
        .select(
          `
id,
room_number,
room_type,
price,
facilities,
status,
image_url,
image_url_2,
image_url_3
`,
        )
        .order("room_number", { ascending: true });

      if (error) {
        throw error;
      }

      setRooms(data || []);
    } catch (error) {
      alert("Gagal mengambil data kamar: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRooms();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <header className="sticky top-0 z-50 border-b border-teal-100 bg-white px-10 py-5 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-4"
          >
            <div className="grid h-14 w-14 place-items-center bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-xl font-black text-white">
              K
            </div>

            <h1 className="text-2xl font-black text-slate-900">SiMaKos</h1>
          </button>

          <nav className="flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-teal-700"
            >
              Beranda
            </button>

            <button
              type="button"
              onClick={() => {
                const section = document.getElementById("daftar-kamar");
                section?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:text-teal-700"
            >
              Daftar Kamar
            </button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="inline-flex items-center gap-2 border border-teal-200 px-6 py-3 text-teal-700 transition hover:bg-teal-50"
            >
              <LogIn size={18} />
              Login
            </button>
          </nav>
        </div>
      </header>

      <main className="space-y-10 px-10 py-8">
        <section className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-8 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute bottom-0 right-16 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
              Simakos
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Selamat Datang di SiMaKos
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Cari kamar kos, lihat detail fasilitas, dan lakukan pemesanan
              kamar dengan mudah.
            </p>
          </div>
        </section>

        <section id="daftar-kamar">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Kamar Kos
          </p>

          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Daftar Kamar Kos
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Kamar kosong dan kamar yang sudah terisi tetap ditampilkan agar
            calon penghuni dapat melihat informasi kamar kos.
          </p>

          {loading ? (
            <div className="mt-6 border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
              Memuat data kamar...
            </div>
          ) : rooms.length === 0 ? (
            <div className="mt-6 border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
              Belum ada data kamar.
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {rooms.map((room) => (
                <GuestRoomCard
                  key={room.id}
                  room={room}
                  onDetail={() => navigate(`/room-detail/${room.id}`)}
                />
              ))}
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 gap-6 border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Tentang SiMaKos
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-900">
              Sistem Manajemen Kos yang Praktis dan Mudah Digunakan
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              SiMaKos adalah aplikasi manajemen kos yang membantu penghuni dan
              pemilik kos dalam mengelola informasi kamar, pembayaran, laporan
              kerusakan, serta notifikasi dengan lebih mudah dan teratur.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <InfoBox
              icon={<Home size={26} />}
              title="Info Kamar"
              desc="Menampilkan kamar kosong, kamar terisi, harga, dan fasilitas kos."
            />

            <InfoBox
              icon={<ShieldCheck size={26} />}
              title="Data Aman"
              desc="Data penghuni, pembayaran, dan laporan tersimpan rapi."
            />
          </div>
        </section>
      </main>

      <WhatsAppButton />
    </div>
  );
}

function GuestRoomCard({ room, onDetail }) {
  const statusText = getRoomStatusLabel(room.status);
  const isOccupied = statusText === "Terisi";
  const imageSource = getRoomImage(room);

  return (
    <div className="border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative mb-5 flex h-44 items-center justify-center overflow-hidden border border-teal-100 bg-teal-50">
        {imageSource ? (
          <img
            src={imageSource}
            alt={`Kamar ${room.room_number}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-6xl">🏠</div>
        )}

        <span
          className={`absolute right-3 top-3 px-3 py-1 text-[11px] font-bold ${
            isOccupied
              ? "bg-rose-100 text-rose-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {statusText}
        </span>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Kamar {room.room_number}
          </h3>

          <p className="mt-1 text-xs font-semibold text-teal-700">
            {room.room_type || "Tipe belum diisi"}
          </p>
        </div>
      </div>

      <p className="mt-3 min-h-[40px] text-sm text-slate-500">
        {room.facilities || "Fasilitas belum diisi"}
      </p>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">Harga Sewa</p>

        <p className="mt-1 text-2xl font-bold text-teal-700">
          Rp{Number(room.price || 0).toLocaleString("id-ID")}
          <span className="text-sm font-medium text-slate-500"> / bulan</span>
        </p>
      </div>

      <button
        type="button"
        onClick={onDetail}
        className={`mt-5 w-full py-3 text-xs font-semibold text-white shadow-sm transition ${
          isOccupied
            ? "bg-slate-500 hover:bg-slate-600"
            : "bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:opacity-90"
        }`}
      >
        {isOccupied ? "Lihat Detail Kamar" : "Detail / Pesan Kamar"}
      </button>
    </div>
  );
}

function InfoBox({ icon, title, desc }) {
  return (
    <div className="border border-slate-200 bg-slate-50 p-6">
      <div className="mb-4 inline-flex bg-teal-50 p-3 text-teal-700">
        {icon}
      </div>

      <h3 className="font-bold text-slate-900">{title}</h3>

      <p className="mt-2 text-sm text-slate-500">{desc}</p>
    </div>
  );
}

function WhatsAppButton() {
  const phoneNumber = "6281234567890";
  const message = encodeURIComponent(
    "Halo kak, saya ingin bertanya tentang kamar kos di SiMaKos.",
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:bg-[#1ebe5d]"
      title="Chat WhatsApp"
    >
      <MessageCircle size={30} />
    </a>
  );
}

function getRoomStatusLabel(status) {
  const value = String(status || "").toLowerCase();

  if (
    value === "terisi" ||
    value === "occupied" ||
    value === "isi" ||
    value === "tidak tersedia"
  ) {
    return "Terisi";
  }

  return "Kosong";
}

function getRoomImage(room) {
  const images = [room.image_url, room.image_url_2, room.image_url_3].filter(
    Boolean,
  );

  if (images.length > 0) {
    return getStorageImageUrl(images[0]);
  }

  return "";
}

function getStorageImageUrl(filePath) {
  if (!filePath) return "";

  if (filePath.startsWith("http")) {
    return filePath;
  }

  const { data } = supabase.storage.from("room-images").getPublicUrl(filePath);

  return data?.publicUrl || "";
}

import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

import {
  Home,
  ShieldCheck,
  Users,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
} from "lucide-react";

export default function GuestDashboard() {
  function InfoBox({ icon, title, desc }) {
    return (
      <div className="border border-slate-200 bg-slate-50 p-5 transition hover:border-teal-200 hover:bg-teal-50/50">
        <div className="mb-4 inline-flex bg-teal-50 p-3 text-teal-700">
          {icon}
        </div>

        <h3 className="text-sm font-bold text-slate-900">{title}</h3>

        <p className="mt-2 text-xs leading-relaxed text-slate-500">{desc}</p>
      </div>
    );
  }

  function ContactItem({ icon, title, text }) {
    return (
      <div className="flex items-start gap-4 border border-white/60 bg-white/70 p-4 shadow-sm">
        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>

        <div>
          <h4 className="text-sm font-bold text-slate-900">{title}</h4>
          <p className="mt-1 text-sm text-slate-600">{text}</p>
        </div>
      </div>
    );
  }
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
      <Header />

      <section className="px-8 py-8">
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
                SiMaKos 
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
        <div className="mb-5">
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
                <p className="text-xs text-slate-500">Harga Sewa</p>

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

      {/* TENTANG */}
      <section id="tentang" className="px-8 py-10">
        <div className="border border-slate-200 bg-white p-7 shadow-sm">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Tentang SiMaKos
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Sistem Manajemen Kos yang Praktis dan Mudah Digunakan
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                SiMaKos adalah aplikasi manajemen kos yang membantu penghuni dan
                pemilik kos dalam mengelola informasi kamar, pembayaran, laporan
                kerusakan, serta notifikasi dengan lebih mudah dan teratur.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Melalui sistem ini, calon penghuni dapat melihat kamar yang
                tersedia, penghuni dapat melakukan pembayaran dan melaporkan
                kerusakan, sedangkan admin dapat mengelola data kos secara lebih
                efisien.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoBox
                icon={<Home size={24} />}
                title="Info Kamar"
                desc="Menampilkan kamar kosong, harga, dan fasilitas kos."
              />

              <InfoBox
                icon={<ShieldCheck size={24} />}
                title="Data Aman"
                desc="Data penghuni, pembayaran, dan laporan tersimpan rapi."
              />

              <InfoBox
                icon={<Users size={24} />}
                title="Multi User"
                desc="Mendukung akses untuk guest, penghuni, dan admin."
              />

              <InfoBox
                icon={<MessageCircle size={24} />}
                title="Mudah Dipantau"
                desc="Admin dapat melihat pembayaran dan laporan secara cepat."
              />
            </div>
          </div>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="px-8 pb-10">
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
                Kontak Kami
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Butuh Informasi Kamar Kos?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Hubungi pemilik kos untuk menanyakan ketersediaan kamar,
                fasilitas, harga sewa, atau informasi lainnya seputar kos.
              </p>

              <div className="mt-6 space-y-4">
                <ContactItem
                  icon={<MapPin size={20} />}
                  title="Alamat Kos"
                  text="Jl. Melati No. 12, Medan, Sumatera Utara"
                />

                <ContactItem
                  icon={<Phone size={20} />}
                  title="Nomor HP"
                  text="0812-3456-7890"
                />

                <ContactItem
                  icon={<Mail size={20} />}
                  title="Email"
                  text="simakos@gmail.com"
                />

                <ContactItem
                  icon={<Clock size={20} />}
                  title="Jam Pelayanan"
                  text="Senin - Sabtu, 08.00 - 20.00 WIB"
                />
              </div>
            </div>

            <div className="border border-teal-100 bg-white/85 p-6 shadow-sm">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-5 inline-flex items-center justify-center bg-emerald-50 p-4 text-emerald-600">
                    <WhatsAppIcon />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900">
                    Hubungi Pemilik Kos
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Untuk menanyakan ketersediaan kamar, harga sewa, fasilitas
                    kos, atau informasi lainnya, silakan hubungi pemilik kos
                    langsung melalui WhatsApp.
                  </p>

                  <div className="mt-6 space-y-3">
                    <div className="border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Nomor WhatsApp
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-900">
                        0812-3456-7890
                      </p>
                    </div>

                    <div className="border border-emerald-100 bg-emerald-50 p-4">
                      <p className="text-sm font-semibold text-emerald-700">
                        Fast Response
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Admin kos akan membalas pesan sesuai jam pelayanan.
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href="https://wa.me/6281234567890?text=Halo%20admin%20SiMaKos%2C%20saya%20ingin%20bertanya%20tentang%20kamar%20kos."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex w-full items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  <WhatsAppIcon small />
                  Chat via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function WhatsAppIcon({ small }) {
  return (
    <svg
      width={small ? "20" : "34"}
      height={small ? "20" : "34"}
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.04 3C9.39 3 4 8.28 4 14.79c0 2.08.56 4.11 1.63 5.89L4 29l8.53-2.18a12.3 12.3 0 0 0 3.51.51C22.69 27.33 28 22.05 28 15.54S22.69 3 16.04 3Zm0 22.25c-1.12 0-2.22-.17-3.26-.52l-.47-.16-5.06 1.29 1.34-4.82-.25-.5a10.08 10.08 0 0 1-1.22-4.8c0-5.37 4.45-9.73 9.92-9.73 5.46 0 9.88 4.36 9.88 9.73 0 5.36-4.42 9.51-9.88 9.51Zm5.43-7.15c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.67.15-.2.29-.77.96-.94 1.16-.17.19-.35.22-.64.07-.3-.15-1.25-.45-2.38-1.43-.88-.77-1.47-1.72-1.64-2.01-.17-.29-.02-.45.13-.6.13-.13.3-.35.45-.52.15-.17.2-.29.3-.49.1-.19.05-.37-.02-.52-.08-.15-.67-1.58-.92-2.16-.24-.57-.49-.49-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1-1.04 2.43 0 1.43 1.07 2.82 1.22 3.01.15.19 2.1 3.13 5.09 4.39.71.3 1.26.48 1.69.61.71.22 1.36.19 1.87.12.57-.08 1.76-.7 2.01-1.38.25-.68.25-1.27.17-1.39-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

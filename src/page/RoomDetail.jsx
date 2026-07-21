import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Home,
  Bed,
  DoorOpen,
  ShowerHead,
  Ruler,
  MapPin,
  ClipboardList,
} from "lucide-react";
import {
  getRoomById,
  getRoomImageUrl,
  bookRoom,
  getCurrentUser,
  getMyProfile,
} from "../services/simakosApi";

export default function RoomDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadRoomDetail() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getRoomById(id);
      setRoom(data);
    } catch (error) {
      setErrorMessage(error.message);
      setRoom(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRoomDetail();
  }, [id]);

 async function handleBooking() {
  try {
    setBookingLoading(true);

    const user = await getCurrentUser();

    if (!user) {
      localStorage.setItem("pending_room_id", room.id);
      navigate("/register");
      return;
    }

    const profile = await getMyProfile();

    if (!profile) {
      alert("Profil akun tidak ditemukan. Silakan login ulang.");
      navigate("/login");
      return;
    }

    if (profile.role === "pemilik") {
      alert("Admin tidak bisa memesan kamar.");
      return;
    }

    if (profile.role === "penghuni_kos") {
      alert("Akun ini sudah menjadi penghuni kos.");
      navigate("/dashboard");
      return;
    }

    if (profile.role !== "calon_penghuni") {
      alert("Role akun tidak dikenali: " + profile.role);
      return;
    }

    const booking = await bookRoom(room.id);

    alert("Kamar berhasil dipesan. Silakan upload bukti pembayaran.");
    navigate(`/payment?bookingId=${booking.id}`);
  } catch (error) {
    if (error.message.includes("Auth session missing")) {
      localStorage.setItem("pending_room_id", room.id);
      navigate("/register");
      return;
    }

    alert("Gagal memesan kamar: " + error.message);
  } finally {
    setBookingLoading(false);
  }
}

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="border border-slate-200 bg-white p-6 text-slate-600 shadow-sm">
          Memuat detail kamar...
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Kamar Tidak Ditemukan
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {errorMessage || "Data kamar yang kamu cari tidak tersedia."}
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  const statusLabel = {
    tersedia: "Kosong",
    dipesan: "Dipesan",
    terisi: "Terisi",
    maintenance: "Maintenance",
  };

  const fasilitas = room.facilities
    ? room.facilities.split(",").map((item) => item.trim())
    : [];

  const roomImages = [
    room.image_url,
    room.image_url_2,
    room.image_url_3,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-8 py-8">
      <button
        onClick={() => navigate("/")}
        className="mb-6 inline-flex items-center gap-2 border border-teal-200 bg-white px-5 py-3 text-sm font-semibold text-teal-700 shadow-sm hover:bg-teal-50"
      >
        <ArrowLeft size={16} />
        Kembali ke Daftar Kamar
      </button>

      <section className="relative mb-8 overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-800">
              Detail Kamar
            </p>

            <h1 className="mt-2 text-4xl font-bold text-slate-900">
              Kamar {room.room_number}
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Informasi lengkap kamar, fasilitas, harga sewa, dan status
              ketersediaan kamar kos.
            </p>
          </div>

          <span
            className={`px-5 py-3 text-sm font-semibold shadow-sm ${
              room.status === "tersedia"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            <CheckCircle size={16} className="mr-1 inline" />
            {statusLabel[room.status] || room.status}
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                  Galeri
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Foto Kamar
                </h2>
              </div>

              <span className="bg-emerald-50 px-4 py-2 text-xs font-semibold text-teal-700">
                Preview Kamar
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {roomImages.length > 0 ? (
                roomImages.map((image, index) => (
                  <div
                    key={index}
                    className="flex h-56 items-center justify-center overflow-hidden border border-teal-100 bg-teal-50"
                  >
                    <img
                      src={getRoomImageUrl(image)}
                      alt={`Foto kamar ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))
              ) : (
                <div className="flex h-56 items-center justify-center border border-teal-100 bg-teal-50 text-center text-teal-700 md:col-span-3">
                  <div>
                    <Bed size={64} className="mx-auto mb-4" />
                    <p className="font-semibold">Foto kamar belum tersedia</p>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Deskripsi
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Deskripsi Kamar
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Kamar {room.room_number} merupakan kamar tipe {room.room_type}{" "}
              dengan fasilitas {room.facilities || "belum diisi"}.
            </p>
          </section>

          <section className="border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Fasilitas
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Fasilitas yang Tersedia
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {fasilitas.length > 0 ? (
                fasilitas.map((item, index) => (
                  <span
                    key={index}
                    className="border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  Fasilitas belum tersedia.
                </p>
              )}
            </div>
          </section>
        </div>

        <aside className="border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Informasi
              </p>

              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Informasi Kamar
              </h2>
            </div>

            <span
              className={`px-3 py-1 text-[11px] font-semibold ${
                room.status === "tersedia"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {statusLabel[room.status] || room.status}
            </span>
          </div>

          <div className="mb-5 border border-teal-100 bg-teal-50 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Harga Sewa
            </p>

            <h3 className="mt-3 text-3xl font-bold text-teal-700">
              Rp{Number(room.price).toLocaleString("id-ID")}
            </h3>

            <p className="mt-1 text-sm text-slate-500">per bulan</p>
          </div>

          <InfoRow
            icon={<Home size={18} />}
            title="Nama Kamar"
            value={`Kamar ${room.room_number}`}
          />

          <InfoRow
            icon={<Ruler size={18} />}
            title="Tipe Kamar"
            value={room.room_type}
          />

          <InfoRow
            icon={<MapPin size={18} />}
            title="Lokasi"
            value="Lantai 1"
          />

          <InfoRow
            icon={<ClipboardList size={18} />}
            title="Fasilitas"
            value={room.facilities || "-"}
          />

          {room.status === "tersedia" ? (
            <button
              onClick={handleBooking}
              disabled={bookingLoading}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-sm font-semibold text-white shadow-sm hover:opacity-90 disabled:opacity-60"
            >
              <CheckCircle size={18} />
              {bookingLoading ? "Memproses..." : "Pesan Kamar"}
            </button>
          ) : (
            <button
              disabled
              className="mt-6 w-full bg-slate-200 py-3 text-sm font-semibold text-slate-500"
            >
              Kamar Tidak Tersedia
            </button>
          )}

          <p className="mt-3 text-center text-xs text-slate-500">
            Kamu akan diarahkan untuk login/registrasi sebelum melanjutkan
            pemesanan kamar.
          </p>
        </aside>
      </div>
    </div>
  );
}

function InfoRow({ icon, title, value }) {
  return (
    <div className="flex gap-4 border-b border-slate-100 py-4">
      <div className="mt-1 text-teal-700">{icon}</div>

      <div>
        <p className="text-xs text-slate-500">{title}</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

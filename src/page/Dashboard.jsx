import { useEffect, useState } from "react";
import {
  Bell,
  Home,
  CreditCard,
  FileWarning,
  CheckCircle,
  Wifi,
  Snowflake,
  Bath,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";
import { getTenantDashboardData } from "../services/simakosApi";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [room, setRoom] = useState(null);
  const [payment, setPayment] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadDashboard() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getTenantDashboardData();

      setProfile(data.profile);
      setRoom(data.room);
      setPayment(data.payment);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <Loading
        title="Memuat Dashboard"
        subtitle="Sedang mengambil data kamar dan pembayaran penghuni."
      />
    );
  }

  if (errorMessage) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-8">
        <div className="border border-red-200 bg-red-50 p-6 text-sm text-red-600">
          Gagal memuat dashboard: {errorMessage}
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-8">
        <div className="border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Data kamar belum tersedia. Pastikan pembayaran sudah diterima oleh
          pemilik kos.
        </div>
      </div>
    );
  }

  const fasilitas = room.facilities
    ? room.facilities.split(",").map((item) => item.trim())
    : [];

  const paymentStatus =
    payment?.status === "accepted"
      ? "Lunas"
      : payment?.status === "pending"
      ? "Menunggu Konfirmasi"
      : payment?.status === "rejected"
      ? "Ditolak"
      : "Belum Upload";

  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <div className="relative">
          <PageHeader
            title="Dashboard Penghuni"
            subtitle={`Halo, ${
              profile?.full_name || "Penghuni"
            } pantau kamar dan pembayaran kos kamu.`}
            rightContent={
              <button className="relative border border-[#A7D9CF] bg-white p-3 text-slate-700 shadow-sm transition hover:bg-teal-50">
                <Bell size={20} />
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center bg-rose-500 text-[10px] font-bold text-white">
                  1
                </span>
              </button>
            }
          />

          <div className="mt-6 border border-teal-100 bg-white/80 p-6 shadow-sm">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                  Kamar Aktif
                </p>

                <h1 className="mt-2 text-4xl font-bold text-slate-900">
                  {room.room_number}
                </h1>

                <p className="mt-2 text-sm text-slate-600">
                  {room.room_type} Room · Rp
                  {Number(room.price || 0).toLocaleString("id-ID")} / bulan
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {fasilitas.includes("WiFi") && (
                    <Facility icon={<Wifi size={16} />} label="WiFi" />
                  )}

                  {(fasilitas.includes("AC") || fasilitas.includes("Ac")) && (
                    <Facility icon={<Snowflake size={16} />} label="AC" />
                  )}

                  {(fasilitas.includes("Kamar Mandi Dalam") ||
                    fasilitas.includes("Kamar Mandi") ||
                    fasilitas.includes("KM Dalam")) && (
                    <Facility icon={<Bath size={16} />} label="KM Dalam" />
                  )}

                  {fasilitas.length === 0 && (
                    <Facility icon={<Home size={16} />} label="Fasilitas belum diisi" />
                  )}
                </div>
              </div>

              <div className="text-6xl opacity-80">🏠</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <StatCard title="Status Bayar" value={paymentStatus} color="text-emerald-700" />
        <StatCard
          title="Tagihan"
          value={`Rp${Number(room.price || 0).toLocaleString("id-ID")}`}
          color="text-teal-700"
        />
        <StatCard title="Jatuh Tempo" value="5 Juni" color="text-blue-700" />
        <StatCard title="Laporan Aktif" value="1" color="text-orange-700" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Informasi
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Detail Kamar
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Informasi kamar yang sedang kamu tempati.
          </p>

          <div className="mt-6 space-y-4">
            <InfoRow
              icon={<Home size={22} />}
              label="Nomor Kamar"
              value={room.room_number}
            />

            <InfoRow
              icon={<CreditCard size={22} />}
              label="Harga Sewa"
              value={`Rp${Number(room.price || 0).toLocaleString("id-ID")}`}
            />

            <InfoRow
              icon={<FileWarning size={22} />}
              label="Fasilitas"
              value={room.facilities || "-"}
            />
          </div>
        </div>

        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Pembayaran
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Status Pembayaran
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Status pembayaran kos bulan berjalan.
          </p>

          <div className="mt-6 border border-emerald-100 bg-emerald-50 p-5">
            <div className="flex items-center gap-4">
              <div className="bg-white p-3 text-emerald-700 shadow-sm">
                <CheckCircle size={28} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-emerald-700">
                  {paymentStatus}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Pembayaran kamar {room.room_number} sedang berstatus{" "}
                  {paymentStatus}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Facility({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-2 border border-teal-100 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700">
      {icon}
      {label}
    </span>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div className="border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs text-slate-500">{title}</p>
      <h2 className={`mt-4 inline-block bg-teal-50 px-4 py-2 text-sm font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-none">
      <div className="flex items-center gap-3">
        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>
        <span className="text-sm text-slate-500">{label}</span>
      </div>

      <b className="text-sm font-semibold text-slate-900">{value}</b>
    </div>
  );
}
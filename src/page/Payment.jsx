import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Loading from "../components/Loading";
import {
  FileText,
  CheckCircle,
  Upload,
  CalendarDays,
  Wallet,
  Clock,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import {
  getBookingForPayment,
  uploadPaymentProof,
  getPaymentProofUrl,
} from "../services/simakosApi";

export default function Payment() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get("bookingId");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadPaymentData() {
    try {
      setLoading(true);
      setErrorMessage("");

      const result = await getBookingForPayment(bookingId);

      setBooking(result.booking);
      setPayment(result.payment);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPaymentData();
  }, [bookingId]);

  async function handleUpload(e) {
    e.preventDefault();

    if (!booking) {
      alert("Data booking tidak ditemukan.");
      return;
    }

    if (!selectedFile) {
      alert("Pilih file bukti pembayaran terlebih dahulu.");
      return;
    }

    try {
      setUploading(true);

      await uploadPaymentProof({
        bookingId: booking.id,
        amount: booking.rooms?.price || 0,
        file: selectedFile,
      });

      alert("Bukti pembayaran berhasil diupload. Menunggu validasi admin.");
      setSelectedFile(null);
      await loadPaymentData();
    } catch (error) {
      alert("Gagal upload bukti pembayaran: " + error.message);
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return (
      <Loading
        title="Memuat Pembayaran"
        subtitle="Sedang mengambil informasi pembayaran dari Supabase."
      />
    );
  }

  if (errorMessage) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-8">
        <div className="border border-red-200 bg-red-50 p-6 text-red-600">
          Gagal memuat pembayaran: {errorMessage}
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-8">
        <div className="border border-slate-200 bg-white p-6 text-slate-600">
          Belum ada booking kamar. Silakan pilih kamar terlebih dahulu.
        </div>
      </div>
    );
  }

  const statusText = {
    pending: "Menunggu Konfirmasi",
    accepted: "Lunas",
    rejected: "Ditolak",
  };

  const status = payment?.status || "belum_upload";
  const isAccepted = status === "accepted";
  const isPending = status === "pending";
  const isRejected = status === "rejected";

  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <div className="relative">
          <PageHeader
            title="Pembayaran"
            subtitle="Upload bukti pembayaran kamar kos."
          />

          <div className="mt-6 border border-teal-100 bg-white/80 p-6 shadow-sm">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                  Tagihan Kamar
                </p>

                <h1 className="mt-2 text-4xl font-bold text-slate-900">
                  Rp{Number(booking.rooms?.price || 0).toLocaleString("id-ID")}
                </h1>

                <p className="mt-2 text-sm text-slate-600">
                  Status pembayaran:{" "}
                  {payment ? statusText[payment.status] : "Belum Upload"}
                </p>

                {isAccepted && (
                  <span className="mt-5 inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle size={16} />
                    Sudah Diverifikasi
                  </span>
                )}

                {isPending && (
                  <span className="mt-5 inline-flex items-center gap-2 border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700">
                    <Clock size={16} />
                    Menunggu Validasi Admin
                  </span>
                )}

                {isRejected && (
                  <span className="mt-5 inline-flex items-center gap-2 border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700">
                    Bukti Ditolak, Upload Ulang
                  </span>
                )}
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
              Informasi tagihan pembayaran kamar kos.
            </p>
          </div>

          <Info
            icon={<CalendarDays />}
            label="Kamar"
            value={`Kamar ${booking.rooms?.room_number || "-"}`}
          />
          <Info
            icon={<Wallet />}
            label="Jumlah"
            value={`Rp${Number(booking.rooms?.price || 0).toLocaleString(
              "id-ID"
            )}`}
          />
          <Info
            icon={<CheckCircle />}
            label="Status"
            value={payment ? statusText[payment.status] : "Belum Upload"}
            green={isAccepted}
          />
          <Info icon={<Clock />} label="Booking" value="Menunggu pembayaran" />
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
              Upload bukti transfer agar dapat diverifikasi oleh pemilik kos.
            </p>
          </div>

          {payment?.proof_url && (
            <div className="mb-5 border border-teal-100 bg-teal-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 text-teal-700 shadow-sm">
                    <FileText size={24} />
                  </div>

                  <div>
                    <b className="text-sm font-semibold text-slate-900">
                      Bukti pembayaran sudah diupload
                    </b>
                    <p className="mt-1 text-xs text-slate-500">
                      Status: {statusText[payment.status]}
                    </p>

                    <a
                      href={getPaymentProofUrl(payment.proof_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-blue-600"
                    >
                      Lihat Bukti
                    </a>
                  </div>
                </div>

                {isAccepted && <CheckCircle className="text-emerald-600" />}
              </div>
            </div>
          )}

          {!isAccepted && (
            <form onSubmit={handleUpload}>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="mb-4 w-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-500"
              />

              <button
                type="submit"
                disabled={uploading}
                className="flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
              >
                <Upload size={18} />
                {uploading ? "Mengupload..." : "Upload Bukti Pembayaran"}
              </button>
            </form>
          )}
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
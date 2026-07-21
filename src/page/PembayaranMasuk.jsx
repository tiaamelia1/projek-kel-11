import {
  Bell,
  Wallet,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  FileText,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import {
  getIncomingPayments,
  approvePayment,
  rejectPayment,
  getPaymentProofUrl,
} from "../services/simakosApi";

export default function PembayaranMasuk() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function loadPayments() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getIncomingPayments();
      setPayments(data || []);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPayments();
  }, []);

  async function handleApprove(paymentId) {
    const confirmApprove = window.confirm(
      "Yakin ingin menerima pembayaran ini?"
    );

    if (!confirmApprove) return;

    try {
      setProcessingId(paymentId);

      await approvePayment(paymentId);

      alert("Pembayaran berhasil diterima. User sekarang menjadi penghuni kos.");
      setSelectedPayment(null);
      await loadPayments();
    } catch (error) {
      alert("Gagal menerima pembayaran: " + error.message);
    } finally {
      setProcessingId(null);
    }
  }

  async function handleReject(paymentId) {
    const confirmReject = window.confirm(
      "Yakin ingin menolak pembayaran ini?"
    );

    if (!confirmReject) return;

    try {
      setProcessingId(paymentId);

      await rejectPayment(paymentId);

      alert("Pembayaran berhasil ditolak.");
      setSelectedPayment(null);
      await loadPayments();
    } catch (error) {
      alert("Gagal menolak pembayaran: " + error.message);
    } finally {
      setProcessingId(null);
    }
  }

  const filteredPayments = payments.filter((item) => {
    const keyword = search.toLowerCase();

    const tenantName = item.profiles?.full_name || "";
    const roomNumber = item.bookings?.rooms?.room_number || "";
    const statusLabel = getStatusLabel(item.status);

    return (
      tenantName.toLowerCase().includes(keyword) ||
      roomNumber.toLowerCase().includes(keyword) ||
      statusLabel.toLowerCase().includes(keyword)
    );
  });

  const totalPayment = payments.length;
  const waitingPayment = payments.filter((item) => item.status === "pending")
    .length;
  const acceptedPayment = payments.filter((item) => item.status === "accepted")
    .length;
  const rejectedPayment = payments.filter((item) => item.status === "rejected")
    .length;

  if (loading) {
    return (
      <Loading
        title="Memuat Pembayaran Masuk"
        subtitle="Sedang mengambil data pembayaran dari Supabase."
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
            title="Pembayaran Masuk"
            subtitle="Kelola bukti transfer pembayaran sewa kamar dari calon penghuni kos."
            rightContent={
              <button className="relative border border-[#A7D9CF] bg-white p-3 text-slate-700 shadow-sm transition hover:bg-teal-50">
                <Bell size={20} />
                {waitingPayment > 0 && (
                  <span className="absolute -right-1 -top-1 h-3 w-3 bg-rose-500" />
                )}
              </button>
            }
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <StatCard
          title="Total Pembayaran"
          value={totalPayment}
          icon={<Wallet size={24} />}
          color="text-blue-600"
        />

        <StatCard
          title="Menunggu"
          value={waitingPayment}
          icon={<Clock size={24} />}
          color="text-amber-600"
        />

        <StatCard
          title="Diterima"
          value={acceptedPayment}
          icon={<CheckCircle size={24} />}
          color="text-emerald-600"
        />

        <StatCard
          title="Ditolak"
          value={rejectedPayment}
          icon={<XCircle size={24} />}
          color="text-rose-600"
        />
      </div>

      <div className="border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <input
            type="text"
            placeholder="Cari nama penghuni, kamar, atau status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-96 border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
          />
        </div>
      </div>

      {errorMessage && (
        <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          Gagal mengambil data pembayaran: {errorMessage}
        </div>
      )}

      <div className="border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Data Pembayaran
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Daftar Bukti Transfer
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Menampilkan data pembayaran yang dikirim oleh calon penghuni kos.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-teal-100 bg-teal-50 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Nama Penghuni</th>
                <th className="px-4 py-3">Kamar</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Nominal</th>
                <th className="px-4 py-3">Tanggal Upload</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Bukti</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayments.map((item, index) => {
                const tenantName = item.profiles?.full_name || "Tanpa Nama";
                const roomNumber = item.bookings?.rooms?.room_number || "-";
                const roomType = item.bookings?.rooms?.room_type || "-";
                const proofUrl = getPaymentProofUrl(item.proof_url);

                return (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 transition last:border-none hover:bg-teal-50/50"
                  >
                    <td className="px-4 py-4 text-slate-600">{index + 1}</td>

                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-slate-900">
                        {tenantName}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Calon penghuni
                      </p>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-slate-800">
                      {roomNumber}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {roomType}
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-slate-900">
                      Rp {Number(item.amount || 0).toLocaleString("id-ID")}
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {formatDate(item.created_at)}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`border px-3 py-1 text-[11px] font-semibold ${getStatusStyle(
                          item.status
                        )}`}
                      >
                        {getStatusLabel(item.status)}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => setSelectedPayment(item)}
                        className="inline-flex items-center gap-2 border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <Eye size={15} />
                        Lihat
                      </button>
                    </td>

                    <td className="px-4 py-4 text-right">
                      {item.status === "pending" ? (
                        <>
                          <button
                            onClick={() => handleApprove(item.id)}
                            disabled={processingId === item.id}
                            className="mr-2 border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                          >
                            {processingId === item.id ? "Proses..." : "Terima"}
                          </button>

                          <button
                            onClick={() => handleReject(item.id)}
                            disabled={processingId === item.id}
                            className="border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                          >
                            Tolak
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-slate-400">
                          Sudah diproses
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    Data pembayaran tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedPayment && (
        <PaymentProofModal
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
          onApprove={handleApprove}
          onReject={handleReject}
          processingId={processingId}
        />
      )}
    </div>
  );
}

function PaymentProofModal({
  payment,
  onClose,
  onApprove,
  onReject,
  processingId,
}) {
  const tenantName = payment.profiles?.full_name || "Tanpa Nama";
  const roomNumber = payment.bookings?.rooms?.room_number || "-";
  const roomType = payment.bookings?.rooms?.room_type || "-";
  const proofUrl = getPaymentProofUrl(payment.proof_url);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Bukti Transfer
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {tenantName} - Kamar {roomNumber}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-2xl font-bold text-slate-400 hover:text-slate-900"
          >
            ×
          </button>
        </div>

        <div className="mt-5 border border-teal-100 bg-teal-50 p-4">
          <div className="mb-4 flex items-center gap-3">
            <div className="bg-white p-3 text-teal-700 shadow-sm">
              <FileText size={22} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-900">
                Bukti Transfer
              </p>
              <p className="text-xs text-slate-500">
                Dikirim tanggal {formatDate(payment.created_at)}
              </p>
            </div>
          </div>

          {proofUrl ? (
            <>
              <img
                src={proofUrl}
                alt="Bukti Transfer"
                className="h-[300px] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextSibling.style.display = "flex";
                }}
              />

              <div className="hidden h-[300px] items-center justify-center bg-white text-center text-sm text-teal-700">
                Preview gambar tidak tersedia.
                <br />
                <a
                  href={proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600"
                >
                  Buka bukti pembayaran
                </a>
              </div>
            </>
          ) : (
            <div className="flex h-[300px] items-center justify-center bg-white text-center text-sm text-teal-700">
              Bukti pembayaran belum tersedia.
            </div>
          )}
        </div>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Nama</span>
            <span className="font-semibold">{tenantName}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Kamar</span>
            <span className="font-semibold">
              {roomNumber} - {roomType}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Nominal</span>
            <span className="font-semibold">
              Rp {Number(payment.amount || 0).toLocaleString("id-ID")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Status</span>
            <span className="font-semibold">{getStatusLabel(payment.status)}</span>
          </div>
        </div>

        {payment.status === "pending" && (
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => onApprove(payment.id)}
              disabled={processingId === payment.id}
              className="flex-1 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            >
              {processingId === payment.id ? "Memproses..." : "Terima Pembayaran"}
            </button>

            <button
              onClick={() => onReject(payment.id)}
              disabled={processingId === payment.id}
              className="flex-1 bg-rose-600 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-60"
            >
              Tolak
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className={`mt-2 text-3xl font-bold ${color}`}>{value}</h2>
        </div>

        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>
      </div>
    </div>
  );
}

function getStatusLabel(status) {
  if (status === "accepted") return "Diterima";
  if (status === "rejected") return "Ditolak";
  return "Menunggu Konfirmasi";
}

function getStatusStyle(status) {
  if (status === "accepted") {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }

  if (status === "rejected") {
    return "bg-rose-50 text-rose-700 border-rose-200";
  }

  return "bg-amber-50 text-amber-700 border-amber-200";
}

function formatDate(dateString) {
  if (!dateString) return "-";

  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
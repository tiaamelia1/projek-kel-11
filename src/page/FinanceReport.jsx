import { useEffect, useState } from "react";
import {
  RefreshCw,
  TrendingUp,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  Trash2,
  Plus,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";
import {
  getFinanceReportData,
  addFinanceExpense,
  deleteFinanceExpense,
} from "../services/simakosApi";

const monthLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export default function FinanceReport() {
  const currentYear = new Date().getFullYear();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [year, setYear] = useState(currentYear);
  const [finance, setFinance] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    category: "",
    description: "",
    amount: "",
    expenseDate: new Date().toISOString().slice(0, 10),
  });

  async function loadFinance() {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await getFinanceReportData(Number(year));
      setFinance(data);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFinance();
  }, [year]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleAddExpense(e) {
    e.preventDefault();

    if (!formData.category || !formData.amount || !formData.expenseDate) {
      alert("Kategori, nominal, dan tanggal wajib diisi.");
      return;
    }

    try {
      setSaving(true);

      await addFinanceExpense({
        category: formData.category,
        description: formData.description,
        amount: formData.amount,
        expenseDate: formData.expenseDate,
      });

      alert("Pengeluaran berhasil ditambahkan.");

      setFormData({
        category: "",
        description: "",
        amount: "",
        expenseDate: new Date().toISOString().slice(0, 10),
      });

      setShowForm(false);
      await loadFinance();
    } catch (error) {
      alert("Gagal menambah pengeluaran: " + error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteExpense(transaction) {
    if (transaction.type !== "pengeluaran") return;

    const confirmDelete = window.confirm(
      "Yakin ingin menghapus data pengeluaran ini?"
    );

    if (!confirmDelete) return;

    try {
      await deleteFinanceExpense(transaction.originalId);
      alert("Pengeluaran berhasil dihapus.");
      await loadFinance();
    } catch (error) {
      alert("Gagal menghapus pengeluaran: " + error.message);
    }
  }

  if (loading) {
    return (
      <Loading
        title="Memuat Laporan Keuangan"
        subtitle="Sedang mengambil data pemasukan dan pengeluaran dari Supabase."
      />
    );
  }

  const totalIncome = finance?.totalIncome || 0;
  const totalExpense = finance?.totalExpense || 0;
  const profit = finance?.profit || 0;
  const averageIncome = finance?.averageIncome || 0;
  const transactions = finance?.transactions || [];
  const monthlyIncome = finance?.monthlyIncome || Array(12).fill(0);
  const monthlyExpense = finance?.monthlyExpense || Array(12).fill(0);

  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
        <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

        <div className="relative">
          <PageHeader
            title="Laporan Keuangan"
            subtitle="Ringkasan pemasukan dan pengeluaran kos berdasarkan data pembayaran yang diterima."
            rightContent={
              <div className="border border-teal-100 bg-white/90 px-5 py-3 text-center shadow-sm">
                <p className="text-xs font-semibold text-slate-500">
                  Periode Aktif
                </p>

                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-1 bg-transparent text-sm font-bold text-teal-700 outline-none"
                >
                  <option value={2025}>2025</option>
                  <option value={2026}>2026</option>
                  <option value={2027}>2027</option>
                </select>
              </div>
            }
          />

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <InfoBanner
              icon={<RefreshCw size={24} />}
              label="Tanggal Hari Ini"
              value={new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            />

            <InfoBanner
              icon={<TrendingUp size={24} />}
              label="Status Data"
              value="Data Aktif"
              green
            />
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          Gagal mengambil laporan keuangan: {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <SummaryCard
          title="Total Pemasukan"
          value={formatRupiah(totalIncome)}
          icon={<ArrowUpCircle size={24} />}
          color="text-emerald-600"
        />

        <SummaryCard
          title="Rata-rata Bulanan"
          value={formatRupiah(averageIncome)}
          icon={<TrendingUp size={24} />}
          color="text-blue-600"
        />

        <SummaryCard
          title="Total Pengeluaran"
          value={formatRupiah(totalExpense)}
          icon={<ArrowDownCircle size={24} />}
          color="text-rose-600"
        />

        <SummaryCard
          title="Keuntungan"
          value={formatRupiah(profit)}
          icon={<Wallet size={24} />}
          color={profit >= 0 ? "text-teal-600" : "text-rose-600"}
          highlight
        />
      </div>

      <div className="border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Statistik
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Grafik Tren Keuangan
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Pemasukan dan pengeluaran kos berdasarkan bulan.
            </p>
          </div>

          <div className="flex gap-3 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-teal-700">
              <span className="h-3 w-3 bg-teal-600"></span>
              Pemasukan
            </span>

            <span className="inline-flex items-center gap-2 font-semibold text-rose-600">
              <span className="h-3 w-3 bg-rose-500"></span>
              Pengeluaran
            </span>
          </div>
        </div>

        <FinanceChart incomeData={monthlyIncome} expenseData={monthlyExpense} />
      </div>

      <div className="border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Pengeluaran
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Catat Pengeluaran Kos
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Tambahkan biaya perbaikan, listrik, air, atau kebutuhan kos lain.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            <Plus size={16} />
            {showForm ? "Tutup Form" : "Tambah Pengeluaran"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleAddExpense}
            className="mt-5 border border-slate-200 bg-slate-50 p-5"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Kategori
                </label>

                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Contoh: Listrik & Air"
                  className="h-11 w-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Nominal
                </label>

                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="Contoh: 200000"
                  className="h-11 w-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Tanggal
                </label>

                <input
                  type="date"
                  name="expenseDate"
                  value={formData.expenseDate}
                  onChange={handleChange}
                  className="h-11 w-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Keterangan
                </label>

                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Contoh: Bayar token listrik bulan ini"
                  className="h-11 w-full border border-slate-200 bg-white px-4 text-sm outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
              >
                {saving ? "Menyimpan..." : "Simpan Pengeluaran"}
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
            Transaksi
          </p>

          <h2 className="mt-1 text-lg font-semibold text-slate-900">
            Riwayat Keuangan
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Data pemasukan otomatis dari pembayaran diterima dan pengeluaran
            yang dicatat oleh pemilik.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead>
              <tr className="border-b border-teal-100 bg-teal-50 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Bulan</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Keterangan</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3 text-right">Nominal</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    Belum ada transaksi keuangan pada tahun ini.
                  </td>
                </tr>
              ) : (
                transactions.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200 last:border-none hover:bg-teal-50/50"
                  >
                    <td className="px-4 py-4">{index + 1}</td>

                    <td className="px-4 py-4">{formatDate(item.date)}</td>

                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {item.month}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {item.category}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {item.description}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 text-[11px] font-semibold ${
                          item.type === "pemasukan"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {item.type === "pemasukan"
                          ? "Pemasukan"
                          : "Pengeluaran"}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right font-semibold text-slate-900">
                      {formatRupiah(item.amount)}
                    </td>

                    <td className="px-4 py-4 text-right">
                      {item.type === "pengeluaran" ? (
                        <button
                          type="button"
                          onClick={() => handleDeleteExpense(item)}
                          className="inline-flex items-center gap-1 border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 size={14} />
                          Hapus
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">
                          Otomatis
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FinanceChart({ incomeData, expenseData }) {
  const maxValue = Math.max(...incomeData, ...expenseData, 1);

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[900px]">
        <div className="flex h-72 items-end gap-5 border-b border-l border-slate-200 px-5 py-4">
          {monthLabels.map((month, index) => {
            const incomeHeight = (incomeData[index] / maxValue) * 220;
            const expenseHeight = (expenseData[index] / maxValue) * 220;

            return (
              <div
                key={month}
                className="flex flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-56 items-end gap-2">
                  <div
                    title={`Pemasukan ${month}: ${formatRupiah(
                      incomeData[index]
                    )}`}
                    className="w-5 bg-teal-600"
                    style={{
                      height: `${Math.max(incomeHeight, incomeData[index] > 0 ? 8 : 0)}px`,
                    }}
                  ></div>

                  <div
                    title={`Pengeluaran ${month}: ${formatRupiah(
                      expenseData[index]
                    )}`}
                    className="w-5 bg-rose-500"
                    style={{
                      height: `${Math.max(
                        expenseHeight,
                        expenseData[index] > 0 ? 8 : 0
                      )}px`,
                    }}
                  ></div>
                </div>

                <p className="text-xs font-semibold text-slate-500">{month}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function InfoBanner({ icon, label, value, green }) {
  return (
    <div className="border border-teal-100 bg-white/80 p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>

        <div>
          <p className="text-xs text-slate-500">{label}</p>

          <p
            className={`mt-1 text-sm font-bold ${
              green ? "text-emerald-700" : "text-slate-900"
            }`}
          >
            {green && <span className="mr-2 inline-block h-3 w-3 bg-emerald-500"></span>}
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, icon, color, highlight }) {
  return (
    <div
      className={`border bg-white p-6 shadow-sm ${
        highlight ? "border-teal-500" : "border-slate-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className={`mt-4 text-2xl font-bold ${color}`}>{value}</h2>
        </div>

        <div className="bg-teal-50 p-3 text-teal-700">{icon}</div>
      </div>
    </div>
  );
}

function formatRupiah(value) {
  return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
}

function formatDate(dateString) {
  if (!dateString) return "-";

  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
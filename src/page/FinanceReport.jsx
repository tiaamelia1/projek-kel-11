import { useEffect, useMemo, useState } from "react";
import { RefreshCcw, TrendingUp } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";

const transactions = [
  {
    id: 1,
    month: "Januari",
    type: "income",
    category: "Pembayaran Kos",
    amount: 500000,
  },
  {
    id: 2,
    month: "Februari",
    type: "income",
    category: "Pembayaran Kos",
    amount: 600000,
  },
  {
    id: 3,
    month: "Maret",
    type: "income",
    category: "Pembayaran Kos",
    amount: 750000,
  },
  {
    id: 4,
    month: "April",
    type: "income",
    category: "Pembayaran Kos",
    amount: 900000,
  },
  {
    id: 5,
    month: "Mei",
    type: "income",
    category: "Pembayaran Kos",
    amount: 1250000,
  },
  {
    id: 6,
    month: "Juni",
    type: "income",
    category: "Pembayaran Kos",
    amount: 1000000,
  },
  {
    id: 7,
    month: "Juni",
    type: "expense",
    category: "Perbaikan Fasilitas",
    amount: 300000,
  },
  {
    id: 8,
    month: "Juni",
    type: "expense",
    category: "Listrik & Air",
    amount: 200000,
  },
];

const monthlyIncome = [
  { month: "Jan", value: 500000 },
  { month: "Feb", value: 600000 },
  { month: "Mar", value: 750000 },
  { month: "Apr", value: 900000 },
  { month: "Mei", value: 1250000 },
  { month: "Jun", value: 1000000 },
];

export default function FinanceReport() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  const formatCurrency = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  const monthYear = currentTime.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const fullDate = currentTime.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const financeSummary = useMemo(() => {
    const totalIncome = transactions
      .filter((item) => item.type === "income")
      .reduce((total, item) => total + item.amount, 0);

    const totalExpense = transactions
      .filter((item) => item.type === "expense")
      .reduce((total, item) => total + item.amount, 0);

    const profit = totalIncome - totalExpense;

    const incomeMonths = transactions.filter((item) => item.type === "income");

    const averageIncome =
      incomeMonths.length > 0 ? totalIncome / incomeMonths.length : 0;

    return {
      totalIncome,
      totalExpense,
      profit,
      averageIncome,
    };
  }, []);

  const maxIncome = Math.max(...monthlyIncome.map((item) => item.value));
  const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 500);
  
      return () => clearTimeout(timer);
    }, []);
  
    if (loading) {
      return (
        <Loading
          title="Memuat Dashboard"
          subtitle="Sedang menyiapkan informasi kamar dan pembayaran."
        />
      );
    }

  return (
    
      <div className="space-y-6">
        {/* HEADER */}
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>
          <div className="absolute right-10 bottom-0 h-40 w-40 rounded-full bg-white/15"></div>

          <div className="relative">
            <PageHeader
              title="Laporan Keuangan"
              subtitle="Ringkasan pemasukan dan pengeluaran kos."
              rightContent={
                <div className="border border-white/50 bg-white px-5 py-3 text-right shadow-sm">
                  <p className="text-xs font-semibold text-slate-500">
                    Periode Aktif
                  </p>
                  <p className="text-sm font-bold text-teal-700">
                    {monthYear}
                  </p>
                </div>
              }
            />

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="border border-teal-100 bg-white/80 p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-teal-50 p-3 text-teal-700">
                    <RefreshCcw size={22} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Tanggal Hari Ini
                    </p>

                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {fullDate}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="border border-teal-100 bg-white/80 p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="bg-teal-50 p-3 text-teal-700">
                    <TrendingUp size={22} />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Status Data</p>

                    <h3 className="mt-1 flex items-center gap-2 text-sm font-bold text-emerald-700">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                      Data Aktif
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARD KEUANGAN */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <FinanceCard
            title="Total Pemasukan"
            value={formatCurrency(financeSummary.totalIncome)}
            color="green"
          />

          <FinanceCard
            title="Rata-rata Bulanan"
            value={formatCurrency(financeSummary.averageIncome)}
            color="blue"
          />

          <FinanceCard
            title="Total Pengeluaran"
            value={formatCurrency(financeSummary.totalExpense)}
            color="orange"
          />

          <FinanceCard
            title="Keuntungan"
            value={formatCurrency(financeSummary.profit)}
            color="emerald"
          />
        </div>

        {/* GRAFIK GARIS SAJA */}
        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Statistik
              </p>

              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Grafik Tren Pemasukan
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Menampilkan naik turunnya pemasukan kos dari Januari sampai
                Juni.
              </p>
            </div>

            
          </div>

          <LineChart data={monthlyIncome} maxValue={maxIncome} />
        </div>

        {/* TABEL TRANSAKSI */}
        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Transaksi
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Riwayat Keuangan
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Data pemasukan dan pengeluaran kos yang tercatat pada sistem.
            </p>
          </div>

          <div className="overflow-hidden border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-teal-100 bg-teal-50 text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                  <th className="px-4 py-3">No</th>
                  <th className="px-4 py-3">Bulan</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Jenis</th>
                  <th className="px-4 py-3 text-right">Nominal</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100 last:border-none hover:bg-teal-50/40"
                  >
                    <td className="px-4 py-4 text-slate-600">{index + 1}</td>

                    <td className="px-4 py-4 font-semibold text-slate-900">
                      {item.month}
                    </td>

                    <td className="px-4 py-4 text-slate-600">
                      {item.category}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={
                          item.type === "income"
                            ? "bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                            : "bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700"
                        }
                      >
                        {item.type === "income" ? "Pemasukan" : "Pengeluaran"}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-right font-bold text-slate-900">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
   
  );
}

function FinanceCard({ title, value, color }) {
  const colors = {
    green: "border-l-4 border-emerald-500",
    blue: "border-l-4 border-blue-500",
    orange: "border-l-4 border-orange-500",
    emerald: "border-l-4 border-teal-500",
  };

  return (
    <div
      className={`border border-slate-200 bg-white p-5 shadow-sm ${colors[color]}`}
    >
      <p className="text-xs text-slate-500">{title}</p>

      <h2 className="mt-3 text-2xl font-bold text-slate-900">{value}</h2>
    </div>
  );
}

function LineChart({ data, maxValue }) {
  const chartWidth = 620;
  const chartHeight = 260;
  const paddingX = 45;
  const paddingY = 35;

  const points = data.map((item, index) => {
    const x =
      paddingX + (index * (chartWidth - paddingX * 2)) / (data.length - 1);

    const y =
      chartHeight -
      paddingY -
      (item.value / maxValue) * (chartHeight - paddingY * 2);

    return {
      ...item,
      x,
      y,
    };
  });

  const linePoints = points.map((point) => `${point.x},${point.y}`).join(" ");

  const formatShortCurrency = (number) => {
    if (number >= 1000000) {
      return `${number / 1000000} jt`;
    }

    return `${number / 1000} rb`;
  };

  return (
    <div className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-80 w-full"
      >
        <line
          x1={paddingX}
          y1={chartHeight - paddingY}
          x2={chartWidth - paddingX}
          y2={chartHeight - paddingY}
          stroke="#E2E8F0"
          strokeWidth="2"
        />

        <line
          x1={paddingX}
          y1={paddingY}
          x2={paddingX}
          y2={chartHeight - paddingY}
          stroke="#E2E8F0"
          strokeWidth="2"
        />

        <polyline
          fill="none"
          stroke="#0F766E"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={linePoints}
        />

        {points.map((point) => (
          <g key={point.month}>
            <circle cx={point.x} cy={point.y} r="6" fill="#14B8A6" />

            <text
              x={point.x}
              y={point.y - 14}
              textAnchor="middle"
              className="fill-slate-500 text-[11px] font-semibold"
            >
              {formatShortCurrency(point.value)}
            </text>

            <text
              x={point.x}
              y={chartHeight - 8}
              textAnchor="middle"
              className="fill-slate-500 text-[11px]"
            >
              {point.month}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
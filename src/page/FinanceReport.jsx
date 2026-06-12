import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";

export default function FinanceReport() {
  return (
    <MainLayout role="admin">
      <div className="space-y-6">
        <div className="relative overflow-hidden border border-[#A7D9CF] bg-gradient-to-r from-[#BFEAE2] via-[#A6DED5] to-[#8FD4C8] p-7 shadow-sm">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/20"></div>

          <PageHeader
            title="Laporan Keuangan"
            subtitle="Ringkasan pemasukan dan pengeluaran kos."
            rightContent={
              <div className="border border-white/50 bg-white px-5 py-2 text-sm font-semibold text-teal-700 shadow-sm">
                Mei 2026
              </div>
            }
          />
        </div>

        <div className="grid grid-cols-4 gap-4">
          <FinanceCard
            title="Total Pemasukan"
            value="Rp 5.000.000"
            color="green"
          />

          <FinanceCard
            title="Rata-rata Bulanan"
            value="Rp 500.000"
            color="blue"
          />

          <FinanceCard
            title="Total Pengeluaran"
            value="Rp 500.000"
            color="orange"
          />

          <FinanceCard
            title="Keuntungan"
            value="Rp 4.500.000"
            color="emerald"
          />
        </div>

        <div className="border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
              Statistik
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              Pemasukan Bulanan
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Grafik pemasukan kos selama beberapa bulan terakhir.
            </p>
          </div>

          <div className="flex h-72 items-end justify-around border-b border-slate-100 pb-4">
            <Bar height="35%" value="350k" />
            <Bar height="45%" value="450k" />
            <Bar height="60%" value="600k" />
            <Bar height="75%" value="750k" />
            <Bar height="90%" value="900k" />
          </div>

          <div className="mt-4 flex justify-around text-sm text-slate-500">
            <span>Des</span>
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Mei</span>
          </div>
        </div>
      </div>
    </MainLayout>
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
      className={`bg-white border border-slate-200 p-5 shadow-sm ${colors[color]}`}
    >
      <p className="text-xs text-slate-500">{title}</p>

      <h2 className="mt-3 text-2xl font-bold text-slate-900">
        {value}
      </h2>
    </div>
  );
}

function Bar({ height, value }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs text-slate-500">{value}</span>

      <div
        className="w-14 bg-gradient-to-t from-[#0F766E] to-[#14B8A6]"
        style={{ height }}
      ></div>
    </div>
  );
}
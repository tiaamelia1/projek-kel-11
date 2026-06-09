import MainLayout from "../layouts/MainLayout";

export default function FinanceReport({ goTo }) {
  return (
    <MainLayout role="admin" active="finance-report" goTo={goTo}>
      <div className="grid grid-cols-[260px_1fr] gap-8">
        <div className="space-y-4">
          <FinanceCard title="Total Pemasukan" value="Rp 5.000.000" green />
          <FinanceCard title="Rata-rata Per Bulan" value="Rp 500.000" />
          <FinanceCard title="Total Pengeluaran" value="Rp 500.000" />
          <FinanceCard title="Keuntungan" value="Rp 10.000.000" green />
        </div>

        <div className="bg-white border-[10px] border-gray-200 p-6">
          <h3 className="font-black mb-5">Pemasukan Bulanan</h3>

          <div className="h-64 flex items-end gap-10 px-10">
            <Bar height="45%" />
            <Bar height="52%" />
            <Bar height="65%" />
            <Bar height="72%" />
            <Bar height="78%" />
          </div>

          <div className="flex justify-around text-sm text-gray-500 mt-3">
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

function FinanceCard({ title, value, green }) {
  return (
    <div className="bg-gray-300 rounded-lg p-5 font-black">
      <p>{title}</p>
      <h2 className={`text-2xl mt-2 ${green ? "text-green-600" : "text-black"}`}>
        {value}
      </h2>
    </div>
  );
}

function Bar({ height }) {
  return <div className="w-9 bg-emerald-600" style={{ height }}></div>;
}
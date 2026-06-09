import MainLayout from "../layouts/MainLayout";

export default function DamageReport({ goTo }) {
  return (
    <MainLayout role="user" active="damage-report" goTo={goTo}>
      <h1 className="text-3xl font-black mb-6">Buat Laporan Kerusakan</h1>

      <div className="grid grid-cols-[1fr_1px_1fr] gap-8">
        <div>
          <div className="mb-5">
            <label className="font-black block mb-2">Kategori Kerusakan</label>
            <select className="w-full h-12 rounded-lg border border-gray-300 px-4 bg-white">
              <option>Pilih Kategori</option>
              <option>AC</option>
              <option>Kran Air</option>
              <option>Listrik</option>
              <option>Kamar Mandi</option>
            </select>
          </div>

          <div className="mb-5">
            <label className="font-black block mb-2">Deskripsi</label>
            <textarea
              className="w-full h-24 rounded-lg border border-gray-300 px-4 py-3 bg-white resize-none"
              placeholder="Jelaskan kerusakan yang terjadi..."
            ></textarea>
          </div>

          <div>
            <label className="font-black block mb-2">Foto Kerusakan</label>
            <div className="h-36 bg-white border border-gray-300 rounded-lg grid place-items-center font-black">
              Klik untuk upload foto
            </div>
          </div>
        </div>

        <div className="bg-gray-500"></div>

        <div>
          <h2 className="text-2xl font-black mb-5">Riwayat Laporan</h2>

          <div className="space-y-4">
            <ReportCard
              color="bg-orange-400"
              title="AC Tidak Dingin"
              status="AC Tidak Dingin"
              date="12 Mei 2025"
            />

            <ReportCard
              color="bg-green-600"
              title="Kran Air Bocor"
              status="Status: Selesai"
              date="05 Mei 2025"
            />
          </div>

          <button className="float-right mt-6 bg-green-600 text-white px-10 py-3 rounded-lg font-black">
            Kirim Laporan
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

function ReportCard({ color, title, status, date }) {
  return (
    <div className="bg-white border border-gray-300 rounded-xl p-4 flex items-center gap-4">
      <span className={`w-5 h-5 rounded-full ${color}`}></span>

      <div>
        <b>{title}</b>
        <p className="text-gray-500 text-sm">{status}</p>
        <small className="text-gray-400">{date}</small>
      </div>
    </div>
  );
}
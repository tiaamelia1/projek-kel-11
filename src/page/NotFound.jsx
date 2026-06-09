export default function NotFound({ goTo }) {
  return (
    <main className="min-h-screen bg-[#f8f4f4] flex items-center justify-center px-6">
      <section className="text-center">
        <p className="text-[#8735a6] font-black text-lg mb-3">404</p>

        <h1 className="text-4xl font-black mb-4">Halaman Tidak Ditemukan</h1>

        <p className="text-gray-500 mb-8">
          Maaf, halaman yang kamu cari tidak tersedia.
        </p>

        <button
          onClick={() => goTo("home")}
          className="bg-[#8735a6] text-white px-8 py-3 rounded-xl font-black"
        >
          Kembali ke Beranda
        </button>
      </section>
    </main>
  );
}
export default function Loading() {
  return (
    <main className="min-h-screen bg-[#f8f4f4] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 border-4 border-gray-300 border-t-[#8735a6] rounded-full animate-spin"></div>

        <div className="text-center">
          <h1 className="text-xl font-black text-[#8735a6]">KosKita</h1>
          <p className="text-sm text-gray-500 mt-1">Memuat halaman...</p>
        </div>
      </div>
    </main>
  );
}
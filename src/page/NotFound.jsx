import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F0FDFA] via-[#ECFEFF] to-[#F8FAFC] px-6">
      <section className="relative w-full max-w-xl overflow-hidden bg-white p-10 shadow-xl">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-100 opacity-50"></div>
        <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-cyan-100 opacity-50"></div>

        <div className="relative text-center">
          <div className="mb-3 text-8xl font-black text-teal-100">
            404
          </div>

          <div className="mb-4 text-5xl">
            🔍
          </div>

          <h1 className="mb-3 text-4xl font-bold text-slate-900">
            Halaman Tidak Ditemukan
          </h1>

          <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-slate-500">
            Halaman yang kamu cari mungkin telah dipindahkan,
            dihapus, atau alamat URL yang dimasukkan tidak benar.
          </p>

          <button
            onClick={handleBack}
            className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
          >
            Kembali 
          </button>
        </div>
      </section>
    </main>
  );
}
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";

export default function Register() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <section className="w-full max-w-md bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-2xl font-black text-white">
            K
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Buat Akun Baru
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Daftar akun SiMaKos untuk mulai mencari dan memesan kamar kos.
          </p>
        </div>

        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Nama Lengkap
          </label>

          <input
            className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
            placeholder="Masukkan nama lengkap"
          />
        </div>

        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email
          </label>

          <input
            type="email"
            className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
            placeholder="Masukkan email"
          />
        </div>

        <div className="mb-6">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Password
          </label>

          <input
            type="password"
            className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
            placeholder="Minimal 8 karakter"
          />
        </div>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          Daftar Akun
        </button>

        <div className="mt-6 border-t border-slate-100 pt-6 text-center">
          <p className="text-sm text-slate-500">
            Sudah punya akun?
            <button
              onClick={() => navigate("/login")}
              className="ml-1 font-semibold text-teal-700"
            >
              Login Sekarang
            </button>
          </p>
        </div>
      </section>
    </AuthLayout>
  );
}
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";

export default function Login() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <section className="w-full max-w-md bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-2xl font-black text-white">
            K
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Selamat Datang
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Login untuk mengakses akun SiMaKos
          </p>
        </div>

        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email atau Username
          </label>

          <input
            className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
            placeholder="Masukkan email atau username"
          />
        </div>

        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">
              Password
            </label>

            <button
              onClick={() => navigate("/forgot")}
              className="text-xs font-medium text-teal-700 hover:text-teal-800"
            >
              Lupa Password?
            </button>
          </div>

          <input
            type="password"
            className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
            placeholder="Masukkan password"
          />
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          Login sebagai Penghuni
        </button>

        <button
          onClick={() => navigate("/admin-dashboard")}
          className="mt-3 w-full border border-teal-200 bg-teal-50 py-3 text-sm font-semibold text-teal-700 transition hover:bg-teal-100"
        >
          Masuk sebagai Admin
        </button>

        <div className="mt-6 border-t border-slate-100 pt-6 text-center">
          <p className="text-sm text-slate-500">
            Belum punya akun?
            <button
              onClick={() => navigate("/register")}
              className="ml-1 font-semibold text-teal-700"
            >
              Daftar Sekarang
            </button>
          </p>
        </div>
      </section>
    </AuthLayout>
  );
}
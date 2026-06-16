import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";

export default function Forgot() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <section className="w-full max-w-xl p-10">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-700">
          Reset Password
        </p>

        <h1 className="mt-2 text-3xl font-black text-slate-900">
          Lupa Password
        </h1>

        <p className="mb-8 mt-2 text-sm text-slate-500">
          Masukkan email yang terdaftar untuk reset password.
        </p>

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Email
        </label>

        <input
          type="email"
          className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white"
          placeholder="Masukkan email"
        />

        <button
          onClick={() => navigate("/login")}
          className="mt-6 h-12 w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          Kirim
        </button>

        <button
          onClick={() => navigate("/login")}
          className="mt-4 h-12 w-full border border-teal-100 bg-teal-50 text-sm font-semibold text-teal-700 transition hover:bg-teal-100"
        >
          Kembali ke Login
        </button>
      </section>
    </AuthLayout>
  );
}
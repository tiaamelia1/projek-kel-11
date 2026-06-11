import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";

export default function Login() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <section className="w-full max-w-xl p-10">
        <h1 className="text-3xl font-black mb-2">Login Akun</h1>
        <p className="text-gray-400 mb-8">Email atau username</p>

        <input
          className="w-full h-14 rounded-xl border border-gray-400 px-6 bg-white outline-none"
          placeholder="Masukkan Email atau username"
        />

        <div className="mt-6">
          <div className="flex justify-between items-center mb-3">
            <label className="font-black text-xl">Password</label>

            <button
              onClick={() => navigate("/forgot")}
              className="text-[#8735a6] font-bold text-sm"
            >
              Lupa Password?
            </button>
          </div>

          <input
            type="password"
            className="w-full h-14 rounded-xl border border-gray-400 px-6 bg-white outline-none"
            placeholder="Masukkan Password"
          />
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full h-14 bg-[#8735a6] text-white rounded-xl font-black mt-10"
        >
          Login sebagai Penghuni
        </button>

        <p className="text-center mt-6 text-gray-400">
          Belum punya akun?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-[#8735a6] font-black"
          >
            Daftar Akun
          </button>
        </p>

        <button
          onClick={() => navigate("/admin-dashboard")}
          className="w-full h-12 border border-[#8735a6] text-[#8735a6] rounded-xl font-black mt-4"
        >
          Masuk sebagai Admin
        </button>
      </section>
    </AuthLayout>
  );
}
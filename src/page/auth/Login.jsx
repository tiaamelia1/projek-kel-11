import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import { loginUser, getMyProfile, bookRoom } from "../../services/simakosApi";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Email dan password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      await loginUser({
        email,
        password,
      });

      const profile = await getMyProfile();

      if (!profile) {
        alert("Profil akun tidak ditemukan.");
        return;
      }

      if (profile.role === "pemilik") {
        navigate("/admin-dashboard");
        return;
      }

      if (profile.role === "penghuni_kos") {
        navigate("/dashboard");
        return;
      }

      if (profile.role === "calon_penghuni") {
        const pendingRoomId = localStorage.getItem("pending_room_id");

        if (pendingRoomId) {
          const booking = await bookRoom(pendingRoomId);
          localStorage.removeItem("pending_room_id");

          navigate(`/payment?bookingId=${booking.id}`);
          return;
        }

        navigate("/payment");
        return;
      }

      alert("Role akun tidak dikenali: " + profile.role);
    } catch (error) {
      alert("Login gagal: " + error.message);
    } finally {
      setLoading(false);
    }
  }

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

        <form onSubmit={handleLogin}>
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
              placeholder="Masukkan email"
            />
          </div>

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>

              <button
                type="button"
                onClick={() => navigate("/forgot")}
                className="text-xs font-medium text-teal-700 hover:text-teal-800"
              >
                Lupa Password?
              </button>
            </div>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
              placeholder="Masukkan password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Login"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-6 text-center">
          <p className="text-xs leading-relaxed text-slate-500">
            Akun admin hanya dibuat oleh pemilik melalui Supabase. Calon penghuni
            dapat membuat akun setelah memilih kamar dan klik pesan kamar.
          </p>
        </div>
      </section>
    </AuthLayout>
  );
}
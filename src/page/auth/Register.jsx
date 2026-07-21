import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import { registerUser, bookRoom } from "../../services/simakosApi";

export default function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleRegister(e) {
    e.preventDefault();

    if (!fullName || !email || !password) {
      alert("Nama lengkap, email, dan password wajib diisi.");
      return;
    }

    if (password.length < 6) {
      alert("Password minimal 6 karakter.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        fullName,
        email,
        password,
      });

      const pendingRoomId = localStorage.getItem("pending_room_id");

      if (pendingRoomId) {
        try {
          const booking = await bookRoom(pendingRoomId);

          localStorage.removeItem("pending_room_id");

          navigate(`/payment?bookingId=${booking.id}`);
          return;
        } catch (bookingError) {
          alert(
            "Akun berhasil dibuat. Silakan login terlebih dahulu untuk melanjutkan pembayaran."
          );
          navigate("/login");
          return;
        }
      }

      alert("Akun berhasil dibuat. Silakan pilih kamar terlebih dahulu.");
      navigate("/rooms");
    } catch (error) {
      alert("Register gagal: " + error.message);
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
            Daftar Penghuni
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Buat akun untuk melanjutkan pemesanan kamar kos.
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Nama Lengkap
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 w-full border border-slate-200 bg-slate-50 px-4 text-sm outline-none focus:border-teal-500 focus:bg-white"
              placeholder="Minimal 6 karakter"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Daftar dan Lanjut Pembayaran"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-6 text-center">
          <p className="text-sm text-slate-500">
            Sudah punya akun?
            <button
              type="button"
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
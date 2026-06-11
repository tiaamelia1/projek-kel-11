import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-16 py-5 bg-white">
      <h2 className="font-bold text-xl">● KosKita</h2>

      <nav className="flex gap-8 font-semibold">
        <button onClick={() => navigate("/")}>Beranda</button>
        <button onClick={() => navigate("/rooms")}>Kamar</button>
        <button>Fasilitas</button>
        <button>Tentang</button>
        <button>Kontak</button>
      </nav>

      <div className="flex gap-3">
        <button
          onClick={() => navigate("/login")}
          className="border border-purple-600 text-purple-700 px-6 py-2 rounded-xl font-semibold"
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          className="bg-purple-700 text-white px-6 py-2 rounded-xl font-semibold"
        >
          Daftar
        </button>
      </div>
    </header>
  );
}
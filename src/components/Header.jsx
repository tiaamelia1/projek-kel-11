export default function Header({ goTo }) {
  return (
    <header className="w-full bg-[#f8f4f4]">
      <div className="w-[92%] max-w-6xl mx-auto h-20 flex items-center justify-between">
        <button
          onClick={() => goTo("home")}
          className="flex items-center gap-2 font-black"
        >
          <div className="w-4 h-4 bg-black rounded-full"></div>
          <span>KosKita</span>
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm font-bold">
          <button onClick={() => goTo("home")}>Beranda</button>
          <button onClick={() => goTo("rooms")}>Kamar</button>
          <button>Fasilitas</button>
          <button>Tentang</button>
          <button>Kontak</button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => goTo("login")}
            className="px-5 py-2 rounded-xl border border-[#8735a6] text-[#8735a6] font-bold"
          >
            Login
          </button>

          <button
            onClick={() => goTo("register")}
            className="px-5 py-2 rounded-xl bg-[#8735a6] text-white font-bold"
          >
            Daftar
          </button>
        </div>
      </div>
    </header>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, LogIn, UserPlus, Menu, X } from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  const handleGoHome = () => {
    navigate("/");
    setOpenMenu(false);
  };

  const handleScrollToRoom = () => {
    navigate("/");
    setOpenMenu(false);

    setTimeout(() => {
      const roomSection =
        document.getElementById("daftar-kamar") ||
        document.getElementById("rooms");

      if (roomSection) {
        roomSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/90 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* LOGO */}
        <button
          onClick={handleGoHome}
          className="group flex items-center gap-3 text-left"
        >
          <div className="grid h-12 w-12 place-items-center bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-xl font-black text-white shadow-sm transition group-hover:scale-105">
            K
          </div>

          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-900">
              SiMaKos
            </h2>
            
          </div>
        </button>

        {/* MENU DESKTOP */}
        <nav className="hidden items-center gap-2 md:flex">
          <button
            onClick={handleGoHome}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
          >
            <Home size={17} />
            Beranda
          </button>

          <button
            onClick={handleScrollToRoom}
            className="px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
          >
            Daftar Kamar
          </button>

          <button
            onClick={() => navigate("/login")}
            className="ml-3 flex items-center gap-2 border border-teal-200 bg-teal-50 px-5 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-100"
          >
            <LogIn size={17} />
            Login
          </button>

          
        </nav>

        {/* BUTTON MOBILE */}
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="border border-teal-100 bg-teal-50 p-2 text-teal-700 md:hidden"
        >
          {openMenu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      {openMenu && (
        <div className="border-t border-teal-100 bg-white px-6 py-4 shadow-sm md:hidden">
          <div className="flex flex-col gap-3">
            <button
              onClick={handleGoHome}
              className="flex items-center gap-2 bg-teal-50 px-4 py-3 text-left text-sm font-semibold text-teal-700"
            >
              <Home size={17} />
              Beranda
            </button>

            <button
              onClick={handleScrollToRoom}
              className="bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-700"
            >
              Daftar Kamar
            </button>

            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 border border-teal-200 bg-white px-4 py-3 text-left text-sm font-semibold text-teal-700"
            >
              <LogIn size={17} />
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-4 py-3 text-sm font-semibold text-white"
            >
              <UserPlus size={17} />
              Daftar
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
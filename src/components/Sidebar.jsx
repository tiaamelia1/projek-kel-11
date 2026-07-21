import {
  Home,
  Bed,
  CreditCard,
  FileWarning,
  LogOut,
  Users,
  Wallet,
  BarChart3,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/simakosApi";

export default function Sidebar({ role = "user" }) {
  const navigate = useNavigate();

  const userMenus = [
    { path: "/dashboard", label: "Dashboard", icon: Home },
    { path: "/payment", label: "Pembayaran", icon: CreditCard },
    { path: "/damage-report", label: "Laporan Kerusakan", icon: FileWarning },
  ];

  const adminMenus = [
    { path: "/admin-dashboard", label: "Dashboard", icon: Home },
    { path: "/manage-tenant", label: "Kelola Penghuni", icon: Users },
    { path: "/manage-room", label: "Kelola Kamar", icon: Bed },
    { path: "/admin-payment", label: "Pembayaran Masuk", icon: Wallet },
    {
      path: "/admin-damage-report",
      label: "Laporan Kerusakan",
      icon: FileWarning,
    },
    { path: "/finance-report", label: "Laporan Keuangan", icon: BarChart3 },
  ];

  const menus = role === "admin" ? adminMenus : userMenus;

  async function handleLogout() {
    try {
      await logoutUser();

      localStorage.removeItem("pending_room_id");

      navigate("/", { replace: true });

      window.location.reload();
    } catch (error) {
      alert("Logout gagal: " + error.message);
    }
  }

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-teal-100 bg-gradient-to-b from-[#EAF7F3] via-[#DDF3EE] to-[#CFEDE6] px-5 py-6 text-slate-800 shadow-xl">
      <div className="mb-10 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-xl font-black text-white shadow-sm">
          K
        </div>

        <div>
          <h1 className="text-xl font-black text-slate-900">SiMaKos</h1>
          <p className="text-xs font-medium text-teal-700">
            {role === "admin" ? "Admin Panel" : "Penghuni Kos"}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-left text-sm font-semibold transition-all ${
                  isActive
                    ? "border-l-4 border-[#0F766E] bg-white text-[#0F766E] shadow-sm"
                    : "border-l-4 border-transparent text-slate-600 hover:bg-white/70 hover:text-[#0F766E]"
                }`
              }
            >
              <Icon size={19} />
              {menu.label}
            </NavLink>
          );
        })}
      </div>

      <div className="mt-auto">
        <div className="mb-4 border border-teal-100 bg-white/70 p-4 shadow-sm">
          <p className="text-xs text-slate-500">Login sebagai</p>
          <h3 className="mt-1 text-sm font-bold text-slate-900">
            {role === "admin" ? "Pemilik Kos" : "Penghuni Kos"}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}
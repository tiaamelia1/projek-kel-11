import {
  Home,
  Bed,
  CreditCard,
  FileWarning,
  Bell,
  User,
  LogOut,
  Users,
  Wallet,
  BarChart3,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar({ role = "user" }) {
  const navigate = useNavigate();

  const userMenus = [
    { path: "/dashboard", label: "Dashboard", icon: Home },
    { path: "/payment", label: "Pembayaran", icon: CreditCard },
    { path: "/damage-report", label: "Laporan Kerusakan", icon: FileWarning },
    { path: "/notification", label: "Notifikasi", icon: Bell },
    { path: "/profile", label: "Profile", icon: User },
  ];

  const adminMenus = [
    { path: "/admin-dashboard", label: "Dashboard", icon: Home },
    { path: "/manage-tenant", label: "Kelola Penghuni", icon: Users },
    { path: "/manage-room", label: "Kelola Kamar", icon: Bed },
    { path: "/admin-payment", label: "Pembayaran Masuk", icon: Wallet },
    { path: "/admin-damage-report", label: "Laporan Kerusakan", icon: FileWarning },
    { path: "/finance-report", label: "Laporan Keuangan", icon: BarChart3 },
  ];

  const menus = role === "admin" ? adminMenus : userMenus;

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-gradient-to-b from-[#8735a6] via-[#6d28d9] to-[#3b0764] px-5 py-6 text-white shadow-2xl">
      <div className="mb-10 flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-xl font-black text-[#8735a6] shadow">
          K
        </div>

        <div>
          <h1 className="text-xl font-black">SiMaKos</h1>
          <p className="text-xs text-purple-200">
            {role === "admin" ? "Admin Panel" : "Penghuni Kos"}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition-all ${
                  isActive
                    ? "bg-white text-[#8735a6] shadow-lg"
                    : "text-purple-100 hover:bg-white/15 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              {menu.label}
            </NavLink>
          );
        })}
      </div>

      <div className="mt-auto">
        <div className="mb-4 rounded-2xl bg-white/10 p-4">
          <p className="text-xs text-purple-200">Login sebagai</p>
          <h3 className="font-black">
            {role === "admin" ? "Pemilik Kos" : "Dinda"}
          </h3>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="flex w-full items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-bold transition hover:bg-red-500"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
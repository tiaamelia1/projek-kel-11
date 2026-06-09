import {Home,Bed,CreditCard,FileWarning,Bell,User,LogOut,Users,Wallet,BarChart3,
} from "lucide-react";

export default function Sidebar({ goTo, active, role = "user" }) {
  const userMenus = [
    { key: "dashboard", label: "Dashboard", icon: Home },
    { key: "rooms", label: "Kamar Saya", icon: Bed },
    { key: "payment", label: "Pembayaran", icon: CreditCard },
    { key: "damage-report", label: "Laporan Kerusakan", icon: FileWarning },
    { key: "notification", label: "Notifikasi", icon: Bell },
    { key: "profile", label: "Profile", icon: User },
  ];

  const adminMenus = [
    { key: "admin-dashboard", label: "Dashboard", icon: Home },
    { key: "manage-tenant", label: "Kelola Penghuni", icon: Users },
    { key: "rooms", label: "Kelola Kamar", icon: Bed },
    { key: "payment", label: "Pembayaran Masuk", icon: Wallet },
    { key: "damage-report", label: "Laporan Kerusakan", icon: FileWarning },
    { key: "finance-report", label: "Laporan Keuangan", icon: BarChart3 },
  ];

  const menus = role === "admin" ? adminMenus : userMenus;

  return (
    <aside className="bg-[#d9d9d9] min-h-screen px-5 py-6 flex flex-col">
      <div className="flex items-center gap-2 font-black mb-8">
        <div className="w-4 h-4 rounded-full bg-black"></div>
        <span>KosKita</span>
      </div>

      <div className="flex flex-col gap-2">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <button
              key={menu.key}
              onClick={() => goTo(menu.key)}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-bold text-left ${
                active === menu.key
                  ? "bg-white"
                  : "hover:bg-white/60"
              }`}
            >
              <Icon size={18} />
              {menu.label}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => goTo("login")}
        className="mt-auto flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-bold hover:bg-white/60"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}
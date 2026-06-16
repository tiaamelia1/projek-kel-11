import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function MainLayout({ role = "user" }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar role={role} />

      <main className="ml-[18rem] min-h-screen overflow-x-hidden px-12 py-8">
        <Outlet />
      </main>
    </div>
  );
}
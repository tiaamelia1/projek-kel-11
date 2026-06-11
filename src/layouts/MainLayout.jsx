import Sidebar from "../components/Sidebar";

export default function MainLayout({ children, role = "user", goTo }) {
  return (
    <div className="min-h-screen bg-[#f8f4f7]">
      <Sidebar role={role} goTo={goTo} />

      <main className="ml-[18rem] min-h-screen px-12 py-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
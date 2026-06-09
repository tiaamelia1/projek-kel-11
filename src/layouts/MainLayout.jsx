import Sidebar from "../components/Sidebar";

export default function MainLayout({ children, goTo, active, role = "user" }) {
  return (
    <main className="min-h-screen bg-[#f8f4f4] grid grid-cols-[230px_1fr]">
      <Sidebar goTo={goTo} active={active} role={role} />

      <section className="px-10 py-8">
        {children}
      </section>
    </main>
  );
}
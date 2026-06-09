export default function AuthLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#f8f4f4] flex items-center justify-center px-6">
      {children}
    </main>
  );
}
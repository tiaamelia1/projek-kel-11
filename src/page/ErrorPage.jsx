export default function ErrorPage({ goTo }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-6">
      <section className="w-full max-w-md border border-[#A7D9CF] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center bg-teal-50 text-4xl">
          ⚠️
        </div>

        <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-teal-700">
          Oops!
        </p>

        <h1 className="mb-4 text-3xl font-bold text-slate-900">
          Terjadi Kesalahan
        </h1>

        <p className="mb-8 text-sm leading-relaxed text-slate-500">
          Maaf, halaman mengalami kendala atau tidak dapat ditampilkan.
        </p>

        <button
          onClick={() => goTo("home")}
          className="bg-gradient-to-r from-[#0F766E] to-[#14B8A6] px-8 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          Kembali ke Beranda
        </button>
      </section>
    </main>
  );
}
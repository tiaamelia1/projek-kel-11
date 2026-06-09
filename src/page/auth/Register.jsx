import AuthLayout from "../../layouts/AuthLayout";

export default function Register({ goTo }) {
  return (
    <AuthLayout>
      <section className="w-full max-w-xl p-10">
        <h1 className="text-3xl font-black mb-8">Buat Akun Baru</h1>

        <div className="mb-6">
          <label className="font-black block mb-3">Nama Lengkap</label>
          <input
            className="w-full h-14 rounded-xl border border-gray-400 px-6 bg-white outline-none"
            placeholder="Masukkan Nama Lengkap"
          />
        </div>

        <div className="mb-6">
          <label className="font-black block mb-3">Email</label>
          <input
            className="w-full h-14 rounded-xl border border-gray-400 px-6 bg-white outline-none"
            placeholder="Masukkan Email"
          />
        </div>

        <div className="mb-8">
          <label className="font-black block mb-3">Password</label>
          <input
            type="password"
            className="w-full h-14 rounded-xl border border-gray-400 px-6 bg-white outline-none"
            placeholder="Masukkan 8 Karakter"
          />
        </div>

        <button
          onClick={() => goTo("login")}
          className="w-full h-14 bg-[#8735a6] text-white rounded-xl font-black"
        >
          Daftar
        </button>
      </section>
    </AuthLayout>
  );
}
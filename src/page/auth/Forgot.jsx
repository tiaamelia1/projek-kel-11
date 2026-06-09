import AuthLayout from "../../layouts/AuthLayout";

export default function Forgot({ goTo }) {
  return (
    <AuthLayout>
      <section className="w-full max-w-xl p-10">
        <h1 className="text-3xl font-black mb-2">Lupa Password</h1>
        <p className="text-gray-400 mb-8">
          Masukkan email untuk reset password.
        </p>

        <input
          className="w-full h-14 rounded-xl border border-gray-400 px-6 bg-white outline-none"
          placeholder="Masukkan Email"
        />

        <button
          onClick={() => goTo("login")}
          className="w-full h-14 bg-[#8735a6] text-white rounded-xl font-black mt-8"
        >
          Kirim
        </button>

        <button
          onClick={() => goTo("login")}
          className="w-full h-12 text-[#8735a6] font-black mt-4"
        >
          Kembali ke Login
        </button>
      </section>
    </AuthLayout>
  );
}
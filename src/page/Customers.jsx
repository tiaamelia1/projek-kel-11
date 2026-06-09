import MainLayout from "../layouts/MainLayout";
import PageHeader from "../components/PageHeader";

export default function Customers({ goTo }) {
  return (
    <MainLayout role="admin" active="manage-tenant" goTo={goTo}>
      <PageHeader
        title="Kelola Penghuni"
        rightContent={<p className="font-bold text-sm">Mei 2025</p>}
      />

      <div className="flex justify-between items-center mb-7">
        <input
          className="w-96 h-12 bg-gray-200 rounded-lg px-5 outline-none"
          placeholder="Cari nama atau kamar..."
        />

        <button className="bg-gray-300 px-5 py-3 rounded-full font-bold">
          + Tambah Penghuni
        </button>
      </div>
      <div className="bg-white border-2 border-pink-300 p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#f0f0f0] text-left">
              <th className="p-4">No</th>
              <th className="p-4">Nama</th>
              <th className="p-4">No.Kamar</th>
              <th className="p-4">No.HP</th>
              <th className="p-4">Status Pembayaran</th>
              <th className="p-4">Aksi</th>
            </tr>
          </thead>

          <tbody>
            <TenantRow no="1" name="Dinda Amelia" />
            <TenantRow no="2" name="Riska Amelia" />
            <TenantRow no="3" name="Dinda Amelia" />
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}
function TenantRow({ no, name }) {
  return (
    <tr className="border-b border-gray-100">
      <td className="p-4">{no}</td>
      <td className="p-4">{name}</td>
      <td className="p-4">A-001</td>
      <td className="p-4">0812345678</td>
      <td className="p-4">
        <span className="bg-green-100 text-green-600 rounded-full px-3 py-1 font-black">
          Lunas
        </span>
      </td>
      <td className="p-4">
        <button className="mr-2">✏️</button>
        <button>🗑️</button>
      </td>
    </tr>
  );
}
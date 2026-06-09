import MainLayout from "../layouts/MainLayout";
import RoomCard from "../components/RoomCard";
import PageHeader from "../components/PageHeader";

export default function Rooms({ goTo }) {
  return (
    <MainLayout role="user" active="rooms" goTo={goTo}>
      <PageHeader
        title="Kamar Tersedia"
        rightContent={
          <select className="w-44 h-11 rounded-lg border border-gray-300 px-3 bg-white">
            <option>Semua Tipe</option>
            <option>Standar</option>
            <option>Deluxe</option>
            <option>VIP</option>
          </select>
        }
      />

      <div className="grid grid-cols-3 gap-6">
        <RoomCard title="Kamar Standar" price="Rp 500.000" goTo={goTo} />
        <RoomCard title="Kamar Deluxe" price="Rp 700.000" goTo={goTo} />
        <RoomCard title="Kamar VIP" price="Rp 1.000.000" goTo={goTo} />
      </div>
    </MainLayout>
  );
}
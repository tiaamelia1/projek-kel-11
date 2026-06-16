import RoomCard from "../components/RoomCard";
import PageHeader from "../components/PageHeader";

export default function Rooms({ goTo }) {
  return (
    <div className="min-h-screen space-y-6 bg-[#F8FAFC]">
      <PageHeader
        title="Kamar Tersedia"
        rightContent={
          <select className="h-11 w-44 border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500">
            <option>Semua Tipe</option>
            <option>Standar</option>
            <option>Deluxe</option>
            <option>VIP</option>
          </select>
        }
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <RoomCard title="Kamar Standar" price="Rp 500.000" goTo={goTo} />
        <RoomCard title="Kamar Deluxe" price="Rp 700.000" goTo={goTo} />
        <RoomCard title="Kamar VIP" price="Rp 1.000.000" goTo={goTo} />
      </div>
    </div>
  );
}
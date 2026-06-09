import { Bed, Bath, Wifi, Wind, Shirt, Table } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import hero from "../assets/hero.png";

export default function RoomDetail({ goTo }) {
  return (
    <MainLayout role="user" active="rooms" goTo={goTo}>
      <div className="grid grid-cols-[1.2fr_1fr] gap-10">
        <div>
          <img
            src={hero}
            alt="Kamar VIP"
            className="w-full h-[420px] object-cover rounded-2xl"
          />

          <div className="grid grid-cols-3 gap-4 mt-4">
            <img
              src={hero}
              alt="Detail kamar"
              className="h-32 w-full object-cover rounded-xl"
            />
            <img
              src={hero}
              alt="Detail kamar"
              className="h-32 w-full object-cover rounded-xl"
            />
            <img
              src={hero}
              alt="Detail kamar"
              className="h-32 w-full object-cover rounded-xl"
            />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-black mb-2">Kamar VIP</h1>

          <p className="text-[#8735a6] font-black text-lg mb-6">
            Rp 1.000.000 / bulan
          </p>

          <h3 className="font-black mb-4">Fasilitas</h3>

          <div className="space-y-3 text-gray-700 mb-8">
            <Facility icon={<Bed size={18} />} text="1 Kasur" />
            <Facility icon={<Bath size={18} />} text="Kamar Mandi Dalam" />
            <Facility icon={<Wind size={18} />} text="AC" />
            <Facility icon={<Wifi size={18} />} text="Wi-Fi" />
            <Facility icon={<Table size={18} />} text="Meja Belajar" />
            <Facility icon={<Shirt size={18} />} text="Lemari Pakaian" />
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="bg-[#8735a6] text-white px-8 py-3 rounded-xl font-bold">
              Hubungi Pemilik
            </button>

            <button className="border border-[#8735a6] text-[#8735a6] px-8 py-3 rounded-xl font-bold">
              Login / Daftar untuk Booking
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function Facility({ icon, text }) {
  return (
    <p className="flex items-center gap-3">
      {icon}
      {text}
    </p>
  );
}
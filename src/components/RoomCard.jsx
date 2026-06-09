import { Bed, Bath, Wifi, Wind } from "lucide-react";
import hero from "../assets/hero.png";

export default function RoomCard({ title, price, goTo }) {
  return (
    <div className="bg-white border border-gray-300 rounded-xl overflow-hidden shadow-sm">
      <img src={hero} alt={title} className="w-full h-44 object-cover" />

      <div className="p-4">
        <h3 className="font-black mb-1">{title}</h3>

        <p className="text-[#8735a6] font-black mb-3">{price} / bulan</p>

        <div className="space-y-2 text-sm text-gray-700">
          <p className="flex items-center gap-2">
            <Bed size={16} /> 1 Kasur
          </p>
          <p className="flex items-center gap-2">
            <Bath size={16} /> Kamar Mandi Dalam
          </p>
          <p className="flex items-center gap-2">
            <Wifi size={16} /> Wi-Fi
          </p>
          <p className="flex items-center gap-2">
            <Wind size={16} /> AC
          </p>
        </div>

        <button
          onClick={() => goTo("room-detail")}
          className="w-full mt-4 bg-[#8735a6] text-white py-3 rounded-xl font-bold"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import RoomCard from "../components/RoomCard";

export default function GuestDashboard() {
  const navigate = useNavigate();

  const rooms = [
    {
      id: 1,
      name: "Kamar A01",
      price: "Rp800.000",
      status: "Kosong",
      facility: "Kasur, Lemari, WiFi, Kamar Mandi Dalam",
    },
    {
      id: 2,
      name: "Kamar A02",
      price: "Rp900.000",
      status: "Kosong",
      facility: "AC, WiFi, Lemari, Kamar Mandi Dalam",
    },
    {
      id: 3,
      name: "Kamar A03",
      price: "Rp750.000",
      status: "Terisi",
      facility: "Kasur, Lemari, WiFi",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="px-8 py-10 bg-blue-600 text-white">
        <h1 className="text-3xl font-bold mb-3">
          Selamat Datang di SiMaKos
        </h1>
        <p className="mb-5">
          Cari kamar kos, lihat detail fasilitas, dan lakukan pemesanan kamar.
        </p>

        <button
          onClick={() => navigate("/rooms")}
          className="bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold"
        >
          Lihat Kamar
        </button>
      </section>

      <section className="px-8 py-8">
        <h2 className="text-2xl font-bold mb-5">Daftar Kamar Tersedia</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-xl shadow p-5 border"
            >
              <div className="h-36 bg-blue-100 rounded-lg mb-4 flex items-center justify-center text-5xl">
                🏠
              </div>

              <h3 className="text-xl font-bold">{room.name}</h3>
              <p className="text-gray-600">{room.facility}</p>
              <p className="font-semibold mt-2">{room.price} / bulan</p>

              <span
                className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${
                  room.status === "Kosong"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {room.status}
              </span>

              <button
                onClick={() => navigate(`/room-detail/${room.id}`)}
                className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg"
              >
                Detail / Pesan
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
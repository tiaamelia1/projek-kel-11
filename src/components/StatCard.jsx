export default function StatCard({ title, value, color = "purple" }) {
  const colors = {
    purple: "border-[#8735a6] text-[#8735a6]",
    green: "border-green-600 text-green-600",
    orange: "border-orange-400 text-orange-400",
  };

  return (
    <div className={`bg-white border-2 rounded-xl p-4 ${colors[color]}`}>
      <p className="text-xs font-bold text-gray-500 mb-2">{title}</p>
      <h2 className="text-2xl font-black">{value}</h2>
    </div>
  );
}
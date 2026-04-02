const colorMap = {
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  green: "bg-green-500/10 border-green-500/20 text-green-400",
  red: "bg-red-500/10 border-red-500/20 text-red-400",
  yellow: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
  purple: "bg-purple-500/10 border-purple-500/20 text-purple-400",
};

export default function StatCard({ title, value, color = "blue" }) {
  return (
    <div className={`p-4 rounded-xl border ${colorMap[color]}`}>
      <h2 className="text-gray-400 text-sm">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

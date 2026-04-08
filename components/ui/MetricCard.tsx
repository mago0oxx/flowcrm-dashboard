interface MetricCardProps {
  title: string;
  value: string;
}

export default function MetricCard({
  title,
  value,
}: MetricCardProps) {
  return (
    <div className="bg-slate-900 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300 border border-slate-800">
      <h3 className="text-slate-400">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}
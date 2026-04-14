export default function Card({ title, value, icon }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm text-slate-400 font-medium">{title}</h3>
          <p className="text-3xl font-extrabold mt-2 text-slate-800">{value}</p>
        </div>
        {icon && <span className="text-3xl">{icon}</span>}
      </div>
    </div>
  );
}

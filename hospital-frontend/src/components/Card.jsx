export default function Card({ title, value, icon, color = "blue" }) {
  const colorMaps = {
    blue: "from-blue-500 to-indigo-600 bg-blue-50 text-blue-600",
    emerald: "from-emerald-500 to-teal-600 bg-emerald-50 text-emerald-600",
    amber: "from-amber-400 to-orange-500 bg-amber-50 text-amber-600",
    purple: "from-purple-500 to-violet-600 bg-purple-50 text-purple-600",
    slate: "from-slate-600 to-slate-800 bg-slate-50 text-slate-600",
  };

  const selectedCol = colorMaps[color] || colorMaps.blue;

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center space-x-5 relative overflow-hidden group hover:border-blue-200 transition-all duration-300">
      <div className={`w-14 h-14 ${selectedCol.split(' ').slice(2).join(' ')} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition duration-300 shrink-0`}>
        {icon}
      </div>
      <div>
        <h3 className="text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase leading-none mb-2">
          {title}
        </h3>
        <p className="text-2xl font-black text-slate-800 tracking-tight leading-none">
          {value}
        </p>
      </div>
      
      {/* Decorative background element */}
      <div className={`absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-gradient-to-br ${selectedCol.split(' ').slice(0, 2).join(' ')} opacity-[0.03] group-hover:scale-150 transition duration-700`}></div>
    </div>
  );
}

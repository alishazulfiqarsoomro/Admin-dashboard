import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const StatCard = ({ title, value, growth, icon: Icon, color, isLoss }) => {
  const colorMap = {
    cyan: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-500",
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-500",
    purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-500",
    indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-500",
  };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white p-7 rounded-[2rem] border border-slate-200/60 shadow-xs hover:shadow-xl hover:shadow-slate-100/80 transition-all group text-left"
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`p-3.5 rounded-2xl transition-colors duration-300 ${colorMap[color]} group-hover:text-white shadow-xs`}
        >
          <Icon size={22} />
        </div>
        <div
          className={`flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-lg ${isLoss ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}`}
        >
          {isLoss ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}
          {growth}
        </div>
      </div>
      <div>
        <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">
          {title}
        </p>
        <h2 className="text-3xl font-black text-slate-900 mt-1 tracking-tight">
          {value}
        </h2>
      </div>
    </motion.div>
  );
};

export default StatCard;

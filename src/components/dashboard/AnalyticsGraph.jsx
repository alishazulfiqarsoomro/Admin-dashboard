import { motion } from "framer-motion";

const AnalyticsGraph = () => {
  const graphData = [65, 45, 75, 55, 95, 85, 100];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white border border-slate-200/60 rounded-[2.5rem] p-8 shadow-xs text-left"
    >
      <div className="flex justify-between items-center mb-10">
        <h3 className="font-bold text-slate-900 text-lg">Sales Analytics 📈</h3>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">
            Live Revenue
          </span>
        </div>
      </div>

      <div className="w-full h-64 flex items-end justify-between gap-3 px-2 relative border-b border-slate-100">
        {graphData.map((h, i) => (
          <div
            key={i}
            className="flex-1 flex flex-col items-center group relative h-full justify-end"
          >
            {/* Smooth dynamic tooltip box */}
            <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 text-white text-[10px] font-bold py-1 px-2.5 rounded-lg z-10 shadow-lg pointer-events-none scale-95 group-hover:scale-100">
              ${h * 200}
            </div>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, ease: "circOut", delay: i * 0.05 }}
              className="w-full max-w-[36px] bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-t-xl group-hover:from-cyan-400 transition-all cursor-pointer shadow-xs"
            />
            <span className="absolute -bottom-7 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
              Day {i + 1}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AnalyticsGraph;

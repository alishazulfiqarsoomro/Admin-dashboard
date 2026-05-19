import { motion } from "framer-motion";
import { ShoppingCart, Package, ArrowDownRight, Settings } from "lucide-react";

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      user: "Sarah K.",
      action: "ordered a new laptop",
      time: "2m ago",
      icon: ShoppingCart,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      id: 2,
      user: "System",
      action: "Inventory restocked",
      time: "15m ago",
      icon: Package,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      id: 3,
      user: "John Doe",
      action: "refunded #1245 order",
      time: "1h ago",
      icon: ArrowDownRight,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
    {
      id: 4,
      user: "Alisha 👑",
      action: "updated store settings",
      time: "3h ago",
      icon: Settings,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="bg-white border border-slate-200/60 rounded-[2.5rem] p-8 shadow-xs text-left"
    >
      <h3 className="font-bold text-slate-900 text-lg mb-8">
        Activity Feed ✨
      </h3>
      <div className="space-y-7">
        {activities.map((item, idx) => (
          <div key={item.id} className="flex gap-4 relative group">
            {idx !== activities.length - 1 && (
              <div className="absolute left-5 top-11 w-[2px] h-8 bg-slate-100 group-hover:bg-slate-200 transition-colors"></div>
            )}
            <div
              className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center shrink-0 border border-white shadow-xs`}
            >
              <item.icon size={16} className={item.color} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800 leading-tight truncate">
                {item.user}{" "}
                <span className="font-medium text-slate-400">
                  {item.action}
                </span>
              </p>
              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-wider">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ActivityFeed;

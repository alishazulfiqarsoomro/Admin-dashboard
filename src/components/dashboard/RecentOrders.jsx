import { motion } from "framer-motion";
import { Eye, ExternalLink } from "lucide-react";

const RecentOrders = () => {
  const recentOrders = [
    {
      id: "#ORD-7742",
      customer: "Ayesha Khan",
      product: "iPhone 15 Pro",
      amount: "$999.00",
      status: "Delivered",
    },
    {
      id: "#ORD-8851",
      customer: "Zain Ahmed",
      product: "MacBook Air",
      amount: "$1,299.00",
      status: "Pending",
    },
    {
      id: "#ORD-9920",
      customer: "Fatima Ali",
      product: "AirPods Max",
      amount: "$549.00",
      status: "Shipped",
    },
    {
      id: "#ORD-1102",
      customer: "Bilal Raza",
      product: "Apple Watch",
      amount: "$399.00",
      status: "Cancelled",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white border border-slate-200/60 rounded-[2.5rem] p-8 shadow-xs text-left"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="font-bold text-slate-900 text-xl">Recent Orders 🛒</h3>
          <p className="text-slate-400 text-xs mt-0.5">
            Manage and track your latest customer orders.
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-1.5 text-cyan-600 font-bold text-xs hover:bg-cyan-50 border border-transparent hover:border-cyan-100 px-4 py-2 rounded-xl transition-all self-start sm:self-center">
          View All Orders <ExternalLink size={13} />
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl">
        <table className="w-full text-left border-separate border-spacing-y-2.5 min-w-[600px]">
          <thead>
            <tr className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.12em]">
              <th className="px-5 py-2">Order ID</th>
              <th className="px-5 py-2">Customer</th>
              <th className="px-5 py-2">Product</th>
              <th className="px-5 py-2">Amount</th>
              <th className="px-5 py-2">Status</th>
              <th className="px-5 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order, idx) => (
              <motion.tr
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={order.id}
                className="bg-slate-50/60 hover:bg-slate-100/40 transition-colors rounded-xl overflow-hidden group"
              >
                <td className="px-5 py-4 text-xs font-bold text-slate-900 rounded-l-2xl border-y border-l border-transparent group-hover:border-slate-200/40">
                  {order.id}
                </td>
                <td className="px-5 py-4 text-xs font-semibold text-slate-700 border-y border-transparent">
                  {order.customer}
                </td>
                <td className="px-5 py-4 text-xs font-medium text-slate-500 border-y border-transparent">
                  {order.product}
                </td>
                <td className="px-5 py-4 text-xs font-bold text-slate-900 border-y border-transparent">
                  {order.amount}
                </td>
                <td className="px-5 py-4 border-y border-transparent">
                  <span
                    className={`px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider block w-fit shadow-3xs
                    ${
                      order.status === "Delivered"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-200/50"
                        : order.status === "Pending"
                          ? "bg-amber-50 text-amber-600 border border-amber-200/50"
                          : order.status === "Cancelled"
                            ? "bg-rose-50 text-rose-600 border border-rose-200/50"
                            : "bg-blue-50 text-blue-600 border border-blue-200/50"
                    }
                  `}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right rounded-r-2xl border-y border-r border-transparent group-hover:border-slate-200/40">
                  <button className="p-2 bg-white group-hover:bg-slate-900 text-slate-400 group-hover:text-white rounded-xl transition-all duration-200 shadow-3xs border border-slate-100 group-hover:border-slate-900">
                    <Eye size={14} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RecentOrders;

import { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import StatCard from "./components/dashboard/StatCard";
import AnalyticsGraph from "./components/dashboard/AnalyticsGraph";
import ActivityFeed from "./components/dashboard/ActivityFeed";
import RecentOrders from "./components/dashboard/RecentOrders";

import { TrendingUp, ShoppingCart, Users, CreditCard } from "lucide-react";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans selection:bg-cyan-100 selection:text-cyan-900 antialiased overflow-x-hidden">
      {/* Structural Framework Navigation nodes */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col md:ml-72 transition-all duration-300 min-w-0">
        <Header setIsOpen={setSidebarOpen} />

        {/* Core Screen View Bounds */}
        <main className="p-4 md:p-10 space-y-8 max-w-[1600px] mx-auto w-full">
          {/* Welcome Dashboard Block Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
          >
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Welcome Back, Alisha! 👑
              </h1>
              <p className="text-slate-400 text-sm font-medium mt-0.5">
                Here's what's happening with your store metrics today.
              </p>
            </div>

            <div className="flex gap-2.5">
              <button className="px-4 py-2.5 bg-white border border-slate-200/80 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-3xs cursor-pointer">
                Export
              </button>
              <button className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-md shadow-slate-200/60 cursor-pointer">
                + New Product
              </button>
            </div>
          </motion.div>

          {/* Matrix Operational Stats Layer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="Total Revenue"
              value="$84,245"
              growth="+12.5%"
              icon={TrendingUp}
              color="cyan"
            />
            <StatCard
              title="Active Orders"
              value="1,240"
              growth="+4.3%"
              icon={ShoppingCart}
              color="blue"
            />
            <StatCard
              title="New Customers"
              value="452"
              growth="-2.1%"
              icon={Users}
              color="purple"
              isLoss
            />
            <StatCard
              title="Avg. Order Value"
              value="$72.50"
              growth="+8.1%"
              icon={CreditCard}
              color="indigo"
            />
          </div>

          {/* Graphical Split Segment */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AnalyticsGraph />
            </div>
            <div>
              <ActivityFeed />
            </div>
          </div>

          {/* Data Records Ledger Layer */}
          <RecentOrders />
        </main>
      </div>
    </div>
  );
};

export default App;

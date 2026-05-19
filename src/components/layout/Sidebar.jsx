import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  BarChart3,
  Settings,
  Package,
  X,
  ChevronRight,
  LogOut,
  HelpCircle,
} from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }) => {
  // Navigation Configuration
  const menuGroups = [
    {
      group: "Main",
      items: [
        { name: "Dashboard", icon: LayoutDashboard, badge: null, active: true },
        { name: "Products", icon: Package, badge: "12", active: false },
        { name: "Orders", icon: ShoppingBag, badge: "New", active: false },
        { name: "Customers", icon: Users, badge: null, active: false },
      ],
    },
    {
      group: "Analytics",
      items: [
        { name: "Sales Report", icon: BarChart3, badge: null, active: false },
        { name: "Settings", icon: Settings, badge: null, active: false },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Overlay with Backdrop Blur */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-slate-950 text-white z-50 flex flex-col border-r border-slate-800 transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo Section */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500 p-2 rounded-xl shadow-lg shadow-cyan-500/20">
              <Package size={22} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">
              Pro<span className="text-cyan-400">Dash</span>
            </h1>
          </div>
          <button
            className="md:hidden p-1 hover:bg-slate-800 rounded"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Navigation Area */}
        <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-8 scrollbar-hide">
          {menuGroups.map((group, idx) => (
            <div key={idx}>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 px-2">
                {group.group}
              </p>
              <div className="space-y-1">
                {group.items.map((item, i) => (
                  <button
                    key={i}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group
                      ${
                        item.active
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                          : "text-slate-400 hover:bg-slate-900 hover:text-white border border-transparent"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon
                        size={20}
                        className={
                          item.active
                            ? "text-cyan-400"
                            : "group-hover:text-white"
                        }
                      />
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold
                        ${item.badge === "New" ? "bg-orange-500 text-white" : "bg-slate-800 text-slate-300"}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Profile/Action Section */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button className="w-full flex items-center gap-3 p-3 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition">
            <HelpCircle size={20} />
            <span className="text-sm font-medium">Support</span>
          </button>

          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-2xl border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold truncate text-white">
                Admin User
              </p>
              <p className="text-[10px] text-slate-500 truncate">
                admin@ecom.com
              </p>
            </div>
            <button className="text-slate-500 hover:text-red-400">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

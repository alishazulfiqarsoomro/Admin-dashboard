import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Bell,
  Menu,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Globe,
  Command,
} from "lucide-react";

const Header = ({ setIsOpen }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 md:px-8">
      {/* Left: Mobile Menu & Search */}
      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl md:hidden"
        >
          <Menu size={24} />
        </motion.button>

        {/* VIP Search Bar with Emoji */}
        <motion.div
          animate={{ width: isSearchFocused ? 320 : 240 }}
          className="hidden md:flex items-center bg-slate-100/80 border border-slate-200 px-3 py-2 rounded-2xl group focus-within:ring-2 focus-within:ring-cyan-500/20 focus-within:bg-white transition-all"
        >
          <Search
            size={18}
            className="text-slate-400 group-focus-within:text-cyan-500"
          />
          <input
            type="text"
            placeholder="Search anything... ✨"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full placeholder:text-slate-400"
          />
          <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">
            <Command size={10} className="text-slate-400" />
            <span className="text-[10px] font-bold text-slate-400">K</span>
          </div>
        </motion.div>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-2 md:gap-5">
        {/* Language/Globe */}
        <button className="hidden sm:flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-xl text-slate-600 transition">
          <Globe size={18} />
          <span className="text-xs font-semibold uppercase tracking-wider">
            EN
          </span>
        </button>

        {/* Animated Notification Bell */}
        <motion.button
          whileHover={{ rotate: 15 }}
          className="relative p-2.5 text-slate-600 hover:bg-slate-100 rounded-2xl transition"
        >
          <Bell size={22} />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white ring-2 ring-rose-500/20"></span>
        </motion.button>

        <div className="h-8 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>

        {/* Profile Dropdown */}
        <div className="relative">
          <motion.button
            onClick={() => setShowProfile(!showProfile)}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 p-1.5 pr-3 hover:bg-slate-100 rounded-2xl transition border border-transparent hover:border-slate-200"
          >
            <div className="relative">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alisha"
                alt="Profile"
                className="w-9 h-9 rounded-xl bg-cyan-100 border border-cyan-200"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="hidden md:block text-left">
              {/* Alisha Name with Emoji 👑 */}
              <p className="text-xs font-bold text-slate-800 flex items-center gap-1 leading-none">
                Alisha 👑
              </p>
              <p className="text-[10px] font-medium text-slate-500 mt-1 uppercase tracking-tighter">
                Premium Merchant ✨
              </p>
            </div>
            <ChevronDown
              size={14}
              className={`text-slate-400 transition-transform duration-300 ${showProfile ? "rotate-180" : ""}`}
            />
          </motion.button>

          {/* Profile Menu Dropdown */}
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-3xl shadow-2xl shadow-slate-200/50 p-2 overflow-hidden"
              >
                <div className="px-4 py-3 mb-1 border-b border-slate-50">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Settings ✨
                  </p>
                </div>

                <DropdownItem icon={User} label="My Profile 👩‍💻" />
                <DropdownItem icon={Settings} label="Preferences ⚙️" />
                <div className="my-2 border-t border-slate-100"></div>
                <DropdownItem
                  icon={LogOut}
                  label="Sign Out 🚪"
                  variant="danger"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

const DropdownItem = ({ icon: Icon, label, variant }) => (
  <motion.button
    whileHover={{ x: 4, backgroundColor: "#f8fafc" }}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-colors
      ${variant === "danger" ? "text-rose-500 hover:text-rose-600" : "text-slate-600 hover:text-slate-900"}`}
  >
    <Icon size={18} />
    <span className="text-sm font-semibold">{label}</span>
  </motion.button>
);

export default Header;

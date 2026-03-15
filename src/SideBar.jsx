import React from 'react'
import { 
  Search, LayoutDashboard, FolderKanban, Calendar, 
  BarChart2, Users, LifeBuoy, Settings, Bell, 
  ChevronDown, MoreVertical, Moon, Sun, Filter,
  ArrowUpRight, ArrowDownRight, Download, Sliders,
  CheckCircle2, Trash2, Edit2
} from 'lucide-react';

import { motion } from 'motion/react';
const SideBar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: FolderKanban, label: 'Projects', active: false },
    { icon: Calendar, label: 'Calendar', active: false },
    { icon: BarChart2, label: 'Reporting', active: false },
    { icon: Users, label: 'Employees', active: false },
  ];

  return (
    <motion.aside      
        initial={{ x: -50, opacity: 0, filter: 'blur(5px)' }}
        animate={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} 
        className="w-64 h-screen fixed left-0 top-0 border-r border-white/10 border-px  flex flex-col p-6 z-50"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-gradient-to-tr from-gray-200 to-gray-400 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-black rounded-sm transform rotate-45" />
        </div>
        <span className="text-xl font-bold text-white tracking-wide">Apex</span>
        <div className="ml-auto">
          <MoreVertical size={16} className="text-gray-500" />
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-8 group">
        <Search className="absolute left-3 top-2.5 text-gray-500 w-4 h-4 group-hover:text-white transition-colors" />
        <input 
          type="text" 
          placeholder="Search" 
          className="w-full bg-[#151924] text-sm text-gray-300 rounded-lg pl-10 pr-4 py-2 border border-transparent focus:border-indigo-500/50 focus:outline-none transition-all placeholder-gray-600"
        />
        <div className="absolute right-2 top-2 flex gap-1">
          <span className="text-[10px] bg-[#252836] text-gray-500 px-1.5 py-0.5 rounded border border-gray-700">⌘ K</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-1">
        <div className="text-xs font-semibold text-gray-500 mb-4 px-2">MAIN</div>
        {navItems.map((item, idx) => (
          <button 
            key={idx}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-300 group relative overflow-hidden
              ${item.active 
                ? 'text-white bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.15)] border border-indigo-500/20' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
          >
            {item.active && (
              <motion.div layoutId="activeNav" className="absolute left-0 top-0 bottom-0 w-0.5 bg-indigo-200 shadow-[0_0_10px_#6366f1]" />
            )}
            <item.icon size={18} className={item.active ? 'text-indigo-400' : 'group-hover:text-gray-200'} />
            {item.label}
          </button>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="mt-auto space-y-6">
        {/* QR Card */}
        <div className="glass-card p-4 rounded-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40 pointer-events-none" />
          <div className="relative z-10">
            <h4 className="text-xs  text-gray-300 mb-1">Verify this device</h4>
            <p className="text-[10px] text-gray-500 mb-3 leading-relaxed">Open the app and scan the QR code below.</p>
            <div className="bg-white p-2 rounded-lg w-fit mx-auto shadow-lg">
              {/* Simulated QR Code */}
              <div className="w-16 h-16 bg-white flex flex-wrap content-start gap-0.5 overflow-hidden">
                 <img className='h-full w-full object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtaxAQ29MX7XMyl_OU4zlFbmYHPxHreNM0dA&s"></img>
              </div>
            </div>
            <button className="mt-3 w-full text-[10px] bg-[#252836] hover:bg-[#2d3042] text-gray-300 py-1.5 rounded border border-gray-700 transition-colors">
              Verify another way
            </button>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};
export default SideBar
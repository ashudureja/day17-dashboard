import React, { useState } from 'react';
import { 
  Search, LayoutDashboard, FolderKanban, Calendar, 
  BarChart2, Users, LifeBuoy, Settings, Bell, 
  ChevronDown, MoreVertical, Moon, Sun, Filter,
  ArrowUpRight, ArrowDownRight, Download, Sliders,
  CheckCircle2, Trash2, Edit2
} from 'lucide-react';
import GlowBarSVG from './GlowBarSvg';
import ChartIcon from './ChartIcon';
import Light from './Light';
import RevenueCard from './RevenueCard';
import StatCard from './StatCard';
import CustomerRatingCard from './CustomerRatingCard';
import UserInsightCard from './UserInsightCard';
import ImpressionsCard from './ImpressionCard';
import EmployeeTable from './EmployeeTable';
import SideBar from './SideBar';
import { motion } from 'motion/react';

/* ✨ MOTION DESIGN SYSTEM
  Centralized variants for consistent, staggered, elegant motion.
*/
const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};



const headerSlideDown = {
  hidden: { y: -20, opacity: 0, filter: 'blur(5px)' },
  show: { 
    y: 0, 
    opacity: 1, 
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

/* 🎨 THEME CONFIGURATION */
const StyleVariables = () => (
  <style>{`
    .ambient-glow {
      position: absolute;
      top: -100px;
      right: -100px;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(15, 17, 26, 0) 70%);
      filter: blur(60px);
      z-index: 0;
      pointer-events: none;
    }

     .ambient-glow2 {
      position: absolute;
      top: 0px;
      left: 0x;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(15, 17, 26, 0) 70%);
      filter: blur(60px);
      z-index: 0;
      pointer-events: none;
    }
  `}</style>
);















const Header = () => {
  return (
    <motion.header 
      variants={headerSlideDown}
      className="flex justify-between items-center mb-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Time Filter */}
        <div className="glass-card rounded-lg p-1 flex items-center">
          {['12 months', '30 days', '7 days', '24 hours'].map((period, i) => (
            <button 
              key={period} 
              className={`px-3 py-1.5 text-xs  rounded-md transition-all ${i === 0 ? 'bg-[#252836] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
           <button className="glass-card p-2 rounded-lg text-gray-400 hover:text-white transition-colors flex items-center gap-2 px-3">
             <Calendar size={16} /> <span className="text-xs">Select dates</span>
           </button>
           <button className="glass-card p-2 rounded-lg text-gray-400 hover:text-white transition-colors flex items-center gap-2 px-3">
             <Filter size={16} /> <span className="text-xs">Filters</span>
           </button>
        </div>

        {/* Profile/Theme */}
        <div className="flex items-center gap-4 pl-4 border-l border-gray-800">
           <div className="glass-card rounded-full p-1 flex items-center gap-1">
             <button className="p-1.5 rounded-full bg-[#252836] text-yellow-400 shadow-sm"><Moon size={14} /></button>
             <button className="p-1.5 rounded-full text-gray-500 hover:text-white"><Sun size={14} /></button>
           </div>
           <button className="relative text-gray-400 hover:text-white">
             <Bell size={20} />
             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0f111a]"></span>
           </button>
           <div className="flex items-center gap-3">
             <div className="text-right hidden md:block">
               <div className="text-sm text-white ">Ahmed Ali</div>
               <div className="text-xs text-gray-500">Admin</div>
             </div>
             <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-9 h-9 rounded-full border border-gray-700" />
           </div>
        </div>
      </div>
    </motion.header>
  );
};


// --- Main Layout ---

export default function Dashboard() {
  return (
    <div className="flex min-h-screen font-[f2] bg-[#0f111a]   text-gray-100 selection:bg-indigo-500/30 overflow-hidden relative">
      <div className='h-px w-full bg-white/10 top-20 left-0 absolute'></div>
      <img className="absolute top-0 left-0 h-80 md:h-170  dark:block" src="./Light2.png"></img>
      <img className="absolute top-0 right-0 h-80 md:h-170  dark:block" src="./light3.png"></img>
      <StyleVariables />
      
      {/* Ambient Top Right Glow */}
      <div className="ambient-glow" />
      <div className="ambient-glow2" />

      <SideBar />

      <motion.main 
        variants={containerStagger}
        initial="hidden"
        animate="show"
        className="flex-1 ml-64 p-8 h-screen overflow-y-auto relative z-10"
      >
        <Header />

        <div className="max-w-7xl mx-auto space-y-6">
           
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Today's revenue" value="$1,280" change="10%" isPositive={true} />
            <StatCard title="Today's orders" value="140" change="12%" isPositive={true} />
            <StatCard title="Avg. order value" value="$91.42" change="2%" isPositive={false} />
          </div>

          {/* Middle Complex Grid */}
          <div className="grid grid-cols-12 gap-6 h-auto">
            
            {/* Left Col: Total Revenue */}
            <div className="col-span-12 lg:col-span-4">
              <RevenueCard />
            </div>

            {/* Middle Col: Rating & Insight */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
              <CustomerRatingCard />
              <div className="flex-1">
                 <UserInsightCard />
              </div>
            </div>

            {/* Right Col: Impressions */}
            <div className="col-span-12 lg:col-span-4">
              <ImpressionsCard />
            </div>
          </div>

          {/* Bottom Table */}
          <EmployeeTable />
        </div>
      </motion.main>
    </div>
  );
}
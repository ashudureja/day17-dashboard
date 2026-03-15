import React from 'react'
import { 
  Search, LayoutDashboard, FolderKanban, Calendar, 
  BarChart2, Users, LifeBuoy, Settings, Bell, 
  ChevronDown, MoreVertical, Moon, Sun, Filter,
  ArrowUpRight, ArrowDownRight, Download, Sliders,
  CheckCircle2, Trash2, Edit2
} from 'lucide-react';
import { motion } from 'motion/react';

const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 10, 
    filter: 'blur(10px)' 
  },
  show: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { 
      type: "spring", 
      stiffness: 40, 
      damping: 15,
      mass: 1
    }
  }
};

const StatCard = ({ title, value, change, isPositive }) => (
  <motion.div 
    variants={fadeInUp}
    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }} 
    className="bg-[#151924] shadow-2xl shadow-black  rounded-2xl p-5  transition-all duration-300 group relative overflow-hidden"
  >
    <div className='bg-linear-to-l h-px w-20 mix-blend-plus-lighter absolute from-transparent via-white/40 to-transparent top-0 left-70'></div>
     <div className='absolute h-20 w-20 rounded-ful top-0  left-1/2 bg-[conic-gradient(from_0deg,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.35)_180deg,rgba(255,255,255,0)_360deg)] blur-2xl mix-blend-plus-lighter' ></div>
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-gray-400 text-sm ">{title}</h3>
      <MoreVertical size={16} className="text-gray-600 cursor-pointer" />
    </div>
    <div className="flex items-end  justify-between">
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-4xl  bg-clip-text bg-gradient-to-b from-white to-gray-500 relative z-5 text-transparent"
      >
        {value}
      </motion.div>
      <div className={`flex shadow-brand drop-shadow-2xl border border-white/10  drop-shadow-black items-center gap-1 px-2 py-1 rounded text-xs font-bold ${isPositive ? ' text-emerald-400 ' : ' text-red-400'}`}>
        {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {change}
      </div>
    </div>
  </motion.div>
);


export default StatCard
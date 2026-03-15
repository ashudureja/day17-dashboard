import React from 'react'
import { 
  Sliders,
 
} from 'lucide-react';
import GlowBarSVG from './GlowBarSvg';
import { motion } from 'motion/react';

const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 30, 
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

const RevenueCard = () => {
  return (
  <motion.div 
    variants={fadeInUp}
    className="bg-linear-to-b from-[#242632] to-[#151924]  shadow-2xl shadow-black border-t border-white/10 pb-7 rounded-2xl p-6 relative overflow-hidden"
  >
    <div className='absolute h-30 w-30 rounded-full left-1/2 bg-[conic-gradient(from_0deg,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.15)_180deg,rgba(255,255,255,0)_360deg)] blur-2xl mix-blend-plus-lighter' ></div>
    <div className='bg-linear-to-l h-px w-30 mix-blend-plus-lighter absolute from-transparent via-white/80 to-transparent top-0 left-50'></div>
    <div className='rounded-full blur-[50px] absolute bg-gray-950 h-full w-15 right-0 top-0'></div>
     <div className='rounded-full blur-[50px] absolute bg-zinc-950 h-full w-3 left-0 top-0'></div>

    <div className="flex fle justify-between items-start mb-6">
      <div>
        <h3 className="text-gray-200 text-sm  mb-1">Total Revenue</h3>
        <div className="flex flex-col items-baseline gap-2">
           <span className="text-5xl bg-clip-text bg-gradient-to-b from-white to-gray-500 relative z-5 text-transparent ">$ 67K</span>
           <div className="flex gap-2 text-xs">
             <span className="text-gray-300 ">Monthly</span>
             <span className="text-gray-500">Yearly</span>
           </div>
        </div>
      </div>
      <button className="p-2 rounded-lg shadow-brand bg-[#1f212e] text-gray-400 hover:text-white border border-gray-700/50">
        <Sliders size={16} />
      </button>
    </div>

    <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
      <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
      Revenue till <span className='text-gray-300'>14th Sep</span>
    </div>

    {/* Progress Bar */}
    <div className="h-3 border bg-gray-900 border-white/5 w-full  rounded-full mb-3 relative shadow-inner">
      <motion.div 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
        className='absolute -left-3.5 -top-2'
      >
        <GlowBarSVG/>
      </motion.div>
    </div>
    <h3 className='text-gray-500 tracking-tighter text-xs '>Best Sales of the Month</h3>

    {/* Stats Grid */}
    <div className="grid relative pt-7  grid-cols-4 gap-4 mt-8">
       <div className='bg-gray-700/70  h-px w-400 mix-blend-plus-lighter  to-transparent top-0 -left-20 absolute '></div>

      {[
        { label: 'Top sales', val: '9K' },
        { label: 'Additional ', val: '40K' },
        { label: 'Best sales', val: '03K' },
        { label: 'Other sales', val: '10K' }
      ].map((stat, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + (i * 0.1) }}
        >
          <div className="text-[10px] text-white/30 tracking-tighter mb-1">{stat.label}</div>
          <div className="text-sm  text-blue-100">{stat.val}</div>
        </motion.div>
      ))}
    </div>

    {/* Actions */}
    <div className="grid grid-cols-2 gap-3 mt-6">
         <button className="h-full shadow-brand drop-shadow-2xl  drop-shadow-black w-full relative z-10  rounded-lg border border-white/5 text-xs  text-gray-400">
        Download
      </button>
      <button className="py-2 rounded-lg drop-shadow-2xl shadow-brand drop-shadow-black text-xs  border border-white/5 ">
        Track sales
      </button>
    </div>
  </motion.div>
);
}

export default RevenueCard
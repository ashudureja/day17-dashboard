import React from 'react'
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

const ImpressionsCard = () => (
  <motion.div 
    variants={fadeInUp}
    className=" rounded-2xl relative p-5  flex flex-col h-full bg-linear-to-br from-[#171b26] to-[#151924]  shadow-2xl shadow-black"
  >
     <div className='absolute h-50 w-50 rounded-full left-30 bg-[conic-gradient(from_0deg,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.25)_180deg,rgba(255,255,255,0)_360deg)] blur-2xl mix-blend-plus-lighter' ></div>
    <div className='bg-linear-to-l from-transparent via-white/80 to-transparent h-px w-30 mix-blend-plus-lighter absolute  top-0 left-50'></div>
    <div className='rounded-full blur-[50px] absolute bg-gray-900 h-full w-15 right-0 top-0'></div>
     <div className='rounded-full blur-[90px] absolute bg-gray-950 h-full w-10 left-0 top-0'></div>
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-gray-400 text-sm ">Impressions overview</h3>
      <button className="text-[10px] shadow-brand text-gray-400 border border-white/5 px-2 py-1 rounded hover:text-white transition-colors">See All</button>
    </div>

    <div className="mb-6">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center text-[10px] text-gray-400 border border-gray-700">$</div>
        <div className="text-[10px] text-gray-500 font-semibold tracking-wider">ACME TECH INC. (ACME)</div>
      </div>
      <div className="text-4xl bg-clip-text bg-gradient-to-b from-white to-gray-500 relative z-5 text-transparent ">$440,364.20</div>
    </div>

    {/* Tabs */}
    <div className="flex bg-[#1a1d2d] p-1 rounded-lg mb-8">
      {['5D', '2W', '1M', '6M', '1Y'].map((t, i) => (
        <button key={t} className={`flex-1 py-1 text-[10px] rounded  ${i === 2 ? 'bg-[#252836] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>
          {t}
        </button>
      ))}
    </div>

    {/* Bar Chart */}
    <div className="flex-1 flex items-end justify-between gap-3 px-2">
      {/* Y-Axis Labels */}
      <div className="flex flex-col justify-between h-32 text-[9px] text-gray-600 pb-6">
        <span>12.5k</span>
        <span>10k</span>
        <span>7.5k</span>
        <span>5k</span>
        <span>2.5k</span>
        <span>0</span>
      </div>
      
      {/* Bars */}
      {[40, 65, 55, 80, 45, 90, 60].map((height, i) => (
        <motion.div 
          key={i} 
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: i * 0.05 + 0.3, type: "spring", bounce: 0.2 }}
          className="flex-1 flex flex-col justify-end h-40 group relative"
          style={{ originY: 1 }}
        >
          <motion.div 
           initial={{ height: 0 }}
      animate={{ height: `${height}%` }}
    transition= {{ 
      type: "spring", 
      stiffness: 40, 
      damping: 15,
      mass: 1
    }}
            className="w-full   rounded-t-sm relative transition-all duration-300 group-hover:brightness-125"
            style={{ 
             
              background: `linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(99,102,241,0.6) 30%, rgba(99,102,241,0.1) 100%)` 
            }}
          >
            {/* Top Glow */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-white blur-[1px] opacity-100" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-white blur-[1px] opacity-100" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);


export default ImpressionsCard
import React from 'react'
import { motion } from 'motion/react';
import ChartIcon from './ChartIcon';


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

const CustomerRatingCard = () => (
  <motion.div 
    variants={fadeInUp}
    className="rounded-2xl bg-linear-to-b from-[#242632] shadow-2xl shadow-black to-[#0f121a]  p-6 pb-8 relative"
  >
    <div className='absolute h-30 w-30 rounded-full left-1/2 bg-[conic-gradient(from_0deg,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.25)_180deg,rgba(255,255,255,0)_360deg)] blur-2xl mix-blend-plus-lighter' ></div>
    <div className='bg-linear-to-l h-px w-20 mix-blend-plus-lighter absolute from-transparent via-white/50 to-transparent top-0 left-50'></div>
    <div className='rounded-full blur-[50px] absolute bg-gray-950 h-full w-6 right-0 top-0'></div>
     <div className='rounded-full blur-[50px] absolute bg-zinc-950 h-full w-4 left-0 top-0'></div>
    <div className="flex justify-between mb-4">
      <div>
         <h3 className="text-gray-200 text-sm  mb-2">Custom Rating</h3>
        <div className="mt-4">
            <span className='text-sm text-white/50'>Total Rating</span>
            <div className='mt-1 flex items-center gap-2'>  <span className="text-yellow-500/90 text-xl">★ 3.6/5</span>
          <span className="text-white/30 text-xs">(Overall 4.5)</span></div>
         
        </div>
      </div>
         <ChartIcon />
    </div>
    
    <div className="mt-4 px-3  w-full text-[10px] text-gray-500 flex justify-between items-center gap-1 bg-[#1f2330]  shadow-brand py-1 rounded-lg">
         <h3>Total work hours include extra hours.</h3>
      <span className="w-3 h-3 rounded-full border border-gray-600 flex items-center justify-center text-[8px]">i</span>
     
    </div>
  </motion.div>
);

export default CustomerRatingCard
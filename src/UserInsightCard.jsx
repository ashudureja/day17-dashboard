import React from "react";
import { motion } from "motion/react";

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

const UserInsightCard = () => (
  <motion.div 
    variants={fadeInUp}
    className="bg-linear-to-b from-[#242632] to-[#151924]  shadow-2xl shadow-black  rounded-2xl p-5 pb-8 relative overflow-hidden flex flex-col justify-center"
  >
    <div className="absolute h-30 w-30 rounded-full left-1/2 bg-[conic-gradient(from_0deg,rgba(255,255,255,0)_0deg,rgba(255,255,255,0.15)_180deg,rgba(255,255,255,0)_360deg)] blur-2xl mix-blend-plus-lighter"></div>
    <div className="bg-linear-to-l h-px w-30 mix-blend-plus-lighter absolute from-transparent via-white/80 to-transparent top-0 left-50"></div>
    <div className="rounded-full blur-[50px] absolute bg-gray-950 h-full w-15 right-0 top-0"></div>
    <div className="rounded-full blur-[50px] absolute bg-zinc-950 h-full w-3 left-0 top-0"></div>
    <div className="flex relative  justify-between items-center mb-3">
      <h3 className="text-gray-300 text-sm ">User insight</h3>
      <button className="text-[10px] shadow-brand  px-2 py-1 rounded text-gray-400 border border-white/10">
        Details
      </button>
    </div>

    <div className="flex items-center gap-2 mb-2">
      <span className="text-gray-400 text-xs">Your</span>
      <span className="text-white/90 font-bold">credit score is 710</span>
      <motion.span 
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.6, type: "spring" }}
        className="text-xl"
      >
        😎
      </motion.span>
    </div>
    <p className="text-[10px] text-gray-500 mb-4">
      This score is considered to be Excellent.
    </p>

    {/* Bar Indicator */}
    <div className="flex gap-1 h-6 items-end">
      {Array.from({ length: 44 }).map((_, i) => {
        let barClass = "bg-indigo-50";

        if (i < 11) {
          barClass = "bg-indigo-500 shadow-[0_0_5px_#6366f1]";
        } else if (i < 22) {
          barClass = "bg-indigo-300 shadow-[0_0_5px_#6366f1]";
        } else if (i < 33) {
          barClass = "bg-indigo-200 shadow-[0_0_5px_#6366f1]";
        } else if (i < 44) {
          barClass = "bg-indigo-50 shadow-[0_0_5px_#6366f1]" ;
        }

        return (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.01 * i + 0.5 }}
            className={`w-1 h-5 rounded-sm transition-all duration-300 ${barClass}`}
            style={{ originY: 1 }}
          />
        );
      })}
    </div>
  </motion.div>
);

export default UserInsightCard;

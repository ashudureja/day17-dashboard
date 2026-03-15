import React from "react";
import {
  motion,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";

const AnimatedCounter = ({ value, prefix = "", suffix = "", decimals = 0 }) => {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(
    spring,
    (current) =>
      `${prefix}${current.toFixed(decimals).toLocaleString()}${suffix}`,
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
};

export default AnimatedCounter;


//  <div className="text-3xl font-bold text-black">
//                   <AnimatedCounter value={129458} prefix="$" />
//                 </div>

import React from "react";
import { motion } from "framer-motion";

export default function Button({
  width = "100%",
  icon,
  text,
  className = "",
  onClick,
}) {
  return (
    <motion.button
      style={{ width }}
      onClick={onClick}
      whileHover={{
        scale: 1.05,
        y: -2,
        boxShadow: "0px 10px 25px rgba(0,0,0,0.25)",
      }}
      whileTap={{
        scale: 0.97,
        y: 0,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 18,
      }}
      className={`flex items-center h-[56px] max-md:h-[48px] justify-center cursor-pointer gap-2 p-2 bg-black text-white rounded-[15px] ${className}`}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {text && <span>{text}</span>}
    </motion.button>
  );
}

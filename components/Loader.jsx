"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Loader = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
    window.addEventListener("scroll", handleScroll);
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";

      window.scrollTo(0, scrollPosition);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollPosition]);

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden z-[9999]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[800px] h-[800px] rounded-full bg-amber-200/25 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[600px] h-[600px] rounded-full bg-amber-100/30 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[1000px] h-[1000px] rounded-full bg-amber-50/20 blur-3xl"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute w-[290px] h-[290px] rounded-full border-2 border-amber-600/35"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        className="absolute w-[240px] h-[240px] rounded-full border border-amber-500/30"
      />
      <motion.div
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="text-6xl md:text-8xl font-black tracking-widest drop-shadow-2xl">
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 bg-clip-text text-transparent">
            BERLUC
          </span>
        </h1>
        <p className="mt-6 text-sm md:text-base tracking-[0.5em] text-amber-200 font-semibold drop-shadow-xl">
          PREMIUM FURNITURE
        </p>
      </motion.div>
      <div className="absolute bottom-32 w-80 h-1 bg-amber-900/40 rounded-full overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-40 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
        />
      </div>
      <motion.div
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute w-[400px] h-[400px] rounded-full bg-amber-100/20 blur-2xl"
      />
    </div>
  );
};

export default Loader;
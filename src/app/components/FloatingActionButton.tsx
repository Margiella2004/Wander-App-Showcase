import React from "react";
import { motion } from "motion/react";

interface FloatingActionButtonProps {
  onClick: () => void;
}

export function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 w-[276px] h-[56px] rounded-full overflow-hidden shadow-[0px_8px_20px_rgba(0,0,0,0.15)] border border-white/40"
      style={{
        background: "linear-gradient(180deg, rgba(231, 211, 181, 0.85) 0%, rgba(214, 187, 154, 0.85) 100%)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="flex items-center justify-center gap-3 w-full h-full">
        {/* Play Icon */}
        <div className="w-5 h-5 flex items-center justify-center">
           <svg width="15" height="17" viewBox="0 0 15 17" fill="none">
             <path d="M13.5 6.76795C14.1667 7.15285 14.1667 8.1151 13.5 8.49999L3.75 14.1292C3.08333 14.5141 2.25 14.0329 2.25 13.2635L2.25 1.9708C2.25 1.20133 3.08333 0.720202 3.75 1.1051L13.5 6.76795Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
           </svg>
        </div>
        
        <span className="font-['Lora',serif] text-white text-[16px] font-medium tracking-wide">
          Start Journey
        </span>
      </div>
      
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
    </motion.button>
  );
}

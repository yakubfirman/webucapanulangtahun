"use client";

import React from "react";
import { ChevronRight, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface NextButtonProps {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

export default function NextButton({
  onClick,
  label = "Selanjutnya",
  disabled = false,
}: NextButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className="group relative flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-5 sm:px-7 rounded-full glass-button-primary font-bold text-[13px] sm:text-base tracking-wide transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
    >
      <span>{label}</span>
      <div className="flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 group-hover:translate-x-1 transition-transform">
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
      </div>

      {/* Subtle glowing heart on hover */}
      <Heart className="w-3.5 h-3.5 text-white/80 absolute -top-1 right-2 opacity-0 group-hover:opacity-100 transition-opacity animate-heartbeat" />
    </motion.button>
  );
}

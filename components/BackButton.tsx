"use client";

import React from "react";
import { ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";

interface BackButtonProps {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

export default function BackButton({
  onClick,
  label = "Kembali",
  disabled = false,
}: BackButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className="group flex items-center justify-center gap-1 sm:gap-1.5 py-2 sm:py-2.5 px-3 sm:px-4 rounded-full glass-button text-rose-700 font-bold text-[11px] sm:text-sm tracking-wide transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none hover:bg-pink-50"
    >
      <div className="flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-rose-100 group-hover:-translate-x-1 transition-transform">
        <ChevronLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-600" />
      </div>
      <span>{label}</span>
    </motion.button>
  );
}

"use client";

import React from "react";
import { Heart, Sparkles, Gift } from "lucide-react";
import { CardData } from "@/data/cards";
import { motion } from "framer-motion";

interface OpeningCardProps {
  card: CardData;
  recipientName: string;
  senderName: string;
}

export default function OpeningCard({
  card,
  recipientName,
  senderName,
}: OpeningCardProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
      {/* Badge Icon Header */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="relative inline-flex items-center justify-center"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-rose-400 via-pink-400 to-amber-300 p-1 shadow-lg shadow-pink-200 animate-pulse-glow">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
            <Gift className="w-8 h-8 text-rose-500 animate-float" />
          </div>
        </div>
        <span className="absolute -top-1 -right-1 bg-amber-400 p-1.5 rounded-full shadow-md">
          <Sparkles className="w-4 h-4 text-white animate-spin-slow" />
        </span>
      </motion.div>

      {/* Main Title & Greeting */}
      <div className="space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold tracking-wide">
          {card.badge}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif-title font-bold text-slate-800 leading-tight">
          {card.title}{" "}
          <span className="block text-gradient bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 bg-clip-text text-transparent font-handwriting text-4xl sm:text-5xl pt-1">
            {recipientName}
          </span>
        </h1>
      </div>

      {/* Romantic Intro Text */}
      <div className="space-y-1.5 text-slate-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
        {card.paragraphs?.map((p, idx) => (
          <p key={idx} className="font-medium">
            {p.replace(/\[Nama Orang Tersayang\]/g, recipientName)}
          </p>
        ))}
      </div>

      {/* Floating Interactive Love Envelope Container */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="w-full max-w-sm p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 border border-pink-200/80 shadow-inner flex items-center justify-center gap-3 text-rose-700 text-sm font-medium"
      >
        <Heart className="w-5 h-5 text-rose-500 fill-rose-400 animate-heartbeat flex-shrink-0" />
        <span>Surat cinta spesial dari <strong className="text-rose-800 font-bold">{senderName}</strong></span>
      </motion.div>

    </div>
  );
}

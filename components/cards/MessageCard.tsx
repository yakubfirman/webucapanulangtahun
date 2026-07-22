"use client";

import React, { useState } from "react";
import { CardData } from "@/data/cards";
import { Mail, Heart, Quote, Sparkles, Key } from "lucide-react";
import { motion } from "framer-motion";

interface MessageCardProps {
  card: CardData;
  recipientName: string;
  senderName: string;
  onNext: () => void;
}

export default function MessageCard({ card, recipientName, senderName, onNext }: MessageCardProps) {
  const [showFullLetter, setShowFullLetter] = useState(true);

  return (
    <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
      {/* Header Badge */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/90 text-rose-700 text-xs font-semibold">
        <Mail className="w-3.5 h-3.5 text-rose-500" />
        <span>{card.badge}</span>
      </div>

      <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-slate-800">
        {card.title}
      </h2>

      {/* Quote Highlight Box */}
      {card.quote && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-md p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-pink-50 via-rose-50 to-pink-50 border border-pink-200/80 shadow-xs"
        >
          <Quote className="w-5 h-5 text-rose-300 absolute top-2 left-2 transform -scale-x-100 opacity-60" />
          <p className="font-serif italic text-rose-900 text-sm sm:text-base px-5 py-0.5 leading-relaxed">
            "{card.quote.replace(/\[Nama Orang Tersayang\]/g, recipientName)}"
          </p>
          <Quote className="w-5 h-5 text-rose-300 absolute bottom-2 right-2 opacity-60" />
        </motion.div>
      )}

      {/* Main Letter Body */}
      <div className="w-full max-w-md bg-white/90 p-4 sm:p-5 rounded-2xl shadow-md border border-pink-100 text-left space-y-3 relative overflow-hidden">
        {/* Subtle Decorative Stamp */}
        <div className="absolute top-2 right-3 opacity-20 pointer-events-none">
          <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
        </div>

        <div className="space-y-2 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <p className="font-handwriting text-xl sm:text-2xl font-bold text-rose-700">
            Dear {recipientName},
          </p>

          {card.paragraphs?.map((p, idx) => (
            <p key={idx} className="indent-4">
              {p.replace(/\[Nama Orang Tersayang\]/g, recipientName)}
            </p>
          ))}

          <div className="pt-2 text-right">
            <p className="text-[10px] sm:text-xs text-rose-400 font-medium">Dengan segenap rasa cinta,</p>
            <p className="font-handwriting text-xl sm:text-2xl font-bold text-rose-800">
              {senderName} ❤️
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

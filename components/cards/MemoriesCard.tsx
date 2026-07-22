"use client";

import React, { useState } from "react";
import { CardData } from "@/data/cards";
import { Camera, Heart, Sparkles, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MemoriesCardProps {
  card: CardData;
  recipientName: string;
  onNext: () => void;
}

export default function MemoriesCard({ card, recipientName, onNext }: MemoriesCardProps) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const memories = card.memories || [
    {
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop",
      caption: "Senyuman terindah yang selalu kurindukan",
      date: "Kenangan Bersama"
    }
  ];

  return (
    <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
      {/* Header Badge */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/90 text-rose-700 text-xs font-semibold">
        <Camera className="w-3.5 h-3.5 text-rose-500" />
        <span>{card.badge}</span>
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-slate-800">
          {card.title}
        </h2>
        {card.subtitle && (
          <p className="text-sm font-medium text-rose-600 font-handwriting text-xl">
            {card.subtitle}
          </p>
        )}
      </div>

      {/* Main Polaroid Photo Card Container */}
      <div className="w-full max-w-[260px] sm:max-w-xs mx-auto pt-2">
        <motion.div
          key={selectedPhotoIndex}
          initial={{ opacity: 0, rotate: -2, scale: 0.95 }}
          animate={{ opacity: 1, rotate: selectedPhotoIndex % 2 === 0 ? 1 : -1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative bg-white p-3 pt-4 rounded-xl shadow-xl border border-pink-100"
        >
          {/* Washi Tape Accent */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-pink-200/70 backdrop-blur-xs transform -rotate-1 rounded-sm shadow-xs border-y border-white/50 z-10 flex items-center justify-center text-[10px] text-pink-700 font-bold uppercase tracking-widest">
            {memories[selectedPhotoIndex].date || "Memory"}
          </div>

          {/* Photo Frame */}
          <div className="relative aspect-4/3 w-full rounded-lg overflow-hidden bg-rose-50 border border-slate-100 group">
            <img
              src={memories[selectedPhotoIndex].image}
              alt={memories[selectedPhotoIndex].caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-2 right-2 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-white flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Photo {selectedPhotoIndex + 1}/{memories.length}</span>
            </div>
          </div>

          {/* Polaroid Handwritten Caption */}
          <div className="pt-3 pb-1 px-2">
            <p className="font-handwriting text-lg sm:text-xl text-rose-800 font-bold leading-snug">
              "{memories[selectedPhotoIndex].caption}"
            </p>
          </div>
        </motion.div>

        {/* Thumbnail Selector dots/buttons */}
        {memories.length > 1 && (
          <div className="flex justify-center items-center gap-2 mt-3">
            {memories.map((m, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPhotoIndex(idx)}
                className={`transition-all duration-300 rounded-full ${
                  selectedPhotoIndex === idx
                    ? "w-8 h-2.5 bg-rose-500 shadow-sm"
                    : "w-2.5 h-2.5 bg-pink-200 hover:bg-pink-300"
                }`}
                title={`Lihat Foto ${idx + 1}`}
                aria-label={`Foto ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Paragraph Description */}
      <div className="space-y-1.5 text-slate-600 text-sm leading-relaxed max-w-md pt-1">
        {card.paragraphs?.map((p, idx) => (
          <p key={idx}>{p.replace(/\[Nama Orang Tersayang\]/g, recipientName)}</p>
        ))}
      </div>
    </div>
  );
}

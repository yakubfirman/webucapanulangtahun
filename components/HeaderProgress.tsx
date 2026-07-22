"use client";

import React from "react";
import { Heart, Sparkles } from "lucide-react";
import { CardData } from "@/data/cards";

interface HeaderProgressProps {
  cards: CardData[];
  currentCardIndex: number;
  recipientName: string;
  birthDate?: string;
  onSelectCard: (index: number) => void;
}

export default function HeaderProgress({
  cards,
  currentCardIndex,
  recipientName,
  birthDate,
  onSelectCard,
}: HeaderProgressProps) {
  const currentCard = cards[currentCardIndex];

  return (
    <header className="w-full max-w-xl mx-auto pt-6 px-4 pb-2 z-10 flex flex-col items-center gap-3">
      {/* Top Banner Badge */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 shadow-sm text-xs font-semibold text-rose-600">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-sparkle" />
        <span>Teruntuk {recipientName}</span>
        {birthDate && <span className="text-pink-300">• {birthDate}</span>}
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-heartbeat" />
      </div>

      {/* Progress Dots Bar */}
      <div className="flex items-center gap-2.5 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-pink-100 shadow-inner">
        {cards.map((card, idx) => {
          const isActive = idx === currentCardIndex;
          const isPassed = idx < currentCardIndex;

          return (
            <button
              key={card.id}
              onClick={() => onSelectCard(idx)}
              title={`Ke Kartu ${idx + 1}: ${card.badge}`}
              aria-label={`Kartu ${idx + 1}`}
              className={`group relative flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? "w-8 h-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-pink-300 scale-110"
                  : isPassed
                  ? "w-3 h-3 rounded-full bg-pink-400 hover:scale-125"
                  : "w-3 h-3 rounded-full bg-pink-200 hover:bg-pink-300"
              }`}
            >
              {isActive ? (
                <span className="text-xs font-bold">{idx + 1}</span>
              ) : (
                <span className="sr-only">Kartu {idx + 1}</span>
              )}

              {/* Tooltip on hover */}
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-rose-900/80 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap pointer-events-none z-20">
                {card.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Card Counter Label */}
      <div className="text-[11px] font-medium text-rose-400 tracking-wide">
        Kartu <span className="font-bold text-rose-600">{currentCardIndex + 1}</span> dari{" "}
        <span className="font-bold">{cards.length}</span>
      </div>
    </header>
  );
}

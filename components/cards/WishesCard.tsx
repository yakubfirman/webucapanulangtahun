"use client";

import React, { useState } from "react";
import { CardData, WishItem } from "@/data/cards";
import { Heart, Sparkles, Sun, Smile, Gift, Star, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface WishesCardProps {
  card: CardData;
  recipientName: string;
  onNext: () => void;
}

export default function WishesCard({ card, recipientName, onNext }: WishesCardProps) {
  const [activeWishes, setActiveWishes] = useState<Record<string, boolean>>({});

  const toggleWish = (id: string) => {
    setActiveWishes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getIcon = (iconName: WishItem["iconName"]) => {
    switch (iconName) {
      case "heart":
        return <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />;
      case "sparkles":
        return <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400" />;
      case "sun":
        return <Sun className="w-5 h-5 text-amber-500" />;
      case "smile":
        return <Smile className="w-5 h-5 text-pink-500" />;
      case "gift":
        return <Gift className="w-5 h-5 text-purple-500" />;
      case "star":
      default:
        return <Star className="w-5 h-5 text-amber-400 fill-amber-400" />;
    }
  };

  const defaultWishes: WishItem[] = [
    {
      id: "w1",
      iconName: "heart",
      title: "Bahagia Selalu",
      description: "Semoga hatimu selalu dipenuhi oleh sukacita di setiap harinya.",
      color: "from-rose-400 to-pink-500"
    },
    {
      id: "w2",
      iconName: "sparkles",
      title: "Impian Terwujud",
      description: "Semoga semua cita-cita dan impian manismu dimudahkan.",
      color: "from-amber-400 to-orange-400"
    },
    {
      id: "w3",
      iconName: "sun",
      title: "Sehat Selalu",
      description: "Diberi kesehatan yang senantiasa prima dan panjang umur.",
      color: "from-emerald-400 to-teal-500"
    },
    {
      id: "w4",
      iconName: "star",
      title: "Langgeng Bersama",
      description: "Semoga kita terus saling menggenggam tangan selamanya.",
      color: "from-purple-400 to-pink-500"
    }
  ];

  const wishList = card.wishes || defaultWishes;

  return (
    <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
      {/* Header Badge */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/90 text-rose-700 text-xs font-semibold">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-sparkle" />
        <span>{card.badge}</span>
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-slate-800">
          {card.title}
        </h2>
        {card.subtitle && (
          <p className="text-xs sm:text-sm text-slate-500">
            {card.subtitle}
          </p>
        )}
      </div>

      <p className="text-xs text-rose-500 font-medium">
        ✨ Ketuk setiap doa di bawah untuk mengaminkan!
      </p>

      {/* Grid of Wish Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-lg text-left">
        {wishList.map((wish, idx) => {
          const isClicked = !!activeWishes[wish.id];

          return (
            <motion.div
              key={wish.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleWish(wish.id)}
              className={`cursor-pointer p-3 sm:p-4 rounded-xl transition-all duration-300 relative overflow-hidden border ${
                isClicked
                  ? "bg-white border-pink-400 shadow-md ring-2 ring-pink-300/50"
                  : "bg-white/80 backdrop-blur-md border-pink-100 shadow-xs hover:border-pink-200"
              }`}
            >
              {/* Top Accent Gradient Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${wish.color}`} />

              <div className="flex items-start gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-pink-50 border border-pink-100 mt-0.5">
                  {getIcon(wish.iconName)}
                </div>

                <div className="flex-1 space-y-0.5 sm:space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-800 text-[13px] sm:text-sm">
                      {wish.title}
                    </h3>
                    {isClicked && (
                      <span className="flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-rose-500" /> Aamin
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                    {wish.description.replace(/\[Nama Orang Tersayang\]/g, recipientName)}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

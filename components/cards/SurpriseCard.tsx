"use client";

import React, { useState } from "react";
import { CardData } from "@/data/cards";
import { Gift, Sparkles, Heart, RefreshCw, Flame, MailOpen, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface SurpriseCardProps {
  card: CardData;
  recipientName: string;
  senderName: string;
}

export default function SurpriseCard({
  card,
  recipientName,
  senderName,
}: SurpriseCardProps) {
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);

  const triggerConfetti = () => {
    // Canvas-confetti explosion with pink, rose, and gold hearts/particles
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ["#f43f5e", "#fb7185", "#f472b6", "#fbbf24", "#ffffff"],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    triggerConfetti();
  };

  const surprise = card.surpriseData || {
    cakeTitle: "Kue Ulang Tahun Spesial Untukmu 🎂",
    cakeSubtitle: "Tekan kue atau tombol di bawah untuk meniup lilin!",
    wishesPrompt: "Sebelum meniup lilin, utarakan satu keinginan manismu...",
    secretLetter: `Selamat Ulang Tahun ${recipientName}! Semoga tahun ini membawa kebahagiaan tak terhingga untukmu.`
  };

  return (
    <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
      {/* Header Badge */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100/90 text-rose-700 text-xs font-semibold">
        <Gift className="w-3.5 h-3.5 text-rose-500" />
        <span>{card.badge}</span>
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-serif-title font-bold text-slate-800">
          {card.title}
        </h2>
        <p className="text-[11px] sm:text-xs text-rose-600 font-medium max-w-sm">
          {surprise.wishesPrompt}
        </p>
      </div>

      {/* Birthday Cake Graphic & Candle Interaction */}
      <div className="relative py-2 my-1">
        <motion.div
          whileHover={{ scale: 1.04 }}
          onClick={handleBlowCandles}
          className="cursor-pointer relative flex flex-col items-center justify-center p-5 rounded-3xl bg-gradient-to-b from-rose-50 to-pink-100 border border-pink-200 shadow-lg shadow-pink-200/50"
        >
          {/* Animated SVG Candle Flames */}
          <div className="flex items-center justify-center gap-3 mb-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col items-center relative">
                {/* Flame */}
                {!candlesBlown ? (
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 0.9, 1.1, 1],
                      opacity: [0.9, 1, 0.8, 1, 0.9],
                    }}
                    transition={{ repeat: Infinity, duration: 0.8 + i * 0.2 }}
                    className="w-3 h-5 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px] shadow-amber-300 shadow-md flex items-center justify-center"
                  >
                    <Flame className="w-2.5 h-2.5 text-yellow-100" />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 0, y: -15 }}
                    className="text-slate-400 text-[10px] font-bold"
                  >
                    💨
                  </motion.div>
                )}
                {/* Candle Stick */}
                <div className="w-2 h-7 bg-gradient-to-b from-pink-300 to-rose-400 rounded-t-sm shadow-xs border-x border-pink-200" />
              </div>
            ))}
          </div>

          {/* Cake Layers */}
          <div className="flex flex-col items-center space-y-1">
            {/* Top Icing */}
            <div className="w-28 h-6 bg-gradient-to-r from-pink-200 via-white to-pink-200 rounded-t-xl border border-pink-300 flex items-center justify-center shadow-xs">
              <span className="text-[10px]">🍓 🍓 🍓</span>
            </div>
            {/* Main Cake Layer */}
            <div className="w-36 h-12 bg-gradient-to-r from-rose-400 via-pink-400 to-rose-400 rounded-b-xl border border-pink-500 flex items-center justify-center text-white font-handwriting text-xl font-bold shadow-md">
              {recipientName}
            </div>
            {/* Cake Plate */}
            <div className="w-44 h-2.5 bg-slate-200/90 rounded-full shadow-inner border border-slate-300" />
          </div>

          {/* Prompt Floating Pill */}
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-rose-600 text-xs font-bold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-sparkle" />
            <span>{candlesBlown ? "Lilin Telah Ditiup! 🎉" : "Ketuk Kue Untuk Tiup Lilin 🎂"}</span>
          </div>
        </motion.div>
      </div>

      {/* Buttons: Surprise Letter */}
      <div className="flex items-center justify-center w-full max-w-xs">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowSecretModal(true)}
          className="w-full py-2.5 sm:py-3 px-4 sm:px-5 rounded-full glass-button-primary font-bold text-[12px] sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2"
        >
          <MailOpen className="w-4 h-4" />
          <span>Buka Surat Rahasia 💌</span>
        </motion.button>
      </div>

      {/* Secret Letter Modal */}
      <AnimatePresence>
        {showSecretModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-300 text-left space-y-4"
            >
              <button
                onClick={() => setShowSecretModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-heartbeat" />
                <span>Pesan Spesial Untuk {recipientName}</span>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50/80 border border-pink-200/70 text-slate-700 text-sm leading-relaxed space-y-2">
                <p className="font-handwriting text-2xl font-bold text-rose-800">
                  Hi {recipientName},
                </p>
                <p className="whitespace-pre-line">
                  {surprise.secretLetter.replace(/\[Nama Orang Tersayang\]/g, recipientName)}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    triggerConfetti();
                    setShowSecretModal(false);
                  }}
                  className="py-2.5 px-6 rounded-full glass-button-primary font-bold text-xs"
                >
                  Terima Kasih ❤️
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

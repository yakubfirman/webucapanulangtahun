"use client";

import React, { useState } from "react";
import { defaultBirthdayData } from "@/data/cards";
import BackgroundParticles from "@/components/BackgroundParticles";
import MusicPlayer from "@/components/MusicPlayer";

import CardContainer from "@/components/CardContainer";
import NextButton from "@/components/NextButton";
import BackButton from "@/components/BackButton";
import EditModal from "@/components/EditModal";
import { Heart } from "lucide-react";

export default function BirthdayPage() {
  const [cardsData, setCardsData] = useState(defaultBirthdayData);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const cards = cardsData.cards;
  const currentCard = cards[currentCardIndex];

  const handleNext = () => {
    if (currentCardIndex < cards.length - 1) {
      setDirection(1);
      setCurrentCardIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentCardIndex > 0) {
      setDirection(-1);
      setCurrentCardIndex((prev) => prev - 1);
    }
  };

  const handleSelectCard = (index: number) => {
    setDirection(index > currentCardIndex ? 1 : -1);
    setCurrentCardIndex(index);
  };

  const handleRestart = () => {
    setDirection(-1);
    setCurrentCardIndex(0);
  };

  const handleSaveCustomData = (newName: string, newSender: string, newDate: string) => {
    setCardsData((prev) => ({
      ...prev,
      recipientName: newName,
      senderName: newSender,
      birthDate: newDate,
    }));
  };

  return (
    <main className="relative h-[100dvh] flex flex-col justify-between overflow-hidden selection:bg-pink-200 selection:text-pink-900 py-4">
      {/* Background Animated Floating Elements */}
      <BackgroundParticles />

      {/* Floating Music Audio Player */}
      <MusicPlayer audioUrl={cardsData.audioUrl} />

      {/* Header & Step Dots Navigation removed per user request */}

      {/* Card Content deck with smooth transitions */}
      <div className="flex-1 flex items-center justify-center my-4 min-h-0">
        <CardContainer
          card={currentCard}
          direction={direction}
          recipientName={cardsData.recipientName}
          senderName={cardsData.senderName}
          onNext={handleNext}
          onRestart={handleRestart}
        />
      </div>

      {/* Bottom Sticky Navigation Control Bar */}
      <footer className="w-full max-w-xl mx-auto px-4 pb-4 z-20 flex flex-col items-center gap-3">
        <div className="flex items-center justify-between w-full gap-3">
          {/* Back Button */}
          <div className="w-28 sm:w-32 flex justify-start">
            {currentCardIndex > 0 && (
              <BackButton onClick={handleBack} />
            )}
          </div>

          {/* Next Button */}
          <div className="flex-1 max-w-xs flex justify-center">
            {currentCardIndex < cards.length - 1 ? (
              <NextButton
                onClick={handleNext}
                label={currentCardIndex === 0 ? "Buka Ucapan ✨" : "Lanjut Kartu ➔"}
              />
            ) : (
              <button
                onClick={handleRestart}
                className="py-2.5 sm:py-3 px-5 sm:px-6 rounded-full glass-button text-rose-700 font-bold text-[12px] sm:text-sm flex items-center gap-2 hover:bg-pink-100 transition-colors"
              >
                <span>Ulangi Ucapan 🔄</span>
              </button>
            )}
          </div>

          {/* Empty spacer or status indicator */}
          <div className="w-28 sm:w-32 flex justify-end text-xs text-rose-400 font-medium">
            <span className="hidden sm:inline">
              {currentCardIndex + 1}/{cards.length}
            </span>
          </div>
        </div>

        {/* Romantic Footer Text */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-rose-400 font-medium pt-1">
          <span>Dibuat dengan</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-heartbeat" />
          <span>khusus untuk <strong className="text-rose-600 font-semibold">{cardsData.recipientName}</strong> oleh {cardsData.senderName}</span>
        </div>
      </footer>

      {/* Edit Data Modal Button */}
      <EditModal
        recipientName={cardsData.recipientName}
        senderName={cardsData.senderName}
        birthDate={cardsData.birthDate}
        onSave={handleSaveCustomData}
      />
    </main>
  );
}

"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CardData } from "@/data/cards";
import OpeningCard from "./cards/OpeningCard";
import MemoriesCard from "./cards/MemoriesCard";
import MessageCard from "./cards/MessageCard";
import WishesCard from "./cards/WishesCard";
import SurpriseCard from "./cards/SurpriseCard";

interface CardContainerProps {
  card: CardData;
  direction: number; // 1 for next, -1 for back
  recipientName: string;
  senderName: string;
  onNext: () => void;
  onRestart: () => void;
}

export default function CardContainer({
  card,
  direction,
  recipientName,
  senderName,
  onNext,
  onRestart,
}: CardContainerProps) {
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.92,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.92,
    }),
  };

  const renderCardContent = () => {
    switch (card.type) {
      case "opening":
        return (
          <OpeningCard
            card={card}
            recipientName={recipientName}
            senderName={senderName}
          />
        );
      case "memories":
        return (
          <MemoriesCard
            card={card}
            recipientName={recipientName}
            onNext={onNext}
          />
        );
      case "message":
        return (
          <MessageCard
            card={card}
            recipientName={recipientName}
            senderName={senderName}
            onNext={onNext}
          />
        );
      case "wishes":
        return (
          <WishesCard
            card={card}
            recipientName={recipientName}
            onNext={onNext}
          />
        );
      case "surprise":
        return (
          <SurpriseCard
            card={card}
            recipientName={recipientName}
            senderName={senderName}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto px-4 my-auto relative z-10">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={card.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 28 },
            opacity: { duration: 0.35 },
            scale: { duration: 0.35 },
          }}
          className="w-full glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between overflow-y-auto min-h-[300px] max-h-[75vh]"
        >
          {renderCardContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";

interface FloatingItem {
  id: number;
  type: "heart" | "petal" | "sparkle";
  x: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  rotation: number;
}

export default function BackgroundParticles() {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    // Generate background elements on mount to avoid hydration mismatch
    const generated: FloatingItem[] = [];
    const types: ("heart" | "petal" | "sparkle")[] = ["heart", "petal", "sparkle"];

    for (let i = 0; i < 28; i++) {
      generated.push({
        id: i,
        type: types[i % 3],
        x: Math.random() * 95, // % from left
        delay: Math.random() * 8, // seconds delay
        duration: 8 + Math.random() * 10, // seconds duration
        size: 14 + Math.random() * 22, // px
        opacity: 0.25 + Math.random() * 0.5,
        rotation: Math.random() * 360,
      });
    }

    setItems(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Background Soft Radial Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-rose-300/30 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-2/3 left-1/3 w-80 h-80 bg-red-200/25 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "3s" }} />

      {/* Floating SVG Particles */}
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute"
          style={{
            left: `${item.x}%`,
            bottom: "-40px",
            opacity: item.opacity,
            animation: `particleRise ${item.duration}s linear infinite`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.type === "heart" && (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill="rgba(244, 63, 94, 0.6)"
              style={{ transform: `rotate(${item.rotation}deg)` }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {item.type === "petal" && (
            <svg
              width={item.size * 0.9}
              height={item.size * 1.3}
              viewBox="0 0 24 32"
              fill="rgba(251, 113, 133, 0.5)"
              style={{ transform: `rotate(${item.rotation}deg)` }}
            >
              <path d="M12 0C12 0 24 10 24 20C24 26.6274 18.6274 32 12 32C5.37258 32 0 26.6274 0 20C0 10 12 0 12 0Z" />
            </svg>
          )}
          {item.type === "sparkle" && (
            <svg
              width={item.size * 0.8}
              height={item.size * 0.8}
              viewBox="0 0 24 24"
              fill="rgba(251, 191, 36, 0.8)"
              className="animate-sparkle"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          )}
        </div>
      ))}

      {/* Keyframe animation injected inline */}
      <style jsx>{`
        @keyframes particleRise {
          0% {
            transform: translateY(0) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-105vh) rotate(360deg) scale(1.1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

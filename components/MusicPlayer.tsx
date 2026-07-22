"use client";

import React, { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX, Heart } from "lucide-react";

interface MusicPlayerProps {
  audioUrl?: string;
}

export default function MusicPlayer({ audioUrl }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Fallback royalty free romantic piano audio tracks
  const defaultAudio = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=piano-moment-11409.mp3";
  const src = audioUrl || defaultAudio;

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setHasError(false);
      }).catch((err) => {
        console.log("Audio play deferred or blocked:", err);
        setHasError(true);
      });
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    // Attempt gentle autoplay on user interaction
    const handleFirstTouch = () => {
      if (audioRef.current && !isPlaying && !hasError) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
      window.removeEventListener("click", handleFirstTouch);
    };

    window.addEventListener("click", handleFirstTouch, { once: true });
    return () => {
      window.removeEventListener("click", handleFirstTouch);
    };
  }, [isPlaying, hasError]);

  return (
    <div className="fixed top-4 right-4 z-50">
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="metadata"
        onError={() => setHasError(true)}
      />

      <div className="flex items-center gap-2">
        {/* Animated Sound Wave Indicator */}
        {isPlaying && (
          <div className="hidden sm:flex items-end gap-1 h-5 bg-white/70 backdrop-blur-md px-2 py-1 rounded-full border border-pink-200 shadow-sm">
            <span className="w-1 bg-pink-500 rounded-full h-3 animate-pulse" />
            <span className="w-1 bg-rose-400 rounded-full h-5 animate-pulse" style={{ animationDelay: "0.2s" }} />
            <span className="w-1 bg-pink-600 rounded-full h-2 animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        )}

        {/* Music Floating Toggle Button */}
        <button
          onClick={togglePlay}
          aria-label="Toggle Musik Romantis"
          title={isPlaying ? "Jeda Musik" : "Putar Musik Romantis"}
          className={`group relative flex items-center gap-2 px-3 py-2 rounded-full glass-button transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isPlaying ? "border-pink-400 shadow-pink-300/50 shadow-md bg-rose-50/90" : "hover:border-pink-300"
          }`}
        >
          <div className={`p-1.5 rounded-full ${isPlaying ? "bg-rose-500 text-white animate-spin-slow" : "bg-pink-100 text-rose-500"}`}>
            <Music className="w-4 h-4" />
          </div>

          <span className="text-xs font-semibold text-rose-700 hidden md:inline pr-1">
            {isPlaying ? "Musik Play ♪" : "Putar Musik 🎵"}
          </span>

          {isPlaying && (
            <button
              onClick={toggleMute}
              className="p-1 text-rose-400 hover:text-rose-600 transition-colors"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}

          {/* Heart pulse badge when playing */}
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import { EmojiReactions } from "./EmojiReactions";

interface VoiceMessageBubbleProps {
  message: {
    id: string;
    audioUrl: string;
    duration: number;
    isAnonymous: boolean;
    anonymousId?: string;
    username?: string;
    createdAt: string;
    reactions: { emoji: string; count: number }[];
  };
  onReaction: (emoji: string) => void;
}

export function VoiceMessageBubble({ message, onReaction }: VoiceMessageBubbleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const displayName = message.isAnonymous
    ? message.anonymousId || "Anonymous"
    : message.username || "User";

  return (
    <div className="flex items-start gap-3 p-4 bg-gray-100 rounded-lg">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0">
        <span className="text-white text-lg">👤</span>
      </div>

      {/* Message Content */}
      <div className="flex-1">
        {/* Audio Player */}
        <div className="flex items-center gap-3 mb-2">
          <button
            onClick={togglePlayback}
            className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            {isPlaying ? (
              <span className="text-xs">⏸</span>
            ) : (
              <span className="text-xs ml-0.5">▶</span>
            )}
          </button>

          {/* Waveform Visualization */}
          <div className="flex-1 h-8 flex items-center gap-1">
            {Array.from({ length: 20 }).map((_, i) => {
              const progress = audioRef.current
                ? (currentTime / audioRef.current.duration) * 100
                : 0;
              const isActive = (i / 20) * 100 < progress;
              return (
                <div
                  key={i}
                  className={`flex-1 rounded ${
                    isActive ? "bg-teal-500" : "bg-gray-300"
                  }`}
                  style={{ height: `${Math.random() * 60 + 20}%` }}
                />
              );
            })}
          </div>

          {/* Duration */}
          <span className="text-xs text-gray-600 min-w-[40px] text-right">
            {formatTime(currentTime || message.duration)}
          </span>
        </div>

        {/* Reactions */}
        <EmojiReactions reactions={message.reactions} onReaction={onReaction} />

        {/* Display Name */}
        <div className="text-xs text-gray-500 mt-1">@{displayName}</div>
      </div>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={message.audioUrl} preload="metadata" />
    </div>
  );
}


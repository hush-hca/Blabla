"use client";

import { useState } from "react";

interface EmojiReactionsProps {
  reactions: { emoji: string; count: number }[];
  onReaction: (emoji: string) => void;
}

const EMOJI_OPTIONS = ["😭", "🔥", "💩", "🤡", "❤️", "👀"];

export function EmojiReactions({ reactions, onReaction }: EmojiReactionsProps) {
  const [showPicker, setShowPicker] = useState(false);

  const handleEmojiClick = (emoji: string) => {
    onReaction(emoji);
    setShowPicker(false);
  };

  return (
    <div className="flex items-center gap-2">
      {/* Existing Reactions */}
      {reactions.map((reaction, index) => (
        <button
          key={index}
          onClick={() => handleEmojiClick(reaction.emoji)}
          className="flex items-center gap-1 px-2 py-1 bg-white rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          <span>{reaction.emoji}</span>
          <span className="text-xs text-gray-600">{reaction.count}</span>
        </button>
      ))}

      {/* Add Reaction Button */}
      <button
        onClick={() => setShowPicker(!showPicker)}
        className="px-2 py-1 text-gray-400 hover:text-gray-600 transition-colors"
      >
        +
      </button>

      {/* Emoji Picker */}
      {showPicker && (
        <div className="absolute bg-white border border-gray-200 rounded-lg p-2 shadow-lg flex gap-2 z-10">
          {EMOJI_OPTIONS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => handleEmojiClick(emoji)}
              className="text-2xl hover:scale-125 transition-transform"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


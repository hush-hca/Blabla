"use client";

import { VoiceMessageFeed } from "@/components/VoiceMessageFeed";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gray-100 px-4 py-2 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎵</span>
          <h1 className="text-black font-semibold">Blah Blah Blah</h1>
        </div>
      </header>

      {/* Main Title */}
      <div className="text-center py-8">
        <h1 className="text-6xl font-bold text-black">Blabla</h1>
      </div>

      {/* Wallet Connection */}
      <div className="flex justify-center mb-4">
        <ConnectButton />
      </div>

      {/* Voice Message Feed */}
      <div className="max-w-2xl mx-auto px-4 pb-24">
        <VoiceMessageFeed />
      </div>

      {/* Voice Recorder Button (Fixed at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t">
        <VoiceRecorder />
      </div>
    </main>
  );
}


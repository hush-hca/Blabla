"use client";

import { useState, useRef, useEffect } from "react";
import { useAccount } from "wagmi";
import { useVoiceRecorder } from "@/hooks/useVoiceRecorder";
import { AnonymousModeSelector } from "./AnonymousModeSelector";

export function VoiceRecorder() {
  const { address, isConnected } = useAccount();
  const [isRecording, setIsRecording] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [showModeSelector, setShowModeSelector] = useState(false);
  const { startRecording, stopRecording, audioBlob, isProcessing } = useVoiceRecorder();

  const handleStartRecording = async () => {
    if (!isConnected) {
      alert("Please connect your wallet first");
      return;
    }
    setIsRecording(true);
    await startRecording();
  };

  const handleStopRecording = async () => {
    setIsRecording(false);
    await stopRecording();
  };

  const handleSend = async () => {
    if (!audioBlob || !address) return;

    try {
      // Upload audio and send message
      const formData = new FormData();
      formData.append("audio", audioBlob, "voice-message.webm");
      formData.append("isAnonymous", isAnonymous.toString());
      formData.append("address", address);

      const response = await fetch("/api/messages", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      // Reset state
      setShowModeSelector(false);
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="w-full">
      {showModeSelector && audioBlob && (
        <AnonymousModeSelector
          isAnonymous={isAnonymous}
          onModeChange={setIsAnonymous}
          onSend={handleSend}
          onCancel={() => setShowModeSelector(false)}
        />
      )}

      <button
        onClick={() => {
          if (isRecording) {
            handleStopRecording();
            setShowModeSelector(true);
          } else {
            handleStartRecording();
          }
        }}
        disabled={isProcessing || !isConnected}
        className="w-full bg-teal-500 hover:bg-teal-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-colors"
      >
        {isRecording ? "Stop Recording" : "Say Something!"}
      </button>
    </div>
  );
}


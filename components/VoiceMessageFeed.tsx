"use client";

import { useEffect, useState } from "react";
import { VoiceMessageBubble } from "./VoiceMessageBubble";

interface Message {
  id: string;
  audioUrl: string;
  duration: number;
  isAnonymous: boolean;
  anonymousId?: string;
  username?: string;
  createdAt: string;
  reactions: {
    emoji: string;
    count: number;
  }[];
}

export function VoiceMessageFeed() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
    // Poll for new messages every 5 seconds
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/messages");
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading messages...</div>;
  }

  if (messages.length === 0) {
    return <div className="text-center py-8 text-gray-500">No messages yet. Be the first to say something!</div>;
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <VoiceMessageBubble
          key={message.id}
          message={message}
          onReaction={(emoji) => handleReaction(message.id, emoji)}
        />
      ))}
    </div>
  );

  async function handleReaction(messageId: string, emoji: string) {
    try {
      const response = await fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId, emoji }),
      });

      if (response.ok) {
        fetchMessages(); // Refresh messages to show updated reaction counts
      }
    } catch (error) {
      console.error("Error adding reaction:", error);
    }
  }
}


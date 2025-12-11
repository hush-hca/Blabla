import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";
import { prisma } from "@/lib/prisma";
import { burnTokensForMessage } from "@/lib/token-burn";

export async function GET() {
  try {
    const messages = await prisma.message.findMany({
      take: 50,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            username: true,
            displayName: true,
            anonymousId: true,
          },
        },
        reactions: {
          select: {
            emoji: true,
          },
        },
      },
    });

    // Group reactions by emoji and count
    const messagesWithReactions = messages.map((message) => {
      const reactionCounts = message.reactions.reduce((acc, reaction) => {
        acc[reaction.emoji] = (acc[reaction.emoji] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      return {
        id: message.id,
        audioUrl: message.audioUrl,
        duration: message.duration,
        isAnonymous: message.isAnonymous,
        anonymousId: message.isAnonymous ? message.user.anonymousId : undefined,
        username: !message.isAnonymous ? message.user.username : undefined,
        createdAt: message.createdAt.toISOString(),
        reactions: Object.entries(reactionCounts).map(([emoji, count]) => ({
          emoji,
          count,
        })),
      };
    });

    return NextResponse.json(messagesWithReactions);
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get("audio") as File;
    const isAnonymous = formData.get("isAnonymous") === "true";
    const address = formData.get("address") as string;

    if (!audioFile || !address) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Upload audio to Supabase Storage
    const supabase = createServerClient();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.webm`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("voice-messages")
      .upload(fileName, audioFile, {
        contentType: "audio/webm",
        upsert: false,
      });

    if (uploadError) {
      console.error("Error uploading audio:", uploadError);
      return NextResponse.json({ error: "Failed to upload audio" }, { status: 500 });
    }

    // Get public URL
    const { data: urlData } = supabase.storage.from("voice-messages").getPublicUrl(fileName);
    const audioUrl = urlData.publicUrl;

    // Calculate duration (simplified - in production, use audio metadata)
    const duration = 10; // This should be calculated from the audio file

    // Get or create user
    let user = await prisma.user.findUnique({ where: { address } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          address,
          anonymousId: isAnonymous ? generateAnonymousId() : undefined,
        },
      });
    } else if (isAnonymous && !user.anonymousId) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { anonymousId: generateAnonymousId() },
      });
    }

    // Burn tokens (server-side only, uses NEYNAR_API_KEY)
    const burnResult = await burnTokensForMessage(address);

    // Create message
    const message = await prisma.message.create({
      data: {
        userId: user.id,
        audioUrl,
        duration,
        isAnonymous,
        anonymousId: isAnonymous ? user.anonymousId : undefined,
        transactionHash: burnResult.transactionHash,
        burnAmount: burnResult.amount,
      },
    });

    return NextResponse.json({ success: true, messageId: message.id });
  } catch (error) {
    console.error("Error creating message:", error);
    return NextResponse.json({ error: "Failed to create message" }, { status: 500 });
  }
}

function generateAnonymousId(): string {
  const adjectives = ["Swampert", "Tea", "Mystic", "Swift", "Bold", "Calm", "Gentle"];
  const nouns = ["Whisper", "Echo", "Voice", "Sound", "Wave"];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${adjective}${noun}`;
}


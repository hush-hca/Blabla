import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define positive emojis (for reward calculation)
const POSITIVE_EMOJIS = ["😭", "🔥", "❤️", "👀"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messageId, emoji, address } = body;

    if (!messageId || !emoji || !address) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Get or create user
    let user = await prisma.user.findUnique({ where: { address } });
    if (!user) {
      user = await prisma.user.create({
        data: { address },
      });
    }

    // Check if user already reacted with this emoji
    const existingReaction = await prisma.reaction.findUnique({
      where: {
        messageId_userId_emoji: {
          messageId,
          userId: user.id,
          emoji,
        },
      },
    });

    if (existingReaction) {
      // Remove reaction
      await prisma.reaction.delete({
        where: { id: existingReaction.id },
      });
      return NextResponse.json({ success: true, action: "removed" });
    }

    // Create reaction
    const isPositive = POSITIVE_EMOJIS.includes(emoji);
    await prisma.reaction.create({
      data: {
        messageId,
        userId: user.id,
        emoji,
        isPositive,
      },
    });

    // Give small reward to user who reacted (engagement mining)
    const reactionReward = process.env.REACTION_REWARD || "100000000000000000";
    await prisma.reward.create({
      data: {
        userId: user.id,
        messageId,
        amount: reactionReward,
        type: "REACTION",
      },
    });

    return NextResponse.json({ success: true, action: "added" });
  } catch (error) {
    console.error("Error handling reaction:", error);
    return NextResponse.json({ error: "Failed to handle reaction" }, { status: 500 });
  }
}


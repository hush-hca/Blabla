import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

const POPULAR_THRESHOLD = parseInt(process.env.POPULAR_MESSAGE_THRESHOLD || "10");
const REWARD_AMOUNT = process.env.POPULAR_MESSAGE_REWARD || "1000000000000000000"; // 1 $Bla default

/**
 * Cron job endpoint to reward popular messages
 * Called by Vercel Cron according to vercel.json schedule
 */
export async function GET(request: NextRequest) {
  try {
    // Verify this is called by Vercel Cron (optional security check)
    const authHeader = headers().get("authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Find messages with Y+ positive emojis that haven't been rewarded yet
    const messages = await prisma.message.findMany({
      include: {
        reactions: {
          where: {
            isPositive: true,
          },
        },
        rewards: {
          where: {
            type: "POPULAR_MESSAGE",
          },
        },
      },
    });

    // Filter messages that meet the threshold and haven't been rewarded
    const popularMessages = messages.filter((message) => {
      const positiveReactionCount = message.reactions.length;
      const alreadyRewarded = message.rewards.length > 0;
      return positiveReactionCount >= POPULAR_THRESHOLD && !alreadyRewarded;
    });

    // Create rewards for popular messages
    const rewards = await Promise.all(
      popularMessages.map((message) =>
        prisma.reward.create({
          data: {
            userId: message.userId,
            messageId: message.id,
            amount: REWARD_AMOUNT,
            type: "POPULAR_MESSAGE",
          },
        })
      )
    );

    // TODO: Actually transfer tokens to users' wallets
    // This would involve interacting with the smart contract

    return NextResponse.json({
      success: true,
      rewardedMessages: rewards.length,
      messageIds: rewards.map((r) => r.messageId),
    });
  } catch (error) {
    console.error("Error in reward cron job:", error);
    return NextResponse.json({ error: "Failed to process rewards" }, { status: 500 });
  }
}


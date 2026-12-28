import { NextRequest, NextResponse } from "next/server";
import { canClaimRoot } from "@/lib/goClaimSchedule";
import { prisma } from "@/lib/prisma";
import { enqueueClaimWaves } from "@/lib/queue";

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const secret = process.env.CRON_SECRET;

  if (!secret || authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const activeWallets = await prisma.goClaimWallet.findMany({
    where: { isActive: true },
    select: {
      userId: true,
      user: { select: { rootAddress: true } },
    },
  });

  const now = new Date();
  const userIds = activeWallets
    .filter((wallet) => canClaimRoot(wallet.user.rootAddress, now))
    .map((wallet) => wallet.userId);

  if (userIds.length === 0) {
    return NextResponse.json({ enqueued: 0, waves: 0 });
  }

  const result = await enqueueClaimWaves(userIds);
  return NextResponse.json(result);
}

import { utcClaimedDateKey } from "@/lib/claimDate";
import { toLocalDateKey } from "@/lib/computeClaimStreak";

/** Last UTC day when every active GoClaim account is claimed. */
export const LAST_PUBLIC_GOCLAIM_UTC_DATE = "2026-12-31";

/**
 * Root wallets that keep receiving GoClaims after LAST_PUBLIC_GOCLAIM_UTC_DATE.
 * Append more addresses here when needed. Compared case-insensitively.
 */
export const CONTINUE_CLAIM_ROOT_WALLETS = [
  "0x68961aC3376fa6c2aa20689307Be57f107031B31",
  "0x2CC35d46Eda8205678c566377464490453cb181b",
] as const;

export function isPublicGoClaimPeriod(now: Date = new Date()): boolean {
  return utcClaimedDateKey(now) <= LAST_PUBLIC_GOCLAIM_UTC_DATE;
}

export function isContinueClaimRoot(rootAddress: string): boolean {
  const needle = rootAddress.trim().toLowerCase();
  return CONTINUE_CLAIM_ROOT_WALLETS.some(
    (address) => address.toLowerCase() === needle
  );
}

export function canClaimRoot(
  rootAddress: string,
  now: Date = new Date()
): boolean {
  return isPublicGoClaimPeriod(now) || isContinueClaimRoot(rootAddress);
}

/** Freeze non-whitelist streaks after public claims end. */
export function addStoppedClaimPauseDays(
  pauseDays: Set<string>,
  timeZone: string,
  now: Date = new Date()
): void {
  if (isPublicGoClaimPeriod(now)) return;

  const startMs = Date.UTC(2027, 0, 1, 12, 0, 0);
  const endMs = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    12,
    0,
    0
  );

  for (let t = startMs; t <= endMs; t += 24 * 60 * 60 * 1000) {
    pauseDays.add(toLocalDateKey(new Date(t), timeZone));
  }
}

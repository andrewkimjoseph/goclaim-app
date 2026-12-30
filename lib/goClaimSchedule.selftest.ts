/**
 * Manual checks for goClaimSchedule (no test runner in package.json).
 * Run: npx tsx lib/goClaimSchedule.selftest.ts
 */
import {
  canClaimRoot,
  isContinueClaimRoot,
  isPublicGoClaimPeriod,
} from "./goClaimSchedule";

function assertEqual(actual: boolean, expected: boolean, label: string) {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
  console.log(`ok  ${label}`);
}

const listed = "0x68961aC3376fa6c2aa20689307Be57f107031B31";
const listedLower = listed.toLowerCase();
const listedSecond = "0x2CC35d46Eda8205678c566377464490453cb181b";
const other = "0x0000000000000000000000000000000000000001";
const lastPublicDay = new Date("2026-12-31T12:00:00.000Z");
const firstStoppedDay = new Date("2027-01-01T00:00:00.000Z");

assertEqual(isPublicGoClaimPeriod(lastPublicDay), true, "31 Dec 2026 is still public");
assertEqual(
  isPublicGoClaimPeriod(firstStoppedDay),
  false,
  "1 Jan 2027 is after the public cutoff"
);
assertEqual(isContinueClaimRoot(listed), true, "checksummed whitelist root matches");
assertEqual(isContinueClaimRoot(listedLower), true, "lowercase whitelist root matches");
assertEqual(
  isContinueClaimRoot(listedSecond),
  true,
  "second checksummed whitelist root matches"
);
assertEqual(
  isContinueClaimRoot(listedSecond.toLowerCase()),
  true,
  "second lowercase whitelist root matches"
);
assertEqual(isContinueClaimRoot(other), false, "unlisted root is not on the whitelist");
assertEqual(
  canClaimRoot(other, lastPublicDay),
  true,
  "unlisted root can still claim on 31 Dec 2026"
);
assertEqual(
  canClaimRoot(listed, firstStoppedDay),
  true,
  "whitelist root can still claim on 1 Jan 2027"
);
assertEqual(
  canClaimRoot(listedSecond, firstStoppedDay),
  true,
  "second whitelist root can still claim on 1 Jan 2027"
);
assertEqual(
  canClaimRoot(other, firstStoppedDay),
  false,
  "unlisted root cannot claim on 1 Jan 2027"
);

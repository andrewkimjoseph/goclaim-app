import { isPublicGoClaimPeriod } from "@/lib/goClaimSchedule";

export const ACCOUNT_CREATION_PAUSED_NOTE =
  "GoClaim is not registering new accounts at the moment. Existing accounts are unaffected.";

export const PUBLIC_GOCLAIMS_END_NOTE =
  "Public GoClaims end after 31 December 2026.";

export const PUBLIC_GOCLAIMS_STOPPED_NOTE =
  "Public GoClaims stopped after 31 December 2026.";

export const copy = {
  links: {
    websiteUrl: "https://goclaim.xyz",
    websiteLabel: "Website",
    visitWebsite: "Visit website",
  },
  landing: {
    tagline: "Autopilot UBI",
    headline: "Your UBI, on autopilot.",
    subhead:
      "GoClaim creates a GoClaim account that GoClaims GoodDollar for you every day and sends G$ straight to your wallet.",
    howItWorks: "How it works",
    steps: [
      {
        title: "Connect",
        description:
          "Connect the wallet where you receive GoodDollar.",
      },
      {
        title: "Link",
        description:
          "One quick approval links your GoClaim account to GoodDollar.",
      },
      {
        title: "Earn",
        description:
          "G$ is GoClaimed daily and sent to your wallet automatically.",
      },
    ],
  },
  auth: {
    connectWallet: "Connect wallet",
    walletCardLabel: "Your Connected Wallet",
    changeWallet: "Change wallet",
    signIn: "Sign in",
    signingIn: "Signing in...",
    signInHint:
      "Step 1 — connect your wallet. Step 2 — sign a free message to sign in.",
    sessionHint: "Sign once — your session lasts 30 days",
    checkingSession: "Checking session...",
    goToDashboard: "Go to Dashboard",
    connectToFinishSetup: "Connect wallet to finish setup",
    wrongNetwork: "Wrong network",
    walletMismatch:
      "Connected wallet differs from your signed-in wallet. Switch accounts or sign in again.",
    openingDashboard: "Opening dashboard...",
    checkingVerification: "Checking verification…",
    preparingWallet: "Preparing wallet…",
    verifiedBadge: "Verified",
    getVerified: "Get verified",
    confirmInWallet: "Confirm in wallet",
    signing: "Signing",
    linkedWalletHint:
      "Linked to another identity. Switch to your verified wallet.",
    walletChangedSigningOut: "Wallet changed - signing you out...",
  },
  onboarding: {
    title: "Set up GoClaim account",
    step1: {
      title: "GoClaim account created",
      body: "G$ GoClaimed to your wallet.",
    },
    step2: {
      title: "Link to GoodDollar",
      body: "Approve once.",
      cta: "Approve",
    },
    step3: {
      title: "All set",
      bodyLinked: "Daily GoClaims enabled.",
      bodyPending: "Finish step 2.",
    },
    goToDashboard: "See Dashboard",
  },
  connect: {
    cta: "Link GoClaim account to GoodDollar",
    confirming: "Confirming...",
    confirmInWallet: "Confirm in wallet...",
    linked: "Linked — ready",
    connectWalletFirst: "Connect your GoodDollar wallet first.",
    switchWallet: "Switch to the wallet you signed in with.",
    wrongWallet: "Wrong wallet — switch to the one you signed in with.",
  },
  dashboard: {
    headlineActive: "You're all set",
    headlineSetup: "Welcome back",
    headlineStopped: "GoClaims have stopped",
    subheadActive: (claimSchedule: string) =>
      `GoClaims run ${claimSchedule}.`,
    subheadEnding: (claimSchedule: string) =>
      `GoClaims run ${claimSchedule}. ${PUBLIC_GOCLAIMS_END_NOTE}`,
    subheadUbiPaused:
      "GoodDollar UBI is paused. Today's GoClaim was skipped — you'll receive G$ when claiming resumes.",
    subheadStopped:
      `${PUBLIC_GOCLAIMS_STOPPED_NOTE} You can still view your GoClaim history.`,
    subheadSetup: "Link to GoodDollar to start GoClaiming.",
    loading: "Loading...",
    setupGoClaim: "Set up GoClaim account",
    settingUpGoClaim: "Setting up account...",
    setupHeadline: "Set up GoClaim",
    setupSubhead: "Create account, approve once in GoodDollar.",
    creationPausedHeadline: "Account creation paused",
    creationPausedSubhead: ACCOUNT_CREATION_PAUSED_NOTE,
    setupStepsTitle: "How it works",
    setupSteps: [
      {
        title: "Create account",
        description: "Your GoClaim account is created.",
      },
      {
        title: "Link to GoodDollar",
        description: "Approve once in your wallet.",
      },
      {
        title: "Daily GoClaims",
        description: "G$ is sent to your wallet daily.",
      },
    ],
    noGoClaimAccount: "Your GoClaim account is not set up yet.",
    streakLabel: "GoClaim Streak",
    streakDays: (n: number) => (n === 1 ? "1 day" : `${n} days`),
    streakEmpty: "Your streak starts once your first GoClaim goes through.",
    streakDescription:
      "Your streak is consecutive successful GoClaims. A UBI pause doesn't reset it. A failed day does.",
    streakClose: "Got it",
    totalGoClaims: "Total GoClaims",
    totalGGoClaimed: "Total G$ GoClaimed",
    rootGdBalance: "Current G$ balance",
    lastGoClaimed: "Last GoClaim",
    addressesLabel: "Addresses",
    goClaimAccountLabel: "GoClaim Account",
    walletLabel: "Your Wallet",
    finishSetupCta: "Finish setup",
    backToHome: "Home",
    retry: "Retry",
    signOut: "Sign out",
    signOutConfirmTitle: "Sign out?",
    signOutConfirmBody:
      "You'll need to connect your wallet again to return to GoClaim.",
    signOutConfirmCta: "Sign out",
    signOutCancel: "Cancel",
    signOutConfirming: "Signing out...",
  },
  setupChecklist: {
    title: "Finish setup",
    signedIn: "Signed in",
    linkGoClaimAccount: "Link GoClaim account to GoodDollar",
    goClaimsStart: "Daily GoClaims start",
  },
  goclaimStatus: {
    cardTitle: "GoClaim status",
    active: {
      label: "Active",
      description: "G$ is GoClaimed every day and sent to your wallet.",
    },
    pending: {
      label: "Setup incomplete",
      description: "Link to GoodDollar to start GoClaiming.",
    },
    linked_other: {
      label: "Wrong wallet linked",
      description:
        "This GoClaim account is linked to a different wallet. Contact support or re-setup.",
    },
    inactive: {
      label: "Paused",
      description: "GoClaiming is turned off.",
    },
    stopped: {
      label: "Stopped",
      description: PUBLIC_GOCLAIMS_STOPPED_NOTE,
    },
  },
  goClaimHistory: {
    title: "GoClaim History",
    empty: "No GoClaims yet.",
    number: "#",
    date: "Date",
    status: "Status",
    amount: "G$ sent",
    receipt: "Receipt",
    view: "View",
    viewAllHistory: "View all GoClaims",
    backToDashboard: "Dashboard",
    goClaimsLabel: "GoClaims",
    pageSummaryGdSent: (totalGd: string) => `· ${totalGd} G$ sent`,
  },
  time: {
    claimScheduleUtc: "daily at 12.00 UTC",
    claimScheduleShort: "12.00 UTC daily",
    claimScheduleYourTime: "your time",
  },
  faqs: {
    title: "FAQs",
    subtitle: "Quick answers about how GoClaim works.",
    backToDashboard: "Dashboard",
    homeLink: "Questions? Read the FAQs",
    headerButton: "FAQs",
    items: [
      {
        question: "What is GoClaim?",
        answer:
          "GoClaim GoClaims your daily GoodDollar UBI for you and sends G$ to your wallet automatically.",
      },
      {
        question: "Who can use it?",
        answer:
          "Anyone with a GoodDollar-verified root wallet on Celo. Linked wallets won't work — connect the wallet that receives your UBI.",
      },
      {
        question: "How does setup work?",
        answer:
          "Connect your wallet, sign in, then link your GoClaim account to GoodDollar once. After that, GoClaims run on their own.",
      },
      {
        question: "When are GoClaims made?",
        answer:
          "Every day at 12:00 UTC. G$ is sent to your wallet right after each GoClaim.",
      },
      {
        question: "Where does my G$ go?",
        answer:
          "Straight to the root wallet you connected — the same wallet where you receive GoodDollar.",
      },
      {
        question: "What is the GoClaim account?",
        answer:
          "A GoClaim-managed account on Celo that GoClaims UBI on your behalf. You approve it once in GoodDollar, then it runs in the background.",
      },
      {
        question: "Do I need to come back every day?",
        answer:
          "No. After setup, GoClaim handles daily GoClaims automatically. Check your dashboard anytime to see GoClaim history.",
      },
      {
        question: "Is sign-in free?",
        answer:
          "Yes. Sign-in uses a free wallet message — no gas fee. You only pay gas for the one-time GoodDollar link step.",
      },
    ],
  },
} as const;

export type FaqItem = { question: string; answer: string };

const ACCOUNT_CREATION_FAQ_Q = "Can I create a new GoClaim account?";
const SETUP_FAQ_Q = "How does setup work?";

const WHAT_IS_FAQ_Q = "What is GoClaim?";
const WHEN_FAQ_Q = "When are GoClaims made?";
const COME_BACK_FAQ_Q = "Do I need to come back every day?";

export function getLandingCopy(now: Date = new Date()): {
  headline: string;
  subhead: string;
} {
  if (isPublicGoClaimPeriod(now)) {
    return {
      headline: copy.landing.headline,
      subhead: `${copy.landing.subhead} ${PUBLIC_GOCLAIMS_END_NOTE}`,
    };
  }

  return {
    headline: copy.dashboard.headlineStopped,
    subhead: `${PUBLIC_GOCLAIMS_STOPPED_NOTE} Sign in to view your GoClaim history.`,
  };
}

export function getSetupSteps(now: Date = new Date()) {
  if (isPublicGoClaimPeriod(now)) {
    return copy.dashboard.setupSteps.map((step) =>
      step.title === "Daily GoClaims"
        ? {
            ...step,
            description: `G$ is sent to your wallet daily. ${PUBLIC_GOCLAIMS_END_NOTE}`,
          }
        : { ...step }
    );
  }

  return copy.dashboard.setupSteps.map((step) =>
    step.title === "Daily GoClaims"
      ? {
          ...step,
          title: "GoClaims stopped",
          description: PUBLIC_GOCLAIMS_STOPPED_NOTE,
        }
      : { ...step }
  );
}

export function getFaqItems(
  accountCreationEnabled: boolean,
  now: Date = new Date()
): FaqItem[] {
  const publicClaimsOpen = isPublicGoClaimPeriod(now);
  const accountCreationFaq: FaqItem = {
    question: ACCOUNT_CREATION_FAQ_Q,
    answer: accountCreationEnabled
      ? "Yes. Connect your GoodDollar-verified root wallet on Celo, sign in, and complete the one-time setup."
      : `${ACCOUNT_CREATION_PAUSED_NOTE} You can still sign in and finish setup if you already have a GoClaim account.`,
  };

  const items: FaqItem[] = copy.faqs.items.map((item) => {
    if (item.question === SETUP_FAQ_Q && !accountCreationEnabled) {
      return {
        ...item,
        answer:
          "If you already have a GoClaim account: connect your wallet, sign in, then link your GoClaim account to GoodDollar once. New account registration is paused at the moment.",
      };
    }
    if (item.question === WHAT_IS_FAQ_Q) {
      return {
        ...item,
        answer: publicClaimsOpen
          ? `${item.answer} ${PUBLIC_GOCLAIMS_END_NOTE}`
          : `${PUBLIC_GOCLAIMS_STOPPED_NOTE} You can still sign in to view your GoClaim history.`,
      };
    }
    if (item.question === WHEN_FAQ_Q) {
      return {
        ...item,
        answer: publicClaimsOpen
          ? `Every day at 12:00 UTC through 31 December 2026. G$ is sent to your wallet right after each GoClaim.`
          : PUBLIC_GOCLAIMS_STOPPED_NOTE,
      };
    }
    if (item.question === COME_BACK_FAQ_Q) {
      return {
        ...item,
        answer: publicClaimsOpen
          ? `No. After setup, GoClaim handles daily GoClaims automatically through 31 December 2026. Check your dashboard anytime to see GoClaim history.`
          : "Public GoClaims have stopped. Sign in anytime to see your GoClaim history.",
      };
    }
    return { ...item };
  });

  const whoCanUseIndex = items.findIndex(
    (item) => item.question === "Who can use it?",
  );
  items.splice(whoCanUseIndex + 1, 0, accountCreationFaq);
  return items;
}

/** Client-only: UTC schedule plus local equivalent when in browser. */
export function formatClaimSchedule(): string {
  const base = copy.time.claimScheduleUtc;
  if (typeof window === "undefined") return base;

  try {
    const now = new Date();
    const utcClaimTime = new Date(
      Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate(),
        12,
        0,
        0
      )
    );
    const local = utcClaimTime.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    if (utcClaimTime.getTimezoneOffset() === 0) return base;

    return `${base} (${local} ${copy.time.claimScheduleYourTime})`;
  } catch {
    return base;
  }
}

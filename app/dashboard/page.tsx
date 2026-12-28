"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { GettingStartedHero } from "@/components/GettingStartedHero";
import { SetupPreviewSteps } from "@/components/SetupPreviewSteps";
import { GoClaimStatusCard } from "@/components/GoClaimStatusCard";
import { ClaimHistoryTable } from "@/components/ClaimHistoryTable";
import { DashboardOverviewCard } from "@/components/DashboardOverviewCard";
import { AddressesCard } from "@/components/AddressesCard";
import { OnboardingModal } from "@/components/OnboardingModal";
import { SetupChecklist } from "@/components/SetupChecklist";
import { StreakModal } from "@/components/StreakCard";
import { SignOutConfirmModal } from "@/components/SignOutConfirmModal";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useGoClaimStatus, UnauthorizedError } from "@/lib/hooks/useGoClaimStatus";
import { useSession } from "@/lib/hooks/useSession";
import { copy, formatClaimSchedule } from "@/lib/copy";
import { isPublicGoClaimPeriod } from "@/lib/goClaimSchedule";

const SIGN_OUT_MIN_MS = 500;

function signOutMinDelay() {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, SIGN_OUT_MIN_MS);
  });
}

export default function DashboardPage() {
  const router = useRouter();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [isCreatingGoClaimAccount, setIsCreatingGoClaimAccount] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const autoOnboardingShown = useRef(false);
  const [claimSchedule] = useState(() => formatClaimSchedule());

  const { authenticated, checked, clearSession, refresh } = useSession();
  const { data: status, isLoading, error, refetch } = useGoClaimStatus(2, {
    enabled: checked && authenticated,
  });

  const fetchStatus = useCallback(async () => {
    return refetch();
  }, [refetch]);

  useEffect(() => {
    if (checked && !authenticated) {
      void refresh();
    }
  }, [checked, authenticated, refresh]);

  useEffect(() => {
    if (error instanceof UnauthorizedError) {
      router.push("/");
    }
  }, [error, router]);

  const goClaimAccountAddress = status?.goClaimAccountAddress;
  const linkComplete = status?.linkComplete ?? false;

  useEffect(() => {
    if (!goClaimAccountAddress || linkComplete) return;

    if (!autoOnboardingShown.current) {
      autoOnboardingShown.current = true;
      setShowOnboarding(true);
    }
  }, [goClaimAccountAddress, linkComplete]);

  const showOnboardingModal = showOnboarding;

  async function confirmSignOut() {
    setSigningOut(true);
    try {
      await Promise.all([
        fetch("/api/auth/logout", { method: "POST", credentials: "include" }),
        signOutMinDelay(),
      ]);
      clearSession();
      router.push("/");
    } catch {
      setSigningOut(false);
    }
  }

  async function handleSetupGoClaim() {
    setIsCreatingGoClaimAccount(true);
    try {
      const res = await fetch("/api/goclaim/create", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        return;
      }
      const { data: refreshedStatus } = await fetchStatus();
      const refreshedGoClaimAccountAddress =
        refreshedStatus?.goClaimAccountAddress;
      const refreshedLinkComplete = refreshedStatus?.linkComplete ?? false;

      if (refreshedGoClaimAccountAddress && !refreshedLinkComplete) {
        autoOnboardingShown.current = true;
        setShowOnboarding(true);
      }
    } finally {
      setIsCreatingGoClaimAccount(false);
    }
  }

  const linkStatus = status?.linkStatus ?? "pending";
  const goClaimsEnabled = status?.goClaimsEnabled !== false;
  const continueClaimRoot = status?.continueClaimRoot === true;
  const publicClaimsOpen = isPublicGoClaimPeriod();
  const showError = Boolean(error) && !(error instanceof UnauthorizedError);
  const accountCreationEnabled = status?.accountCreationEnabled !== false;
  const showNoGoClaimAccountSetup = Boolean(
    status && !status.hasGoClaimAccount && !showError && accountCreationEnabled
  );
  const showCreationPaused = Boolean(
    status && !status.hasGoClaimAccount && !showError && !accountCreationEnabled
  );
  const isInitialStatusLoad = isLoading && !status;
  const useSetupLayout = showNoGoClaimAccountSetup || showCreationPaused;

  if (!checked || !authenticated || isInitialStatusLoad) {
    return (
      <div className="app-shell items-center justify-center">
        <LoadingSpinner
          label={
            !checked || !authenticated
              ? copy.auth.checkingSession
              : copy.dashboard.loading
          }
        />
      </div>
    );
  }

  return (
    <div className="app-shell app-shell-pinned">
      <header
        className="header-bar"
        style={{ viewTransitionName: "site-header" }}
      >
        <Link href="/dashboard">
          <BrandLogo size="nav" />
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/faqs"
            transitionTypes={["nav-forward"]}
            className="section-label-inverse hover:bg-white/10 transition-colors shrink-0"
          >
            {copy.faqs.headerButton}
          </Link>
          <a
            href={copy.links.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="section-label-inverse hover:bg-white/10 transition-colors shrink-0"
          >
            {copy.links.websiteLabel}
          </a>
        </nav>
      </header>

      <main
        className={
          useSetupLayout
            ? "flex-1 min-h-0 flex flex-col overflow-y-auto overscroll-contain"
            : "app-shell-scroll py-6 space-y-4"
        }
      >
        {showError ? (
          <div className="flex flex-col items-center justify-center gap-4 py-12">
            <p className="text-red-200 text-center">
              {error?.message ?? "Something went wrong"}
            </p>
            <button onClick={() => fetchStatus()} className="btn-hero-primary">
              {copy.dashboard.retry}
            </button>
          </div>
        ) : showCreationPaused ? (
          <div className="flex-1 flex flex-col items-center justify-center py-10 px-1 min-h-0 overflow-y-auto overscroll-contain">
            <GettingStartedHero
              headline={copy.dashboard.creationPausedHeadline}
              subhead={copy.dashboard.creationPausedSubhead}
            />
          </div>
        ) : showNoGoClaimAccountSetup ? (
          <>
            <div className="flex-1 flex flex-col items-center justify-center py-10 px-1 min-h-0 overflow-y-auto overscroll-contain">
              <GettingStartedHero
                headline={copy.dashboard.setupHeadline}
                subhead={copy.dashboard.setupSubhead}
              >
                <SetupPreviewSteps />
              </GettingStartedHero>
            </div>
            <div className="shrink-0 pb-2 pt-4">
              <button
                onClick={handleSetupGoClaim}
                disabled={isCreatingGoClaimAccount}
                className="btn-primary"
              >
                {isCreatingGoClaimAccount
                  ? copy.dashboard.settingUpGoClaim
                  : copy.dashboard.setupGoClaim}
              </button>
            </div>
          </>
        ) : status ? (
          <>
            <div className="space-y-1">
              <p className="font-display font-bold text-lg text-white tracking-tight">
                {linkComplete
                  ? goClaimsEnabled
                    ? copy.dashboard.headlineActive
                    : copy.dashboard.headlineStopped
                  : copy.dashboard.headlineSetup}
              </p>
              <p className="text-sm text-white/80">
                {linkComplete
                  ? !goClaimsEnabled
                    ? copy.dashboard.subheadStopped
                    : status.ubiSchemePaused
                      ? copy.dashboard.subheadUbiPaused
                      : publicClaimsOpen && !continueClaimRoot
                        ? copy.dashboard.subheadEnding(claimSchedule)
                        : copy.dashboard.subheadActive(claimSchedule)
                  : copy.dashboard.subheadSetup}
              </p>
            </div>

            {!showOnboardingModal && (
              <SetupChecklist
                linkComplete={linkComplete}
                onFinishSetup={() => setShowOnboarding(true)}
              />
            )}

            <GoClaimStatusCard
              status={
                linkStatus === "active"
                  ? goClaimsEnabled
                    ? "active"
                    : "stopped"
                  : linkStatus === "linked_other"
                    ? "linked_other"
                    : status.isActive
                      ? "pending"
                      : "inactive"
              }
            />

            {linkComplete && (
              <>
                <DashboardOverviewCard
                  lifetimeGdClaimed={status.lifetimeGdClaimed ?? "0"}
                  lifetimeGdClaimedUsdm={status.lifetimeGdClaimedUsdm}
                  lifetimeClaims={status.lifetimeClaims ?? 0}
                  rootGdBalance={status.rootGdBalance ?? null}
                  rootGdBalanceUsdm={status.rootGdBalanceUsdm}
                  lastClaimedAt={status.lastClaimedAt}
                  streak={status.claimStreak ?? 0}
                  onStreakOpen={() => setShowStreakModal(true)}
                />

                <AddressesCard
                  rootAddress={status.rootAddress}
                  goClaimAccountAddress={goClaimAccountAddress}
                />
              </>
            )}

            {linkComplete && (
              <ClaimHistoryTable
                logs={status.claimLogs ?? []}
                limit={1}
                viewAllHref="/history"
                totalCount={status.lifetimeClaims}
              />
            )}
          </>
        ) : null}
      </main>

      <footer className="app-shell-footer">
        <button
          onClick={() => setShowSignOutModal(true)}
          className="btn-hero-tertiary"
        >
          {copy.dashboard.signOut}
        </button>
      </footer>

      {showOnboardingModal && goClaimAccountAddress && (
        <OnboardingModal
          goClaimAccountAddress={goClaimAccountAddress}
          rootAddress={status?.rootAddress}
          linkComplete={linkComplete}
          onConnected={fetchStatus}
          onClose={() => setShowOnboarding(false)}
        />
      )}

      {linkComplete && (
        <StreakModal
          streak={status?.claimStreak ?? 0}
          open={showStreakModal}
          onClose={() => setShowStreakModal(false)}
        />
      )}

      <SignOutConfirmModal
        open={showSignOutModal && !signingOut}
        onClose={() => setShowSignOutModal(false)}
        onConfirm={confirmSignOut}
        confirming={signingOut}
      />

      {signingOut && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-shell">
          <LoadingSpinner label={copy.dashboard.signOutConfirming} />
        </div>
      )}
    </div>
  );
}

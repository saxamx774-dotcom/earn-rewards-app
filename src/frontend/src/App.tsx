import { Toaster } from "@/components/ui/sonner";
import { AppProvider, useApp } from "./contexts/AppContext";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { AdminPage } from "./pages/AdminPage";
import { AdsPage } from "./pages/AdsPage";
import { AffiliatePage } from "./pages/AffiliatePage";
import { DailyRewardPage } from "./pages/DailyRewardPage";
import { EarnPage } from "./pages/EarnPage";
import { HelpPage } from "./pages/HelpPage";
import { HomePage } from "./pages/HomePage";
import { KYCPage } from "./pages/KYCPage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { LoginPage } from "./pages/LoginPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ProfilePage } from "./pages/ProfilePage";
import { QuizPage } from "./pages/QuizPage";
import { ReferralPage } from "./pages/ReferralPage";
import { ScratchCardPage } from "./pages/ScratchCardPage";
import { SpinWheelPage } from "./pages/SpinWheelPage";
import { TasksPage } from "./pages/TasksPage";
import { TermsPage } from "./pages/TermsPage";
import { WalletPage } from "./pages/WalletPage";
import { WithdrawPage } from "./pages/WithdrawPage";

function Router() {
  const { currentPath, navigate } = useApp();
  const { identity, isInitializing } = useInternetIdentity();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-brand-lavender flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🪙</div>
          <p className="text-brand-purple font-semibold">Loading CashPe...</p>
        </div>
      </div>
    );
  }

  // Admin route - no auth required
  if (currentPath === "/admin") return <AdminPage />;

  // Auth redirect
  if (!isAuthenticated) {
    if (
      currentPath !== "/" &&
      currentPath !== "/privacy" &&
      currentPath !== "/terms"
    ) {
      navigate("/");
      return <LoginPage />;
    }
  } else if (currentPath === "/") {
    navigate("/home");
    return null;
  }

  switch (currentPath) {
    case "/":
      return <LoginPage />;
    case "/home":
      return <HomePage />;
    case "/earn":
      return <EarnPage />;
    case "/daily":
      return <DailyRewardPage />;
    case "/spin":
      return <SpinWheelPage />;
    case "/scratch":
      return <ScratchCardPage />;
    case "/tasks":
      return <TasksPage />;
    case "/referral":
      return <ReferralPage />;
    case "/affiliate":
      return <AffiliatePage />;
    case "/quiz":
      return <QuizPage />;
    case "/ads":
      return <AdsPage />;
    case "/wallet":
      return <WalletPage />;
    case "/withdraw":
      return <WithdrawPage />;
    case "/kyc":
      return <KYCPage />;
    case "/leaderboard":
      return <LeaderboardPage />;
    case "/notifications":
      return <NotificationsPage />;
    case "/profile":
      return <ProfilePage />;
    case "/help":
      return <HelpPage />;
    case "/privacy":
      return <PrivacyPage />;
    case "/terms":
      return <TermsPage />;
    default:
      return isAuthenticated ? <HomePage /> : <LoginPage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Router />
      <Toaster position="top-center" />
    </AppProvider>
  );
}

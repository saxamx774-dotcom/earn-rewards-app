import { Bell, Home, Trophy, User, Wallet, Zap } from "lucide-react";
import type { ReactNode } from "react";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
}

export function Layout({ children, title, showBack }: LayoutProps) {
  const { navigate, currentPath, balance, unreadCount } = useApp();
  const t = useT();

  const navItems = [
    { path: "/home", icon: Home, label: t("home") },
    { path: "/earn", icon: Zap, label: t("earn") },
    { path: "/wallet", icon: Wallet, label: t("wallet") },
    { path: "/leaderboard", icon: Trophy, label: t("leaderboard") },
    { path: "/profile", icon: User, label: t("profile") },
  ];

  return (
    <div className="min-h-screen bg-brand-lavender flex justify-center">
      <div className="w-full max-w-[430px] flex flex-col min-h-screen relative">
        {/* Header */}
        <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            {showBack && (
              <button
                type="button"
                onClick={() => window.history.back()}
                className="mr-1 text-brand-purple"
                data-ocid="layout.back_button"
              >
                ←
              </button>
            )}
            <span className="text-xl font-bold bg-gradient-to-r from-brand-purple to-purple-400 bg-clip-text text-transparent">
              {title || t("appName")}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-brand-purple bg-purple-50 px-3 py-1 rounded-full">
              ₹{balance.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={() => navigate("/notifications")}
              className="relative"
              data-ocid="layout.notifications_button"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1 overflow-y-auto pb-24">{children}</main>

        {/* Bottom Nav */}
        <nav
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50"
          style={{ width: "min(400px, calc(100vw - 32px))" }}
        >
          <div className="bg-white rounded-full shadow-xl border border-gray-100 flex items-center justify-around px-2 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentPath === item.path;
              return (
                <button
                  type="button"
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-full transition-all ${
                    active ? "bg-brand-purple text-white" : "text-gray-400"
                  }`}
                  data-ocid={`nav.${item.label.toLowerCase()}.link`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

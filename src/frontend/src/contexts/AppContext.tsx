import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { TranslationKey } from "../i18n/translations";

export interface EarningEntry {
  id: string;
  source: string;
  amount: number;
  date: string;
}

export interface Notification {
  id: string;
  message: string;
  type: "reward" | "referral" | "withdrawal" | "contest" | "info";
  read: boolean;
  timestamp: string;
}

export interface AppContextType {
  // Navigation
  currentPath: string;
  navigate: (path: string) => void;

  // Balance
  balance: number;
  addBalance: (amount: number, source: string) => boolean;
  dailyEarnings: number;

  // Earning history
  earningHistory: EarningEntry[];

  // Notifications
  notifications: Notification[];
  addNotification: (message: string, type: Notification["type"]) => void;
  markAllRead: () => void;
  unreadCount: number;

  // Language
  language: "en" | "hi";
  setLanguage: (lang: "en" | "hi") => void;

  // KYC
  kycLevel: "none" | "mini" | "full";
  setKycLevel: (level: "none" | "mini" | "full") => void;

  // Daily states
  dailyClaimDone: boolean;
  setDailyClaimDone: (done: boolean) => void;
  spinDone: boolean;
  setSpinDone: (done: boolean) => void;
  scratchDone: boolean;
  setScratchDone: (done: boolean) => void;

  // Streak
  streak: number;
  setStreak: (s: number) => void;

  // Tasks
  completedTasks: string[];
  addCompletedTask: (taskId: string) => void;

  // Referral
  referralCode: string;
  referralCount: number;
  addReferral: (level: 1 | 2) => void;

  // User
  userName: string;
  setUserName: (n: string) => void;
  userPhone: string;
  setUserPhone: (p: string) => void;

  // Activities
  adsWatched: number;
  setAdsWatched: (n: number) => void;
  quizPlays: number;
  setQuizPlays: (n: number) => void;
  affiliateClicks: number;
  setAffiliateClicks: (n: number) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

const today = () => new Date().toDateString();

function getOrSetCode(): string {
  let code = localStorage.getItem("referralCode");
  if (!code) {
    code = Math.random().toString(36).substring(2, 10).toUpperCase();
    localStorage.setItem("referralCode", code);
  }
  return code;
}

function todayKey(key: string): boolean {
  return localStorage.getItem(key) === today();
}

function setTodayKey(key: string): void {
  localStorage.setItem(key, today());
}

function getNum(key: string, def: number): number {
  const v = localStorage.getItem(key);
  return v !== null ? Number(v) : def;
}

function setNum(key: string, val: number): void {
  localStorage.setItem(key, String(val));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [balance, setBalance] = useState(() => getNum("balance", 10));
  const [dailyEarnings, setDailyEarnings] = useState(() => {
    if (localStorage.getItem("dailyEarningsDate") === today()) {
      return getNum("dailyEarnings", 0);
    }
    return 0;
  });
  const [earningHistory, setEarningHistory] = useState<EarningEntry[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("earningHistory") || "[]");
    } catch {
      return [];
    }
  });
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("notifications") || "[]");
    } catch {
      return [
        {
          id: "1",
          message: "Welcome to CashPe! ₹10 bonus added.",
          type: "reward",
          read: false,
          timestamp: new Date().toISOString(),
        },
      ];
    }
  });
  const [language, setLanguageState] = useState<"en" | "hi">(
    (localStorage.getItem("language") as "en" | "hi") || "en",
  );
  const [kycLevel, setKycLevelState] = useState<"none" | "mini" | "full">(
    (localStorage.getItem("kycLevel") as "none" | "mini" | "full") || "none",
  );
  const [dailyClaimDone, setDailyClaimDoneState] = useState(() =>
    todayKey("dailyClaim"),
  );
  const [spinDone, setSpinDoneState] = useState(() => todayKey("spinDone"));
  const [scratchDone, setScratchDoneState] = useState(() =>
    todayKey("scratchDone"),
  );
  const [streak, setStreakState] = useState(() => getNum("streak", 1));
  const [completedTasks, setCompletedTasks] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("completedTasks") || "[]");
    } catch {
      return [];
    }
  });
  const [referralCode] = useState(getOrSetCode);
  const [referralCount, setReferralCount] = useState(() =>
    getNum("referralCount", 3),
  );
  const [userName, setUserNameState] = useState(
    () => localStorage.getItem("userName") || "Priya S",
  );
  const [userPhone, setUserPhoneState] = useState(
    () => localStorage.getItem("userPhone") || "+91 98765 43210",
  );
  const [adsWatched, setAdsWatchedState] = useState(() => {
    if (localStorage.getItem("adsDate") === today())
      return getNum("adsWatched", 0);
    return 0;
  });
  const [quizPlays, setQuizPlaysState] = useState(() => {
    if (localStorage.getItem("quizDate") === today())
      return getNum("quizPlays", 0);
    return 0;
  });
  const [affiliateClicks, setAffiliateClicksState] = useState(() => {
    if (localStorage.getItem("affiliateDate") === today())
      return getNum("affiliateClicks", 0);
    return 0;
  });

  useEffect(() => {
    const handlePop = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  const navigate = useCallback((path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
  }, []);

  const addBalance = useCallback(
    (amount: number, source: string): boolean => {
      if (dailyEarnings >= 50) return false;
      const capped = Math.min(amount, 50 - dailyEarnings);
      setBalance((prev) => {
        const n = prev + capped;
        setNum("balance", n);
        return n;
      });
      setDailyEarnings((prev) => {
        const n = prev + capped;
        setNum("dailyEarnings", n);
        localStorage.setItem("dailyEarningsDate", today());
        return n;
      });
      const entry: EarningEntry = {
        id: Date.now().toString(),
        source,
        amount: capped,
        date: new Date().toLocaleDateString(),
      };
      setEarningHistory((prev) => {
        const n = [entry, ...prev].slice(0, 50);
        localStorage.setItem("earningHistory", JSON.stringify(n));
        return n;
      });
      return true;
    },
    [dailyEarnings],
  );

  const addNotification = useCallback(
    (message: string, type: Notification["type"]) => {
      const n: Notification = {
        id: Date.now().toString(),
        message,
        type,
        read: false,
        timestamp: new Date().toISOString(),
      };
      setNotifications((prev) => {
        const arr = [n, ...prev];
        localStorage.setItem("notifications", JSON.stringify(arr));
        return arr;
      });
    },
    [],
  );

  const markAllRead = useCallback(() => {
    setNotifications((prev) => {
      const arr = prev.map((n) => ({ ...n, read: true }));
      localStorage.setItem("notifications", JSON.stringify(arr));
      return arr;
    });
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const setLanguage = (lang: "en" | "hi") => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };
  const setKycLevel = (level: "none" | "mini" | "full") => {
    setKycLevelState(level);
    localStorage.setItem("kycLevel", level);
  };
  const setDailyClaimDone = (done: boolean) => {
    setDailyClaimDoneState(done);
    if (done) setTodayKey("dailyClaim");
  };
  const setSpinDone = (done: boolean) => {
    setSpinDoneState(done);
    if (done) setTodayKey("spinDone");
  };
  const setScratchDone = (done: boolean) => {
    setScratchDoneState(done);
    if (done) setTodayKey("scratchDone");
  };
  const setStreak = (s: number) => {
    setStreakState(s);
    setNum("streak", s);
  };
  const addCompletedTask = (taskId: string) => {
    setCompletedTasks((prev) => {
      const n = [...prev, taskId];
      localStorage.setItem("completedTasks", JSON.stringify(n));
      return n;
    });
  };
  const addReferral = (level: 1 | 2) => {
    setReferralCount((prev) => {
      const n = prev + 1;
      setNum("referralCount", n);
      return n;
    });
    addBalance(
      level === 1 ? 5 : 2,
      level === 1 ? "Level 1 Referral" : "Level 2 Referral",
    );
    addNotification(
      `New ${level === 1 ? "Level 1" : "Level 2"} referral! ₹${level === 1 ? 5 : 2} added.`,
      "referral",
    );
  };
  const setUserName = (n: string) => {
    setUserNameState(n);
    localStorage.setItem("userName", n);
  };
  const setUserPhone = (p: string) => {
    setUserPhoneState(p);
    localStorage.setItem("userPhone", p);
  };
  const setAdsWatched = (n: number) => {
    setAdsWatchedState(n);
    setNum("adsWatched", n);
    localStorage.setItem("adsDate", today());
  };
  const setQuizPlays = (n: number) => {
    setQuizPlaysState(n);
    setNum("quizPlays", n);
    localStorage.setItem("quizDate", today());
  };
  const setAffiliateClicks = (n: number) => {
    setAffiliateClicksState(n);
    setNum("affiliateClicks", n);
    localStorage.setItem("affiliateDate", today());
  };

  return (
    <AppContext.Provider
      value={{
        currentPath,
        navigate,
        balance,
        addBalance,
        dailyEarnings,
        earningHistory,
        notifications,
        addNotification,
        markAllRead,
        unreadCount,
        language,
        setLanguage,
        kycLevel,
        setKycLevel,
        dailyClaimDone,
        setDailyClaimDone,
        spinDone,
        setSpinDone,
        scratchDone,
        setScratchDone,
        streak,
        setStreak,
        completedTasks,
        addCompletedTask,
        referralCode,
        referralCount,
        addReferral,
        userName,
        setUserName,
        userPhone,
        setUserPhone,
        adsWatched,
        setAdsWatched,
        quizPlays,
        setQuizPlays,
        affiliateClicks,
        setAffiliateClicks,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

// Suppress unused import warning
export type { TranslationKey };

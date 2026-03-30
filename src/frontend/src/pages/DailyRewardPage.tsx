import { Button } from "@/components/ui/button";
import { Calendar, CheckCircle, Flame } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

export function DailyRewardPage() {
  const {
    dailyClaimDone,
    setDailyClaimDone,
    addBalance,
    addNotification,
    streak,
    setStreak,
    dailyEarnings,
  } = useApp();
  const t = useT();

  const handleClaim = () => {
    if (dailyEarnings >= 50) {
      toast.error(t("cap"));
      return;
    }
    addBalance(1, "Daily Reward");
    setDailyClaimDone(true);
    setStreak(streak + 1);
    addNotification("Daily reward claimed! ₹1 added.", "reward");
    toast.success("₹1 added to your wallet! 🎉");
  };

  const streakBonus =
    streak >= 7
      ? "₹3 bonus streak reward!"
      : streak >= 3
        ? "₹1 streak bonus!"
        : null;

  return (
    <Layout title={t("dailyReward")} showBack>
      <div className="p-4 space-y-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="text-6xl mb-3">🎁</div>
          <h2 className="text-2xl font-bold text-gray-800">Daily Reward</h2>
          <p className="text-gray-500 text-sm mt-1">
            Come back every day to earn ₹1
          </p>

          <div className="flex items-center justify-center gap-2 mt-4 bg-orange-50 rounded-xl p-3">
            <Flame className="w-5 h-5 text-brand-orange" />
            <span className="font-bold text-brand-orange text-lg">
              {streak} Day Streak
            </span>
          </div>

          {streakBonus && (
            <div className="mt-3 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              <p className="text-yellow-700 font-semibold text-sm">
                🔥 {streakBonus}
              </p>
            </div>
          )}

          <div className="mt-6">
            {dailyClaimDone ? (
              <div className="flex items-center justify-center gap-2 bg-green-50 text-brand-green rounded-xl py-3">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">{t("claimed")}</span>
              </div>
            ) : (
              <Button
                onClick={handleClaim}
                className="w-full bg-brand-purple hover:bg-purple-700 text-white font-bold py-4 rounded-xl text-lg"
                data-ocid="daily_reward.claim_button"
              >
                {t("claim")}
              </Button>
            )}
          </div>
        </div>

        {/* Streak calendar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Streak Calendar
          </h3>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: 7 }, (_, i) => (
              <div
                key={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold ${
                  i < streak % 7
                    ? "bg-brand-purple text-white"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {["M", "T", "W", "T", "F", "S", "S"][i]}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Streak Rewards</h3>
          <div className="space-y-2">
            {[
              { days: 3, bonus: "₹1 bonus" },
              { days: 7, bonus: "₹3 bonus" },
              { days: 30, bonus: "₹15 bonus" },
            ].map((r) => (
              <div
                key={r.days}
                className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
              >
                <span className="text-sm text-gray-600">
                  🔥 {r.days} day streak
                </span>
                <span className="font-bold text-brand-orange">{r.bonus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

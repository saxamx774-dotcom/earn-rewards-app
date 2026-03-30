import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlayCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BannerAd } from "../components/BannerAd";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const MAX_ADS = 5;

export function AdsPage() {
  const {
    adsWatched,
    setAdsWatched,
    addBalance,
    addNotification,
    dailyEarnings,
  } = useApp();
  const t = useT();
  const [watching, setWatching] = useState(false);
  const [progress, setProgress] = useState(0);

  const watchAd = () => {
    if (adsWatched >= MAX_ADS || watching) return;
    if (dailyEarnings >= 50) {
      toast.error(t("cap"));
      return;
    }
    setWatching(true);
    setProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 20;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setWatching(false);
        addBalance(0.5, "Watch Ad");
        setAdsWatched(adsWatched + 1);
        addNotification(t("adComplete"), "reward");
        toast.success(t("adComplete"));
      }
    }, 1000);
  };

  const adCards = Array.from({ length: MAX_ADS }, (_, i) => i);

  return (
    <Layout title={t("watchEarn")} showBack>
      <div className="p-4 space-y-4">
        <div className="bg-gradient-to-r from-brand-orange to-red-400 rounded-2xl p-4 text-white">
          <p className="font-bold">Watch Ads & Earn ₹0.50 Each 📺</p>
          <p className="text-white/80 text-sm mt-1">
            {adsWatched}/{MAX_ADS} ads watched today
          </p>
        </div>

        <Progress
          value={(adsWatched / MAX_ADS) * 100}
          className="h-3"
          data-ocid="ads.loading_state"
        />

        {watching && (
          <div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center space-y-3"
            data-ocid="ads.loading_state"
          >
            <div className="text-4xl animate-pulse">📺</div>
            <p className="font-semibold text-gray-800">{t("watching")}</p>
            <Progress value={progress} className="h-3" />
            <p className="text-sm text-gray-500">
              {progress / 20}s remaining...
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3">
          {adCards.map((i) => {
            const watched = i < adsWatched;
            return (
              <div
                key={i}
                className={`bg-white rounded-2xl shadow-sm border p-4 flex items-center gap-4 ${
                  watched ? "border-green-200 opacity-60" : "border-gray-100"
                }`}
                data-ocid={`ads.item.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                    watched ? "bg-green-100" : "bg-orange-100"
                  }`}
                >
                  {watched ? "✅" : "▶️"}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">
                    Ad {i + 1}
                  </p>
                  <p className="text-xs text-gray-500">
                    30 second ad • Earn ₹0.50
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={watchAd}
                  disabled={watched || watching || adsWatched >= MAX_ADS}
                  className={
                    watched
                      ? "bg-brand-green text-white"
                      : "bg-brand-orange text-white"
                  }
                  data-ocid={`ads.watch_button.${i + 1}`}
                >
                  {watched
                    ? "Done"
                    : watching && i === adsWatched
                      ? "Watching..."
                      : "Watch"}
                </Button>
              </div>
            );
          })}
        </div>

        {adsWatched >= MAX_ADS && (
          <div
            className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center"
            data-ocid="ads.success_state"
          >
            <p className="font-bold text-brand-green">🎉 Daily ads complete!</p>
            <p className="text-sm text-gray-600 mt-1">
              Total earned: ₹{(MAX_ADS * 0.5).toFixed(2)}
            </p>
          </div>
        )}

        <BannerAd />
      </div>
    </Layout>
  );
}

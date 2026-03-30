import {
  Calendar,
  CheckSquare,
  Gift,
  PlayCircle,
  ShoppingBag,
  Users,
  Zap,
} from "lucide-react";
import { BalanceBanner } from "../components/BalanceBanner";
import { BannerAd } from "../components/BannerAd";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const EARN_CARDS = [
  {
    icon: Calendar,
    color: "bg-purple-100 text-brand-purple",
    key: "dailyReward",
    reward: "₹1/day",
    path: "/daily",
  },
  {
    icon: Users,
    color: "bg-blue-100 text-blue-600",
    key: "referral",
    reward: "₹5/ref",
    path: "/referral",
  },
  {
    icon: CheckSquare,
    color: "bg-green-100 text-brand-green",
    key: "tasks",
    reward: "₹1-5",
    path: "/tasks",
  },
  {
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
    key: "spinWheel",
    reward: "₹0-10",
    path: "/spin",
  },
  {
    icon: PlayCircle,
    color: "bg-orange-100 text-brand-orange",
    key: "watchAd",
    reward: "₹0.5/ad",
    path: "/ads",
  },
  {
    icon: Gift,
    color: "bg-pink-100 text-pink-600",
    key: "scratchCard",
    reward: "₹1-10",
    path: "/scratch",
  },
];

const PRODUCTS = [
  {
    emoji: "🎧",
    name: "boAt Rockerz Earphones",
    price: "₹1,299",
    platform: "Amazon",
    reward: "₹0.10",
  },
  {
    emoji: "⌚",
    name: "Noise ColorFit Watch",
    price: "₹2,499",
    platform: "Flipkart",
    reward: "₹0.10",
  },
  {
    emoji: "📱",
    name: "Redmi Note 13 Case",
    price: "₹299",
    platform: "Amazon",
    reward: "₹0.10",
  },
];

export function HomePage() {
  const { navigate, addBalance, addNotification } = useApp();
  const t = useT();

  const handleDailyClick = () => navigate("/daily");

  return (
    <Layout>
      <BalanceBanner />

      {/* Quick Earn */}
      <section className="px-4 mt-5">
        <h2 className="font-bold text-gray-800 text-lg mb-3">
          {t("quickEarn")}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {EARN_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <button
                type="button"
                key={card.key}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-2 cursor-pointer active:scale-95 transition-transform text-left w-full"
                onClick={() =>
                  card.path === "/daily"
                    ? handleDailyClick()
                    : navigate(card.path)
                }
                data-ocid={`earn.item.${i + 1}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <p className="font-semibold text-gray-800 text-sm">
                  {t(card.key as any)}
                </p>
                <p className="text-xs text-gray-500">
                  Earn up to{" "}
                  <span className="font-bold text-brand-purple">
                    {card.reward}
                  </span>
                </p>
                <span className="mt-auto bg-brand-purple text-white text-xs font-semibold py-1.5 rounded-lg text-center">
                  Earn Now
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trending Products */}
      <section className="px-4 mt-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold text-gray-800 text-lg">
            {t("trendingProducts")}
          </h2>
          <button
            type="button"
            onClick={() => navigate("/affiliate")}
            className="text-brand-purple text-sm font-medium"
          >
            {t("viewAll")}
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {PRODUCTS.map((p) => (
            <div
              key={p.name}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 min-w-[160px] flex flex-col gap-2"
            >
              <div className="text-4xl text-center">{p.emoji}</div>
              <p className="font-medium text-gray-800 text-sm line-clamp-2">
                {p.name}
              </p>
              <p className="text-brand-purple font-bold text-sm">{p.price}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-orange-50 text-brand-orange font-semibold px-2 py-0.5 rounded-full">
                  {p.reward}
                </span>
                <span className="text-xs text-gray-400">{p.platform}</span>
              </div>
              <button
                type="button"
                className="mt-1 bg-brand-orange text-white text-xs font-semibold py-1.5 rounded-lg"
                onClick={() => {
                  addBalance(0.1, "Affiliate");
                  addNotification(`Earned ₹0.10 from ${p.name}`, "reward");
                }}
                data-ocid="trending.product_card"
              >
                {t("shopEarn")}
              </button>
            </div>
          ))}
        </div>
      </section>

      <BannerAd />

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-4 px-4">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          caffeine.ai
        </a>
      </footer>
    </Layout>
  );
}

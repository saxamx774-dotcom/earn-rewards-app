import {
  Calendar,
  CheckSquare,
  ChevronRight,
  Gamepad2,
  Gift,
  PlayCircle,
  ShoppingBag,
  Users,
  Zap,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const EARN_METHODS = [
  {
    icon: "🎁",
    path: "/daily",
    key: "dailyReward",
    desc: "Claim ₹1 every day + streak bonuses",
    max: "₹1/day",
  },
  {
    icon: "🎰",
    path: "/spin",
    key: "spinWheel",
    desc: "Spin for random rewards daily",
    max: "₹0-10",
  },
  {
    icon: "🃏",
    path: "/scratch",
    key: "scratchCard",
    desc: "Scratch & reveal daily prize",
    max: "₹1-10",
  },
  {
    icon: "✅",
    path: "/tasks",
    key: "tasks",
    desc: "Complete surveys, installs & more",
    max: "₹1-5 each",
  },
  {
    icon: "👥",
    path: "/referral",
    key: "referral",
    desc: "₹5 per L1 referral, ₹2 per L2",
    max: "Unlimited",
  },
  {
    icon: "🛍️",
    path: "/affiliate",
    key: "shopEarn",
    desc: "Earn on Amazon & Flipkart clicks",
    max: "₹0.10/click",
  },
  {
    icon: "▶️",
    path: "/ads",
    key: "watchAd",
    desc: "Watch short ads to earn coins",
    max: "₹0.5 each",
  },
  {
    icon: "🧠",
    path: "/quiz",
    key: "quiz",
    desc: "Quiz & memory games for rewards",
    max: "₹1/correct",
  },
];

export function EarnPage() {
  const { navigate } = useApp();
  const t = useT();

  return (
    <Layout title={t("earn")}>
      <div className="p-4 space-y-3">
        <div className="bg-gradient-to-r from-brand-purple to-purple-400 rounded-2xl p-4 text-white">
          <p className="font-bold text-lg">Multiple Ways to Earn 💰</p>
          <p className="text-purple-200 text-sm mt-1">
            Daily cap: ₹50 • Withdraw at ₹100
          </p>
        </div>

        {EARN_METHODS.map((method, i) => (
          <button
            type="button"
            key={method.path}
            onClick={() => navigate(method.path)}
            className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4 active:scale-95 transition-transform"
            data-ocid={`earn.item.${i + 1}`}
          >
            <div className="text-3xl">{method.icon}</div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800">
                {t(method.key as any)}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{method.desc}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-brand-orange bg-orange-50 px-2 py-1 rounded-full">
                {method.max}
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400 mt-1 ml-auto" />
            </div>
          </button>
        ))}
      </div>
    </Layout>
  );
}

import { Flame } from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

export function BalanceBanner() {
  const { balance, streak, navigate } = useApp();
  const t = useT();

  return (
    <div
      className="relative overflow-hidden rounded-2xl mx-4 mt-4 p-5 text-white"
      style={{
        background:
          "linear-gradient(135deg, #6D28D9 0%, #4F46E5 50%, #0891B2 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
        style={{ background: "#F97316" }}
      />
      <div
        className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-20"
        style={{ background: "#22C55E" }}
      />
      <div
        className="absolute top-2 right-16 w-16 h-16 rounded-full opacity-10"
        style={{ background: "white" }}
      />

      <div className="relative z-10">
        <p className="text-purple-200 text-sm font-medium">{t("balance")}</p>
        <p className="text-4xl font-bold mt-1">₹{balance.toFixed(2)}</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-300" />
            <span className="text-sm text-purple-200">
              <span className="font-bold text-white">{streak}</span>{" "}
              {t("streakDay")}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate("/withdraw")}
            className="bg-white text-brand-purple text-sm font-semibold px-4 py-1.5 rounded-full shadow"
            data-ocid="balance_banner.redeem_button"
          >
            {t("redeemNow")}
          </button>
        </div>
      </div>
    </div>
  );
}

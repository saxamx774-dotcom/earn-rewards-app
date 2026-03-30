import { toast } from "sonner";
import { BannerAd } from "../components/BannerAd";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const PRODUCTS = [
  {
    id: 1,
    title: "boAt Rockerz Earphones",
    price: "₹1,299",
    platform: "Amazon",
    reward: "₹0.10",
    img: "🎧",
    url: "https://amazon.in",
  },
  {
    id: 2,
    title: "Noise ColorFit Watch",
    price: "₹2,499",
    platform: "Flipkart",
    reward: "₹0.10",
    img: "⌚",
    url: "https://flipkart.com",
  },
  {
    id: 3,
    title: "Redmi Note 13 Case",
    price: "₹299",
    platform: "Amazon",
    reward: "₹0.10",
    img: "📱",
    url: "https://amazon.in",
  },
  {
    id: 4,
    title: "Fastrack Sunglasses",
    price: "₹799",
    platform: "Flipkart",
    reward: "₹0.10",
    img: "🕶️",
    url: "https://flipkart.com",
  },
  {
    id: 5,
    title: "Prestige Mixer Grinder",
    price: "₹3,999",
    platform: "Amazon",
    reward: "₹0.10",
    img: "🍳",
    url: "https://amazon.in",
  },
  {
    id: 6,
    title: "Milton Water Bottle",
    price: "₹399",
    platform: "Flipkart",
    reward: "₹0.10",
    img: "🫙",
    url: "https://flipkart.com",
  },
];

export function AffiliatePage() {
  const {
    addBalance,
    addNotification,
    affiliateClicks,
    setAffiliateClicks,
    dailyEarnings,
  } = useApp();
  const t = useT();

  const handleShop = (product: (typeof PRODUCTS)[0]) => {
    if (affiliateClicks >= 10) {
      toast.error("Max 10 affiliate clicks per day");
      return;
    }
    if (dailyEarnings >= 50) {
      toast.error(t("cap"));
      return;
    }
    addBalance(0.1, `Affiliate: ${product.title}`);
    setAffiliateClicks(affiliateClicks + 1);
    addNotification(`Earned ₹0.10 from ${product.title}`, "reward");
    toast.success(`₹0.10 added! (${affiliateClicks + 1}/10 clicks used)`);
    window.open(product.url, "_blank");
  };

  return (
    <Layout title={t("shopEarn")} showBack>
      <div className="p-4 space-y-4">
        <div className="bg-gradient-to-r from-brand-orange to-yellow-400 rounded-2xl p-4 text-white">
          <p className="font-bold">Shop & Earn Cashback 🛍️</p>
          <p className="text-white/80 text-sm mt-1">
            Earn ₹0.10 per click • {affiliateClicks}/10 clicks today
          </p>
        </div>

        <BannerAd />

        <div className="grid grid-cols-2 gap-3">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-2"
              data-ocid={`affiliate.item.${i + 1}`}
            >
              <div className="text-4xl text-center">{p.img}</div>
              <p className="font-semibold text-gray-800 text-sm line-clamp-2">
                {p.title}
              </p>
              <p className="text-brand-purple font-bold">{p.price}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">{p.platform}</span>
                <span className="text-xs bg-orange-50 text-brand-orange font-bold px-2 py-0.5 rounded-full">
                  {p.reward}
                </span>
              </div>
              <button
                type="button"
                className={`mt-1 text-white text-xs font-semibold py-2 rounded-xl ${
                  affiliateClicks >= 10 ? "bg-gray-300" : "bg-brand-orange"
                }`}
                onClick={() => handleShop(p)}
                disabled={affiliateClicks >= 10}
                data-ocid={`affiliate.shop_button.${i + 1}`}
              >
                {t("shopEarn")}
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

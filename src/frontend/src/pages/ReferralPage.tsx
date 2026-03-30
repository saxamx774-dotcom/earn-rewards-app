import { Button } from "@/components/ui/button";
import { Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const SAMPLE_REFS = [
  { name: "Rahul M", level: 1, earned: "₹5", date: "2 days ago" },
  { name: "Sunita K", level: 1, earned: "₹5", date: "5 days ago" },
  { name: "Vikram P", level: 2, earned: "₹2", date: "1 week ago" },
];

export function ReferralPage() {
  const { referralCode, referralCount, addReferral } = useApp();
  const t = useT();
  const [copied, setCopied] = useState(false);

  const referralLink = `https://cashpe.app/ref/${referralCode}`;

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink).then(() => {
      setCopied(true);
      toast.success(t("copied"));
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`Join CashPe and earn money! Use my referral code: ${referralCode} - ${referralLink}`)}`,
      "_blank",
    );
  };

  return (
    <Layout title={t("referral")} showBack>
      <div className="p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
            <p className="text-3xl font-bold text-brand-purple">
              {referralCount}
            </p>
            <p className="text-xs text-gray-500 mt-1">Total Referrals</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 text-center">
            <p className="text-3xl font-bold text-brand-orange">
              ₹{referralCount * 3.5}
            </p>
            <p className="text-xs text-gray-500 mt-1">Total Earned</p>
          </div>
        </div>

        {/* Referral Link */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <p className="font-semibold text-gray-800 mb-3">
            {t("referralLink")}
          </p>
          <div className="bg-brand-lavender rounded-xl p-3 flex items-center gap-2">
            <p className="flex-1 text-sm text-gray-700 font-mono truncate">
              {referralLink}
            </p>
            <Button
              size="sm"
              onClick={copyLink}
              className="bg-brand-purple text-white flex-shrink-0"
              data-ocid="referral.copy_button"
            >
              <Copy className="w-3 h-3 mr-1" />
              {copied ? t("copied") : t("copyLink")}
            </Button>
          </div>
          <div className="mt-2 bg-gray-100 rounded-xl p-2 text-center">
            <span className="font-mono font-bold text-brand-purple tracking-widest text-lg">
              {referralCode}
            </span>
          </div>
        </div>

        {/* Share buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={shareWhatsApp}
            className="bg-green-500 hover:bg-green-600 text-white"
            data-ocid="referral.whatsapp_button"
          >
            <Share2 className="w-4 h-4 mr-2" />
            {t("shareWhatsApp")}
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              window.open(
                `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Earn money with CashPe! Use code ${referralCode}`)}`,
                "_blank",
              )
            }
            data-ocid="referral.twitter_button"
          >
            Share on Twitter
          </Button>
        </div>

        {/* Level rewards */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Referral Rewards</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
              <div className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center text-white font-bold text-sm">
                L1
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">Direct Referral</p>
                <p className="text-xs text-gray-500">
                  When your friend signs up
                </p>
              </div>
              <span className="font-bold text-brand-purple">₹5</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                L2
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">Indirect Referral</p>
                <p className="text-xs text-gray-500">
                  When your friend refers someone
                </p>
              </div>
              <span className="font-bold text-blue-500">₹2</span>
            </div>
          </div>
        </div>

        {/* Referred users */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Your Referrals</h3>
          <div className="space-y-2">
            {SAMPLE_REFS.map((ref, ri) => (
              <div
                key={ref.name}
                className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
                data-ocid={`referral.item.${ri + 1}`}
              >
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold">
                  {ref.name[0]}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{ref.name}</p>
                  <p className="text-xs text-gray-400">{ref.date}</p>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    ref.level === 1
                      ? "bg-purple-100 text-brand-purple"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  L{ref.level}: {ref.earned}
                </span>
              </div>
            ))}
          </div>

          {/* Demo button */}
          <Button
            variant="outline"
            className="w-full mt-3 text-xs"
            onClick={() => {
              addReferral(1);
              toast.success("New referral added! ₹5 earned!");
            }}
            data-ocid="referral.simulate_button"
          >
            + Simulate Referral (Demo)
          </Button>
        </div>
      </div>
    </Layout>
  );
}

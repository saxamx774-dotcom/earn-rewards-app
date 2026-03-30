import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const HOW_IT_WORKS = [
  {
    icon: "🎉",
    step: "1",
    title: "Sign Up & Get ₹10 Welcome Bonus",
    desc: "Create your account and receive instant welcome bonus",
  },
  {
    icon: "✅",
    step: "2",
    title: "Complete Daily Tasks & Earn",
    desc: "Surveys, app installs, quizzes and more",
  },
  {
    icon: "🎰",
    step: "3",
    title: "Spin Wheel & Scratch Cards Daily",
    desc: "Daily free spins and scratch cards with prizes",
  },
  {
    icon: "👥",
    step: "4",
    title: "Refer Friends & Earn ₹5 per Referral",
    desc: "Earn for every friend who joins using your link",
  },
  {
    icon: "💰",
    step: "5",
    title: "Reach ₹100 & Withdraw via UPI/Paytm",
    desc: "Transfer your earnings instantly",
  },
  {
    icon: "🔒",
    step: "6",
    title: "Complete KYC to Unlock Higher Limits",
    desc: "Verify identity for unlimited withdrawals",
  },
];

const FAQS = [
  {
    q: "How do I earn money on CashPe?",
    a: "You can earn through daily rewards, spin wheel, scratch cards, tasks, referrals, watching ads, affiliate shopping, and quizzes.",
  },
  {
    q: "What is the minimum withdrawal amount?",
    a: "The minimum withdrawal amount is ₹100. You need to complete KYC before withdrawing.",
  },
  {
    q: "How long do withdrawals take?",
    a: "Withdrawals are processed within 24-48 hours to your UPI or Paytm account.",
  },
  {
    q: "What is the daily earning limit?",
    a: "The daily earning cap is ₹50. This resets every day at midnight.",
  },
  {
    q: "How does the referral program work?",
    a: "Share your referral link. Earn ₹5 for Level 1 (direct) referrals and ₹2 for Level 2 (indirect) referrals.",
  },
  {
    q: "What KYC documents are needed?",
    a: "Mini KYC requires phone and basic info. Full KYC requires Aadhaar number, PAN card, and a selfie.",
  },
  {
    q: "Can I use CashPe on multiple devices?",
    a: "Yes, your account syncs across devices. However, earnings are limited per account to prevent abuse.",
  },
  {
    q: "How do streak bonuses work?",
    a: "Login and claim your daily reward consecutively. 3-day streak earns ₹1 bonus, 7-day streak earns ₹3 bonus.",
  },
];

export function HelpPage() {
  const { navigate } = useApp();
  const t = useT();

  return (
    <Layout title={t("help")} showBack>
      <div className="p-4 space-y-5">
        {/* How it works */}
        <div>
          <h2 className="font-bold text-gray-800 text-lg mb-3">
            {t("howItWorks")}
          </h2>
          <div className="space-y-3">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">
                    {step.icon} {step.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-bold text-gray-800 text-lg mb-3">{t("faq")}</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4">
            <Accordion type="single" collapsible>
              {FAQS.map((faq, fi) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${fi}`}
                  data-ocid={`help.faq.item.${fi + 1}`}
                >
                  <AccordionTrigger className="text-sm font-medium text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-gray-600">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-2">Contact Support</h3>
          <a
            href="mailto:support@cashpe.app"
            className="text-brand-purple underline text-sm"
          >
            support@cashpe.app
          </a>
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => navigate("/privacy")}
            className="flex-1 bg-white border border-gray-100 rounded-xl p-3 text-sm font-medium text-center text-gray-700"
          >
            {t("privacy")}
          </button>
          <button
            type="button"
            onClick={() => navigate("/terms")}
            className="flex-1 bg-white border border-gray-100 rounded-xl p-3 text-sm font-medium text-center text-gray-700"
          >
            {t("terms")}
          </button>
        </div>
      </div>
    </Layout>
  );
}

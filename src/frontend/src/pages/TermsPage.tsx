import { ArrowLeft } from "lucide-react";
import { useApp } from "../contexts/AppContext";

export function TermsPage() {
  const { navigate } = useApp();
  return (
    <div className="min-h-screen bg-brand-lavender">
      <div className="max-w-[430px] mx-auto">
        <header className="bg-white shadow-sm px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
          <button
            type="button"
            onClick={() => navigate("/help")}
            data-ocid="terms.back_button"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-bold text-lg">Terms & Conditions</h1>
        </header>
        <div className="p-4 space-y-5">
          {[
            {
              title: "Eligibility",
              content:
                "CashPe is available to users aged 18 and above in India. You must provide accurate information and complete KYC for withdrawals.",
            },
            {
              title: "Earning Rules",
              content:
                "Daily earning cap is ₹50. Rewards are earned through legitimate app usage only. Automated bots or scripts are strictly prohibited.",
            },
            {
              title: "Prohibited Activities",
              content:
                "Creating multiple accounts, using VPNs to manipulate rewards, fake referrals, ad fraud, and any form of cheating will result in permanent ban and forfeiture of earnings.",
            },
            {
              title: "Withdrawals",
              content:
                "Minimum withdrawal is ₹100. We reserve the right to delay or cancel withdrawals for fraud investigation. KYC completion is mandatory.",
            },
            {
              title: "Account Termination",
              content:
                "We may terminate accounts that violate these terms. Earnings in banned accounts are forfeited. Appeals may be submitted to support@cashpe.app.",
            },
            {
              title: "Dispute Resolution",
              content:
                "Disputes are governed by Indian law. For disputes, contact support first. Unresolved disputes shall be settled by arbitration in Mumbai jurisdiction.",
            },
            {
              title: "Changes to Terms",
              content:
                "We reserve the right to modify these terms. Users will be notified of significant changes. Continued use constitutes acceptance.",
            },
          ].map((section) => (
            <div
              key={section.title}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
            >
              <h3 className="font-bold text-gray-800 mb-2">{section.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

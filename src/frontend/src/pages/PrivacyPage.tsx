import { ArrowLeft } from "lucide-react";
import { useApp } from "../contexts/AppContext";

export function PrivacyPage() {
  const { navigate } = useApp();
  return (
    <div className="min-h-screen bg-brand-lavender">
      <div className="max-w-[430px] mx-auto">
        <header className="bg-white shadow-sm px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
          <button
            type="button"
            onClick={() => navigate("/help")}
            data-ocid="privacy.back_button"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-bold text-lg">Privacy Policy</h1>
        </header>
        <div className="p-4 space-y-5">
          {[
            {
              title: "Data Collection",
              content:
                "We collect information you provide when creating an account, including name, phone number, and government ID for KYC. We also collect device information and usage data to improve our services and prevent fraud.",
            },
            {
              title: "How We Use Your Data",
              content:
                "Your data is used to process rewards, verify withdrawals, prevent fraud, and improve app experience. We never sell your personal data to third parties.",
            },
            {
              title: "Data Storage",
              content:
                "Your data is stored on the Internet Computer blockchain, providing decentralized, secure storage. Financial records are retained for 7 years as required by law.",
            },
            {
              title: "Cookies",
              content:
                "We use local storage to maintain your session and preferences. No third-party tracking cookies are used.",
            },
            {
              title: "Your Rights",
              content:
                "You may request data deletion by contacting support. KYC records may be retained as required by law.",
            },
            {
              title: "Contact Us",
              content:
                "For privacy concerns, email privacy@cashpe.app or visit our help center.",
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

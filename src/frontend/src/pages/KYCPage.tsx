import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Circle, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

export function KYCPage() {
  const { kycLevel, setKycLevel } = useApp();
  const t = useT();
  const [miniForm, setMiniForm] = useState({ phone: "", name: "", dob: "" });
  const [fullForm, setFullForm] = useState({
    aadhaar: "",
    pan: "",
    selfie: "",
  });

  const submitMini = () => {
    if (!miniForm.phone || !miniForm.name || !miniForm.dob) {
      toast.error("Please fill all fields");
      return;
    }
    if (miniForm.phone.length < 10) {
      toast.error("Invalid phone number");
      return;
    }
    setKycLevel("mini");
    toast.success("Mini KYC completed! You can now withdraw up to ₹500.");
  };

  const submitFull = () => {
    if (!fullForm.aadhaar || !fullForm.pan) {
      toast.error("Please fill all fields");
      return;
    }
    if (fullForm.aadhaar.length !== 12) {
      toast.error("Aadhaar must be 12 digits");
      return;
    }
    if (fullForm.pan.length !== 10) {
      toast.error("PAN must be 10 characters");
      return;
    }
    setKycLevel("full");
    toast.success("🎉 Full KYC completed! Unlimited withdrawals unlocked.");
  };

  const steps = [
    { key: "none", label: "Not Verified", icon: Circle, done: true },
    {
      key: "mini",
      label: t("miniKYC"),
      icon: kycLevel !== "none" ? CheckCircle : Circle,
      done: kycLevel !== "none",
    },
    {
      key: "full",
      label: t("fullKYC"),
      icon: kycLevel === "full" ? CheckCircle : Circle,
      done: kycLevel === "full",
    },
  ];

  return (
    <Layout title={t("kyc")} showBack>
      <div className="p-4 space-y-4">
        {/* Progress steps */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            {steps.map((step, i) => (
              <div key={step.key} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.done ? "bg-brand-purple" : "bg-gray-200"
                    }`}
                  >
                    <step.icon
                      className={`w-4 h-4 ${step.done ? "text-white" : "text-gray-400"}`}
                    />
                  </div>
                  <span className="text-xs text-gray-500 text-center max-w-[60px]">
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 w-12 mx-1 mb-4 ${steps[i + 1].done ? "bg-brand-purple" : "bg-gray-200"}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Current status badge */}
        <div className="flex items-center gap-2">
          <Badge
            className={`${
              kycLevel === "full"
                ? "bg-green-100 text-brand-green"
                : kycLevel === "mini"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-gray-100 text-gray-600"
            } border-none px-3 py-1`}
          >
            {kycLevel === "full"
              ? `✅ ${t("fullKYC")} ${t("verified")}`
              : kycLevel === "mini"
                ? `ℹ️ ${t("miniKYC")} ${t("verified")}`
                : `❌ ${t("notVerified")}`}
          </Badge>
        </div>

        {/* Mini KYC */}
        {kycLevel === "none" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-bold text-gray-800 mb-1">{t("miniKYC")}</h3>
            <p className="text-xs text-gray-500 mb-4">
              Unlock withdrawals up to ₹500
            </p>
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="kyc-phone"
                  className="text-sm font-medium text-gray-700"
                >
                  {t("phone")}
                </label>
                <Input
                  id="kyc-phone"
                  placeholder="+91 XXXXXXXXXX"
                  value={miniForm.phone}
                  onChange={(e) =>
                    setMiniForm({ ...miniForm, phone: e.target.value })
                  }
                  className="mt-1"
                  data-ocid="kyc.phone_input"
                />
              </div>
              <div>
                <label
                  htmlFor="kyc-name"
                  className="text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <Input
                  id="kyc-name"
                  placeholder="Your full name"
                  value={miniForm.name}
                  onChange={(e) =>
                    setMiniForm({ ...miniForm, name: e.target.value })
                  }
                  className="mt-1"
                  data-ocid="kyc.name_input"
                />
              </div>
              <div>
                <label
                  htmlFor="kyc-dob"
                  className="text-sm font-medium text-gray-700"
                >
                  {t("dob")}
                </label>
                <Input
                  id="kyc-dob"
                  type="date"
                  value={miniForm.dob}
                  onChange={(e) =>
                    setMiniForm({ ...miniForm, dob: e.target.value })
                  }
                  className="mt-1"
                  data-ocid="kyc.dob_input"
                />
              </div>
              <Button
                onClick={submitMini}
                className="w-full bg-brand-purple text-white"
                data-ocid="kyc.mini_submit_button"
              >
                Submit Mini KYC
              </Button>
            </div>
          </div>
        )}

        {/* Full KYC */}
        {kycLevel !== "full" && (
          <div
            className={`bg-white rounded-2xl shadow-sm border p-5 ${
              kycLevel === "none"
                ? "border-gray-100 opacity-50 pointer-events-none"
                : "border-gray-100"
            }`}
          >
            <h3 className="font-bold text-gray-800 mb-1">{t("fullKYC")}</h3>
            <p className="text-xs text-gray-500 mb-4">
              Unlock unlimited withdrawals
            </p>
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="kyc-aadhaar"
                  className="text-sm font-medium text-gray-700"
                >
                  {t("aadhaar")}
                </label>
                <Input
                  id="kyc-aadhaar"
                  placeholder="XXXX XXXX XXXX"
                  maxLength={12}
                  value={fullForm.aadhaar}
                  onChange={(e) =>
                    setFullForm({
                      ...fullForm,
                      aadhaar: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  className="mt-1"
                  data-ocid="kyc.aadhaar_input"
                />
              </div>
              <div>
                <label
                  htmlFor="kyc-pan"
                  className="text-sm font-medium text-gray-700"
                >
                  {t("pan")}
                </label>
                <Input
                  id="kyc-pan"
                  placeholder="ABCDE1234F"
                  maxLength={10}
                  value={fullForm.pan}
                  onChange={(e) =>
                    setFullForm({
                      ...fullForm,
                      pan: e.target.value.toUpperCase(),
                    })
                  }
                  className="mt-1"
                  data-ocid="kyc.pan_input"
                />
              </div>
              <div>
                <label
                  htmlFor="kyc-selfie-btn"
                  className="text-sm font-medium text-gray-700"
                >
                  {t("selfie")}
                </label>
                <button
                  type="button"
                  className="mt-1 w-full border-2 border-dashed border-gray-300 rounded-xl py-4 flex flex-col items-center gap-2 text-gray-400 hover:border-brand-purple transition-colors"
                  onClick={() =>
                    setFullForm({ ...fullForm, selfie: "uploaded" })
                  }
                  data-ocid="kyc.selfie_upload_button"
                >
                  <Upload className="w-6 h-6" />
                  <span className="text-sm">
                    {fullForm.selfie
                      ? "✅ Selfie uploaded"
                      : "Click to upload selfie"}
                  </span>
                </button>
              </div>
              <Button
                onClick={submitFull}
                className="w-full bg-brand-green text-white"
                data-ocid="kyc.full_submit_button"
              >
                Submit Full KYC
              </Button>
            </div>
          </div>
        )}

        {kycLevel === "full" && (
          <div
            className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center"
            data-ocid="kyc.success_state"
          >
            <p className="text-4xl mb-2">✅</p>
            <p className="font-bold text-brand-green text-lg">
              Full KYC Verified!
            </p>
            <p className="text-sm text-gray-600 mt-1">
              You have unlimited withdrawal access
            </p>
          </div>
        )}

        {/* Benefits */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">KYC Benefits</h3>
          {[
            { level: "Mini KYC", benefit: "Withdraw up to ₹500/day" },
            { level: "Full KYC", benefit: "Unlimited withdrawals" },
          ].map((b) => (
            <div
              key={b.level}
              className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
            >
              <div className="w-2 h-2 rounded-full bg-brand-purple" />
              <div>
                <p className="text-sm font-medium">{b.level}</p>
                <p className="text-xs text-gray-500">{b.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

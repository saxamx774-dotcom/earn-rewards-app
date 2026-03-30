import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Camera, ChevronRight, LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useT } from "../hooks/useT";

export function ProfilePage() {
  const {
    userName,
    setUserName,
    userPhone,
    setUserPhone,
    language,
    setLanguage,
    kycLevel,
    referralCode,
    navigate,
  } = useApp();
  const { clear } = useInternetIdentity();
  const t = useT();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(userName);
  const [phoneInput, setPhoneInput] = useState(userPhone);

  const saveProfile = () => {
    setUserName(nameInput);
    setUserPhone(phoneInput);
    setEditing(false);
    toast.success("Profile updated!");
  };

  const handleLogout = () => {
    clear();
    navigate("/");
  };

  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Layout title={t("profile")}>
      <div className="p-4 space-y-4">
        {/* Avatar */}
        <div className="flex flex-col items-center py-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-purple to-purple-400 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {initials}
            </div>
            <button
              type="button"
              className="absolute -bottom-1 -right-1 w-7 h-7 bg-brand-orange rounded-full flex items-center justify-center shadow"
              data-ocid="profile.avatar_upload_button"
            >
              <Camera className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <h2 className="font-bold text-xl mt-3 text-gray-800">{userName}</h2>
          <p className="text-gray-500 text-sm">{userPhone}</p>
        </div>

        {/* Edit form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-800">{t("editProfile")}</h3>
            {!editing && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditing(true)}
                className="text-brand-purple"
                data-ocid="profile.edit_button"
              >
                Edit
              </Button>
            )}
          </div>
          {editing ? (
            <div className="space-y-3">
              <Input
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t("name")}
                data-ocid="profile.name_input"
              />
              <Input
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder={t("phone")}
                data-ocid="profile.phone_input"
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setEditing(false)}
                  className="flex-1"
                  data-ocid="profile.cancel_button"
                >
                  {t("cancel")}
                </Button>
                <Button
                  onClick={saveProfile}
                  className="flex-1 bg-brand-purple text-white"
                  data-ocid="profile.save_button"
                >
                  {t("save")}
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-between py-1.5 border-b border-gray-50">
                <span className="text-sm text-gray-500">{t("name")}</span>
                <span className="font-medium text-sm">{userName}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-sm text-gray-500">{t("phone")}</span>
                <span className="font-medium text-sm">{userPhone}</span>
              </div>
            </div>
          )}
        </div>

        {/* Language toggle */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">{t("language")}</h3>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`flex-1 py-2 rounded-xl font-semibold text-sm ${
                language === "en"
                  ? "bg-brand-purple text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
              data-ocid="profile.english_toggle"
            >
              {t("english")}
            </button>
            <button
              type="button"
              onClick={() => setLanguage("hi")}
              className={`flex-1 py-2 rounded-xl font-semibold text-sm ${
                language === "hi"
                  ? "bg-brand-purple text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
              data-ocid="profile.hindi_toggle"
            >
              {t("hindi")}
            </button>
          </div>
        </div>

        {/* KYC status */}
        <button
          type="button"
          onClick={() => navigate("/kyc")}
          className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-3"
          data-ocid="profile.kyc_link"
        >
          <span className="text-2xl">🔒</span>
          <div className="flex-1 text-left">
            <p className="font-semibold text-sm">{t("kyc")}</p>
            <p className="text-xs text-gray-500">
              {kycLevel === "full"
                ? t("verified")
                : kycLevel === "mini"
                  ? "Mini KYC done"
                  : t("notVerified")}
            </p>
          </div>
          <Badge
            className={`${
              kycLevel === "full"
                ? "bg-green-100 text-brand-green"
                : kycLevel === "mini"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-red-100 text-red-600"
            } border-none text-xs`}
          >
            {kycLevel === "full"
              ? t("verified")
              : kycLevel === "mini"
                ? "Mini"
                : t("notVerified")}
          </Badge>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>

        {/* Referral code */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <p className="text-sm text-gray-500">{t("referralLink")}</p>
          <p className="font-mono font-bold text-brand-purple text-xl tracking-widest mt-1">
            {referralCode}
          </p>
        </div>

        {/* Links */}
        {[
          { label: t("help"), path: "/help" },
          { label: t("privacy"), path: "/privacy" },
          { label: t("terms"), path: "/terms" },
        ].map((link) => (
          <button
            type="button"
            key={link.path}
            onClick={() => navigate(link.path)}
            className="w-full bg-white rounded-xl border border-gray-100 p-4 flex items-center justify-between"
            data-ocid={`profile.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
          >
            <span className="text-sm font-medium text-gray-700">
              {link.label}
            </span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        ))}

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full border-red-200 text-red-500 hover:bg-red-50 font-semibold"
          data-ocid="profile.logout_button"
        >
          <LogOut className="w-4 h-4 mr-2" />
          {t("logout")}
        </Button>
      </div>
    </Layout>
  );
}

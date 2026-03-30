import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { toast } from "sonner";
import { useApp } from "../contexts/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useT } from "../hooks/useT";

export function LoginPage() {
  const { login, identity, isLoggingIn } = useInternetIdentity();
  const { navigate } = useApp();
  const t = useT();

  useEffect(() => {
    if (identity && !identity.getPrincipal().isAnonymous()) {
      navigate("/home");
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-brand-lavender flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🪙</div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-purple to-purple-400 bg-clip-text text-transparent">
            CashPe
          </h1>
          <p className="text-gray-500 mt-2 text-sm">Earn rewards every day</p>
        </div>

        {/* Welcome bonus banner */}
        <div className="bg-gradient-to-r from-brand-orange to-yellow-400 rounded-2xl p-4 mb-6 text-white text-center shadow-lg">
          <p className="font-bold text-lg">🎉 Welcome Bonus</p>
          <p className="text-sm opacity-90">Get ₹10 free on signup!</p>
        </div>

        {/* Login card */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-3">
          <Button
            onClick={login}
            disabled={isLoggingIn}
            className="w-full bg-brand-purple hover:bg-purple-700 text-white font-semibold py-3 rounded-xl"
            data-ocid="login.primary_button"
          >
            {isLoggingIn ? "Connecting..." : `🔐 ${t("login")}`}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs text-gray-400">
              <span className="bg-white px-2">or continue with</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => toast.info("Coming Soon!")}
            data-ocid="login.google_button"
          >
            <span className="mr-2">🔵</span> Continue with Google
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => toast.info("Coming Soon!")}
            data-ocid="login.phone_button"
          >
            <span className="mr-2">📱</span> Phone OTP
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => toast.info("Coming Soon!")}
            data-ocid="login.biometric_button"
          >
            <span className="mr-2">🫆</span> Biometric Login
          </Button>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          By continuing, you agree to our{" "}
          <button
            type="button"
            onClick={() => navigate("/terms")}
            className="underline text-brand-purple"
          >
            Terms
          </button>
          {" & "}
          <button
            type="button"
            onClick={() => navigate("/privacy")}
            className="underline text-brand-purple"
          >
            Privacy Policy
          </button>
        </p>
      </div>
    </div>
  );
}

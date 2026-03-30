import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const HISTORY = [
  { id: 1, method: "UPI", amount: "₹150", status: "approved", date: "Dec 15" },
  {
    id: 2,
    method: "Paytm",
    amount: "₹200",
    status: "approved",
    date: "Nov 30",
  },
  { id: 3, method: "UPI", amount: "₹100", status: "pending", date: "Jan 2" },
];

function WithdrawForm({ method }: { method: "UPI" | "Paytm" }) {
  const { balance, kycLevel, navigate } = useApp();
  const t = useT();
  const [amount, setAmount] = useState("");
  const [account, setAccount] = useState("");

  const handleSubmit = () => {
    const amt = Number(amount);
    if (amt < 100) {
      toast.error(t("minWithdraw"));
      return;
    }
    if (amt > balance) {
      toast.error("Insufficient balance");
      return;
    }
    if (kycLevel === "none") {
      toast.error(t("kycRequired"));
      navigate("/kyc");
      return;
    }
    if (!account) {
      toast.error("Please enter account details");
      return;
    }
    toast.success(
      `Withdrawal of ₹${amount} via ${method} submitted! Processing in 24-48 hours.`,
    );
    setAmount("");
    setAccount("");
  };

  return (
    <div className="space-y-4">
      {kycLevel === "none" && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-brand-orange mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-brand-orange">
              {t("kycRequired")}
            </p>
            <p className="text-xs text-gray-600 mt-0.5">
              Complete KYC to withdraw funds
            </p>
            <button
              type="button"
              onClick={() => navigate("/kyc")}
              className="text-xs text-brand-purple underline mt-1"
            >
              Complete KYC Now →
            </button>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="amount" className="text-sm font-medium text-gray-700">
          Amount (₹)
        </label>
        <Input
          type="number"
          placeholder="Min ₹100"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="mt-1"
          id="amount"
          data-ocid="withdraw.amount_input"
        />
      </div>

      <div>
        <label htmlFor="account" className="text-sm font-medium text-gray-700">
          {method === "UPI" ? t("upi") : t("paytm")}
        </label>
        <Input
          placeholder={method === "UPI" ? "yourname@upi" : "+91 XXXXXXXXXX"}
          value={account}
          onChange={(e) => setAccount(e.target.value)}
          className="mt-1"
          id="account"
          data-ocid="withdraw.account_input"
        />
      </div>

      <div className="bg-purple-50 rounded-xl p-3">
        <p className="text-sm text-gray-700">
          Available:{" "}
          <span className="font-bold text-brand-purple">
            ₹{balance.toFixed(2)}
          </span>
        </p>
        <p className="text-xs text-gray-500 mt-1">Processing: 24-48 hours</p>
      </div>

      <Button
        onClick={handleSubmit}
        className="w-full bg-brand-purple text-white font-bold"
        data-ocid="withdraw.submit_button"
      >
        {t("submit")} Withdrawal
      </Button>
    </div>
  );
}

export function WithdrawPage() {
  const t = useT();

  return (
    <Layout title={t("withdraw")} showBack>
      <div className="p-4 space-y-4">
        <Tabs defaultValue="upi">
          <TabsList className="w-full">
            <TabsTrigger
              value="upi"
              className="flex-1"
              data-ocid="withdraw.upi_tab"
            >
              UPI
            </TabsTrigger>
            <TabsTrigger
              value="paytm"
              className="flex-1"
              data-ocid="withdraw.paytm_tab"
            >
              Paytm
            </TabsTrigger>
          </TabsList>
          <TabsContent value="upi" className="mt-4">
            <WithdrawForm method="UPI" />
          </TabsContent>
          <TabsContent value="paytm" className="mt-4">
            <WithdrawForm method="Paytm" />
          </TabsContent>
        </Tabs>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            Withdrawal History
          </h3>
          <div className="space-y-2">
            {HISTORY.map((h, i) => (
              <div
                key={h.id}
                className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0"
                data-ocid={`withdraw.item.${i + 1}`}
              >
                <div className="text-2xl">
                  {h.method === "UPI" ? "💳" : "📱"}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{h.method} Withdrawal</p>
                  <p className="text-xs text-gray-400">{h.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">{h.amount}</p>
                  <Badge
                    className={`text-xs ${
                      h.status === "approved"
                        ? "bg-green-100 text-brand-green"
                        : h.status === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                    } border-none`}
                  >
                    {h.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

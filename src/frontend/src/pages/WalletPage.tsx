import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

export function WalletPage() {
  const { balance, earningHistory, navigate } = useApp();
  const t = useT();

  const withdrawThreshold = 100;
  const progress = Math.min((balance / withdrawThreshold) * 100, 100);

  // Aggregate by source
  const bySource: Record<string, number> = {};
  for (const e of earningHistory) {
    bySource[e.source] = (bySource[e.source] || 0) + e.amount;
  }

  return (
    <Layout title={t("wallet")}>
      <div className="p-4 space-y-4">
        {/* Balance card */}
        <div className="bg-gradient-to-br from-brand-purple to-purple-400 rounded-2xl p-6 text-white text-center">
          <p className="text-purple-200 text-sm">{t("balance")}</p>
          <p className="text-5xl font-bold mt-1">₹{balance.toFixed(2)}</p>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-purple-200 mb-1">
              <span>₹{balance.toFixed(2)}</span>
              <span>Goal: ₹{withdrawThreshold}</span>
            </div>
            <div className="bg-white/20 rounded-full h-2">
              <div
                className="bg-white rounded-full h-2 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-purple-200 mt-1">
              {progress.toFixed(0)}% toward withdrawal
            </p>
          </div>
          <Button
            onClick={() => navigate("/withdraw")}
            className="mt-4 bg-white text-brand-purple font-bold hover:bg-gray-100"
            data-ocid="wallet.withdraw_button"
          >
            {t("withdraw")}
          </Button>
        </div>

        {/* Pending earnings */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-800">
                {t("pendingEarnings")}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                From surveys & affiliate
              </p>
            </div>
            <span className="font-bold text-brand-orange text-lg">₹2.50</span>
          </div>
          <Progress value={60} className="mt-3 h-2" />
          <p className="text-xs text-gray-400 mt-1">
            Estimated 2-3 days to clear
          </p>
        </div>

        {/* Earnings breakdown */}
        {Object.keys(bySource).length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <h3 className="font-semibold text-gray-800 mb-3">
              {t("earningsBreakdown")}
            </h3>
            <div className="space-y-2">
              {Object.entries(bySource).map(([source, amount]) => (
                <div
                  key={source}
                  className="flex justify-between items-center py-1 border-b border-gray-50 last:border-0"
                >
                  <span className="text-sm text-gray-600">{source}</span>
                  <span className="font-bold text-brand-purple">
                    ₹{amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent transactions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            {t("recentTransactions")}
          </h3>
          {earningHistory.length === 0 ? (
            <div className="text-center py-6" data-ocid="wallet.empty_state">
              <p className="text-4xl mb-2">💰</p>
              <p className="text-gray-500 text-sm">
                No transactions yet. Start earning!
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {earningHistory.slice(0, 10).map((entry, i) => (
                <div
                  key={entry.id}
                  className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
                  data-ocid={`wallet.item.${i + 1}`}
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {entry.source}
                    </p>
                    <p className="text-xs text-gray-400">{entry.date}</p>
                  </div>
                  <span className="font-bold text-brand-green">
                    +₹{entry.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

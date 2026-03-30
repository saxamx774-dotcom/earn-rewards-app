import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy } from "lucide-react";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const TOP_EARNERS = [
  { name: "Priya S", amount: "₹2,450", badge: "🥇" },
  { name: "Rahul M", amount: "₹2,100", badge: "🥈" },
  { name: "Anjali K", amount: "₹1,890", badge: "🥉" },
  { name: "Vikram P", amount: "₹1,650", badge: "4" },
  { name: "Sunita R", amount: "₹1,420", badge: "5" },
  { name: "Amit B", amount: "₹1,200", badge: "6" },
  { name: "Deepa N", amount: "₹1,050", badge: "7" },
  { name: "Kiran J", amount: "₹980", badge: "8" },
  { name: "Meera S", amount: "₹870", badge: "9" },
  { name: "Arjun T", amount: "₹760", badge: "10" },
];

const TOP_REFERRERS = [
  { name: "Vikram P", amount: "45 refs", badge: "🥇" },
  { name: "Sunita R", amount: "38 refs", badge: "🥈" },
  { name: "Rahul M", amount: "31 refs", badge: "🥉" },
  { name: "Priya S", amount: "28 refs", badge: "4" },
  { name: "Amit B", amount: "22 refs", badge: "5" },
  { name: "Deepa N", amount: "18 refs", badge: "6" },
  { name: "Anjali K", amount: "15 refs", badge: "7" },
  { name: "Kiran J", amount: "12 refs", badge: "8" },
  { name: "Meera S", amount: "9 refs", badge: "9" },
  { name: "Arjun T", amount: "7 refs", badge: "10" },
];

function LeaderboardList({
  data,
  highlightName,
}: { data: typeof TOP_EARNERS; highlightName: string }) {
  return (
    <div className="space-y-2 p-4">
      {data.map((user, li) => {
        const isMe = user.name === highlightName;
        return (
          <div
            key={user.name}
            className={`flex items-center gap-3 p-3 rounded-xl ${
              isMe
                ? "bg-purple-50 border-2 border-brand-purple"
                : "bg-white border border-gray-100"
            }`}
            data-ocid={`leaderboard.item.${li + 1}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                li === 0
                  ? "bg-yellow-100 text-yellow-600"
                  : li === 1
                    ? "bg-gray-100 text-gray-600"
                    : li === 2
                      ? "bg-orange-100 text-orange-600"
                      : "bg-gray-50 text-gray-500"
              }`}
            >
              {user.badge}
            </div>
            <div className="flex-1">
              <p
                className={`font-semibold text-sm ${isMe ? "text-brand-purple" : "text-gray-800"}`}
              >
                {user.name} {isMe && "(You)"}
              </p>
            </div>
            <span className="font-bold text-sm text-brand-orange">
              {user.amount}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function LeaderboardPage() {
  const t = useT();
  const { userName } = useApp();

  return (
    <Layout title={t("leaderboard")}>
      <Tabs defaultValue="earners" className="w-full">
        <div className="px-4 pt-4">
          <div className="bg-gradient-to-r from-yellow-400 to-brand-orange rounded-2xl p-4 text-white text-center mb-4">
            <Trophy className="w-8 h-8 mx-auto mb-1" />
            <p className="font-bold text-lg">Weekly Contest</p>
            <p className="text-white/80 text-sm">
              Top earners win bonus rewards!
            </p>
            <p className="font-bold mt-1">🎁 Prize Pool: ₹500</p>
          </div>
          <TabsList className="w-full">
            <TabsTrigger
              value="earners"
              className="flex-1"
              data-ocid="leaderboard.earners.tab"
            >
              {t("topEarners")}
            </TabsTrigger>
            <TabsTrigger
              value="referrers"
              className="flex-1"
              data-ocid="leaderboard.referrers.tab"
            >
              {t("topReferrers")}
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="earners">
          <LeaderboardList data={TOP_EARNERS} highlightName={userName} />
        </TabsContent>
        <TabsContent value="referrers">
          <LeaderboardList data={TOP_REFERRERS} highlightName={userName} />
        </TabsContent>
      </Tabs>
    </Layout>
  );
}

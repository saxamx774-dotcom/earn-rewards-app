import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const TYPE_ICONS: Record<string, string> = {
  reward: "💰",
  referral: "👥",
  withdrawal: "💸",
  contest: "🏆",
  info: "ℹ️",
};

export function NotificationsPage() {
  const { notifications, markAllRead, unreadCount } = useApp();
  const t = useT();

  const requestPush = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then((p) => {
        if (p === "granted") toast.success("Push notifications enabled!");
        else toast.error("Permission denied");
      });
    } else {
      toast.info("Push notifications not supported in this browser");
    }
  };

  return (
    <Layout title={t("notifications")} showBack>
      <div className="p-4 space-y-3">
        {/* Push prompt */}
        <div className="bg-gradient-to-r from-brand-purple to-purple-400 rounded-2xl p-4 text-white flex items-center gap-3">
          <span className="text-3xl">🔔</span>
          <div className="flex-1">
            <p className="font-semibold text-sm">{t("pushNotification")}</p>
            <p className="text-purple-200 text-xs mt-0.5">
              Get notified about rewards
            </p>
          </div>
          <Button
            size="sm"
            onClick={requestPush}
            className="bg-white text-brand-purple font-semibold flex-shrink-0"
            data-ocid="notifications.push_button"
          >
            Enable
          </Button>
        </div>

        {/* Mark all read */}
        {unreadCount > 0 && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-500">{unreadCount} unread</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllRead}
              className="text-brand-purple"
              data-ocid="notifications.mark_all_read_button"
            >
              {t("markAllRead")}
            </Button>
          </div>
        )}

        {/* Notification list */}
        {notifications.length === 0 ? (
          <div
            className="text-center py-16"
            data-ocid="notifications.empty_state"
          >
            <p className="text-5xl mb-3">🔔</p>
            <p className="font-semibold text-gray-700">
              {t("noNotifications")}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Complete tasks to see rewards here
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map((n, i) => (
              <div
                key={n.id}
                className={`bg-white rounded-xl p-4 flex gap-3 border-l-4 shadow-sm ${
                  !n.read
                    ? "border-l-brand-purple"
                    : "border-l-transparent border border-gray-100"
                }`}
                data-ocid={`notifications.item.${i + 1}`}
              >
                <span className="text-2xl flex-shrink-0">
                  {TYPE_ICONS[n.type] || "ℹ️"}
                </span>
                <div className="flex-1">
                  <p
                    className={`text-sm ${!n.read ? "font-semibold text-gray-800" : "text-gray-600"}`}
                  >
                    {n.message}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(n.timestamp).toLocaleString()}
                  </p>
                </div>
                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-brand-purple mt-1 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const TASKS = [
  {
    id: "survey1",
    icon: "📝",
    title: "Complete Survey",
    desc: "Share your opinion on products",
    reward: 5,
  },
  {
    id: "appinstall",
    icon: "📲",
    title: "Install App",
    desc: "Download & open a partner app",
    reward: 3,
  },
  {
    id: "readnews",
    icon: "📰",
    title: "Read News",
    desc: "Read 3 articles from partner",
    reward: 1,
  },
  {
    id: "quiz1",
    icon: "🧠",
    title: "Quiz Challenge",
    desc: "Answer 5 trivia questions",
    reward: 2,
  },
  {
    id: "tutorial",
    icon: "▶️",
    title: "Watch Tutorial",
    desc: "Watch a 2-minute tutorial video",
    reward: 1,
  },
  {
    id: "rateapp",
    icon: "⭐",
    title: "Rate Our App",
    desc: "Give us a 5-star review",
    reward: 2,
  },
  {
    id: "shareapp",
    icon: "📤",
    title: "Share CashPe",
    desc: "Share our app with friends",
    reward: 1,
  },
  {
    id: "survey2",
    icon: "📊",
    title: "Product Survey",
    desc: "Rate recent purchases",
    reward: 4,
  },
];

export function TasksPage() {
  const {
    completedTasks,
    addCompletedTask,
    addBalance,
    addNotification,
    dailyEarnings,
  } = useApp();
  const t = useT();
  const [confirmTask, setConfirmTask] = useState<(typeof TASKS)[0] | null>(
    null,
  );

  const handleComplete = (task: (typeof TASKS)[0]) => {
    if (completedTasks.includes(task.id)) return;
    setConfirmTask(task);
  };

  const doComplete = () => {
    if (!confirmTask) return;
    if (dailyEarnings >= 50) {
      toast.error(t("cap"));
      setConfirmTask(null);
      return;
    }
    addBalance(confirmTask.reward, `Task: ${confirmTask.title}`);
    addCompletedTask(confirmTask.id);
    addNotification(
      `Task completed: ${confirmTask.title}. ₹${confirmTask.reward} added!`,
      "reward",
    );
    toast.success(`✅ ₹${confirmTask.reward} added for completing task!`);
    setConfirmTask(null);
  };

  return (
    <Layout title={t("tasks")} showBack>
      <div className="p-4 space-y-3">
        <div className="bg-gradient-to-r from-brand-green to-teal-500 rounded-2xl p-4 text-white">
          <p className="font-bold">Complete tasks to earn rewards 💰</p>
          <p className="text-white/80 text-sm mt-1">
            {completedTasks.length}/{TASKS.length} tasks completed today
          </p>
        </div>

        {TASKS.map((task, i) => {
          const done = completedTasks.includes(task.id);
          return (
            <div
              key={task.id}
              className={`bg-white rounded-2xl shadow-sm border p-4 flex items-center gap-4 ${
                done ? "border-green-200 bg-green-50" : "border-gray-100"
              }`}
              data-ocid={`tasks.item.${i + 1}`}
            >
              <div className="text-3xl">{task.icon}</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">
                  {task.title}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{task.desc}</p>
                <Badge className="mt-1 bg-orange-100 text-brand-orange border-none text-xs">
                  ₹{task.reward}
                </Badge>
              </div>
              <Button
                size="sm"
                onClick={() => handleComplete(task)}
                disabled={done}
                className={
                  done
                    ? "bg-brand-green text-white"
                    : "bg-brand-purple text-white"
                }
                data-ocid={`tasks.complete_button.${i + 1}`}
              >
                {done ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {t("completed")}
                  </>
                ) : (
                  t("complete")
                )}
              </Button>
            </div>
          );
        })}
      </div>

      <Dialog open={!!confirmTask} onOpenChange={() => setConfirmTask(null)}>
        <DialogContent className="max-w-xs" data-ocid="tasks.dialog">
          <DialogHeader>
            <DialogTitle>Confirm Task</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 text-sm">{t("captchaConfirm")}</p>
          <p className="font-semibold">{confirmTask?.title}</p>
          <div className="bg-gray-100 rounded-xl p-3 text-center text-sm text-gray-500">
            ✓ I confirm I am human
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmTask(null)}
              data-ocid="tasks.cancel_button"
            >
              {t("cancel")}
            </Button>
            <Button
              onClick={doComplete}
              className="bg-brand-purple text-white"
              data-ocid="tasks.confirm_button"
            >
              {t("complete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}

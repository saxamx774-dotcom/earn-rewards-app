import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const SEGMENTS = [
  { label: "₹0", value: 0, color: "#EF4444" },
  { label: "₹0.5", value: 0.5, color: "#F97316" },
  { label: "₹1", value: 1, color: "#EAB308" },
  { label: "₹2", value: 2, color: "#22C55E" },
  { label: "₹5", value: 5, color: "#3B82F6" },
  { label: "₹10", value: 10, color: "#6D28D9" },
  { label: "₹1", value: 1, color: "#EC4899" },
  { label: "₹3", value: 3, color: "#14B8A6" },
];

const SEGMENT_ANGLE = 360 / SEGMENTS.length;

export function SpinWheelPage() {
  const { spinDone, setSpinDone, addBalance, addNotification, dailyEarnings } =
    useApp();
  const t = useT();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<(typeof SEGMENTS)[0] | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const totalRotation = useRef(0);

  const gradientStr = SEGMENTS.map((s, i) => {
    const start = i * SEGMENT_ANGLE;
    const end = (i + 1) * SEGMENT_ANGLE;
    return `${s.color} ${start}deg ${end}deg`;
  }).join(", ");

  const handleSpin = () => {
    if (spinDone || spinning) return;
    if (dailyEarnings >= 50) {
      toast.error(t("cap"));
      return;
    }

    const segIdx = Math.floor(Math.random() * SEGMENTS.length);
    const segCenter = segIdx * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
    // Pointer is at top (270deg offset) - spin so segment lands at top
    const extraSpins = 5 * 360;
    const targetAngle = extraSpins + ((360 - segCenter + 270) % 360);

    totalRotation.current += targetAngle;
    setRotation(totalRotation.current);
    setSpinning(true);

    setTimeout(() => {
      setSpinning(false);
      setResult(SEGMENTS[segIdx]);
      setShowDialog(true);
      if (SEGMENTS[segIdx].value > 0) {
        addBalance(SEGMENTS[segIdx].value, "Spin Wheel");
        addNotification(
          `Spin Wheel reward: ₹${SEGMENTS[segIdx].value} added!`,
          "reward",
        );
      }
      setSpinDone(true);
    }, 3200);
  };

  return (
    <Layout title={t("spinWheel")} showBack>
      <div className="p-4 flex flex-col items-center gap-6">
        {/* Wheel container */}
        <div className="relative flex flex-col items-center">
          {/* Pointer */}
          <div
            className="w-0 h-0 z-10 mb-[-10px]"
            style={{
              borderLeft: "12px solid transparent",
              borderRight: "12px solid transparent",
              borderTop: "24px solid #6D28D9",
            }}
          />

          {/* Wheel */}
          <div
            className="w-72 h-72 rounded-full border-4 border-white shadow-2xl relative overflow-hidden"
            style={{
              background: `conic-gradient(${gradientStr})`,
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? "transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
                : "none",
            }}
          >
            {/* Labels */}
            {SEGMENTS.map((s, si) => {
              const angle = si * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
              const rad = (angle - 90) * (Math.PI / 180);
              const x = 50 + 35 * Math.cos(rad);
              const y = 50 + 35 * Math.sin(rad);
              return (
                <div
                  key={s.color}
                  className="absolute font-bold text-white text-sm"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                    textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                  }}
                >
                  {s.label}
                </div>
              );
            })}

            {/* Center circle */}
            <div className="absolute inset-[35%] rounded-full bg-white shadow-inner flex items-center justify-center">
              <span className="text-xl">🎰</span>
            </div>
          </div>
        </div>

        {spinDone ? (
          <div className="bg-gray-100 rounded-2xl p-4 text-center w-full">
            <p className="text-gray-600 font-semibold">🕐 {t("spunToday")}</p>
          </div>
        ) : (
          <Button
            onClick={handleSpin}
            disabled={spinning}
            className="w-full max-w-xs bg-brand-purple hover:bg-purple-700 text-white font-bold py-4 rounded-2xl text-lg shadow-lg"
            data-ocid="spin_wheel.spin_button"
          >
            {spinning ? "Spinning..." : t("spin")}
          </Button>
        )}

        <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Prize Tiers</h3>
          <div className="grid grid-cols-4 gap-2">
            {SEGMENTS.filter(
              (s, i, arr) => arr.findIndex((x) => x.value === s.value) === i,
            ).map((s) => (
              <div key={s.color} className="text-center">
                <div
                  className="w-8 h-8 rounded-full mx-auto"
                  style={{ background: s.color }}
                />
                <p className="text-xs font-bold mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent
          className="max-w-xs mx-auto text-center"
          data-ocid="spin_wheel.result_dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {result?.value === 0
                ? "Better luck next time! 😅"
                : "🎉 You Won!"}
            </DialogTitle>
          </DialogHeader>
          {result && result.value > 0 ? (
            <div>
              <p className="text-5xl font-bold text-brand-purple my-4">
                ₹{result.value}
              </p>
              <p className="text-gray-600">Added to your wallet!</p>
            </div>
          ) : (
            <p className="text-gray-600 my-4">
              No reward this time. Try again tomorrow!
            </p>
          )}
          <Button
            onClick={() => setShowDialog(false)}
            className="w-full bg-brand-purple text-white"
            data-ocid="spin_wheel.close_button"
          >
            OK
          </Button>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}

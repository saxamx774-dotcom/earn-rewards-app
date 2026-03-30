import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const REWARDS = [1, 2, 5, 10];

export function ScratchCardPage() {
  const {
    scratchDone,
    setScratchDone,
    addBalance,
    addNotification,
    dailyEarnings,
  } = useApp();
  const t = useT();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reward] = useState(
    () => REWARDS[Math.floor(Math.random() * REWARDS.length)],
  );
  const [revealed, setRevealed] = useState(false);
  const [_scratching, setScratching] = useState(false);
  const isDrawing = useRef(false);
  const totalPixels = useRef(0);
  const _clearedPixels = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || scratchDone) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#9CA3AF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = "#6B7280";
    ctx.textAlign = "center";
    ctx.fillText("Scratch Here!", canvas.width / 2, canvas.height / 2 - 8);
    ctx.fillText("🎁", canvas.width / 2, canvas.height / 2 + 20);
    totalPixels.current = canvas.width * canvas.height;
  }, [scratchDone]);

  const getPos = (
    e: React.MouseEvent | React.TouchEvent,
    canvas: HTMLCanvasElement,
  ) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e, canvas);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    // Check percentage cleared
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) cleared++;
    }
    const pct = cleared / totalPixels.current;
    if (pct > 0.6 && !revealed) {
      revealCard();
    }
  };

  const revealCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setRevealed(true);
    if (dailyEarnings < 50) {
      addBalance(reward, "Scratch Card");
      addNotification(`Scratch Card reward: ₹${reward} added!`, "reward");
      toast.success(`🎉 You won ₹${reward}!`);
    } else {
      toast.error(t("cap"));
    }
    setScratchDone(true);
  };

  return (
    <Layout title={t("scratchCard")} showBack>
      <div className="p-4 flex flex-col items-center gap-6">
        {scratchDone && !revealed ? (
          <div className="bg-gray-100 rounded-2xl p-8 text-center w-full">
            <p className="text-4xl mb-3">🕐</p>
            <p className="text-gray-600 font-semibold">{t("scratchedToday")}</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 w-full flex flex-col items-center gap-4">
            <h2 className="font-bold text-gray-800 text-xl">
              Daily Scratch Card
            </h2>
            <div className="relative" style={{ width: 300, height: 180 }}>
              {/* Reward underneath */}
              <div
                className="absolute inset-0 rounded-xl flex flex-col items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #6D28D9, #F97316)",
                }}
              >
                <p className="text-white text-2xl font-bold">₹{reward}</p>
                <p className="text-white/80 text-sm">You Won!</p>
              </div>
              {/* Scratch overlay canvas */}
              {!revealed && (
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={180}
                  className="absolute inset-0 rounded-xl cursor-pointer touch-none select-none"
                  onMouseDown={() => {
                    isDrawing.current = true;
                    setScratching(true);
                  }}
                  onMouseUp={() => {
                    isDrawing.current = false;
                  }}
                  onMouseMove={scratch}
                  onTouchStart={() => {
                    isDrawing.current = true;
                  }}
                  onTouchEnd={() => {
                    isDrawing.current = false;
                  }}
                  onTouchMove={scratch}
                  data-ocid="scratch_card.canvas_target"
                />
              )}
            </div>
            {!revealed && (
              <p className="text-gray-400 text-sm">
                Scratch 60% to reveal your prize
              </p>
            )}
            {revealed && (
              <div className="text-center">
                <p className="text-2xl font-bold text-brand-purple">
                  🎉 You won ₹{reward}!
                </p>
                <p className="text-gray-500 text-sm">Added to your wallet</p>
              </div>
            )}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 w-full">
          <h3 className="font-semibold text-gray-800 mb-3">Prize Table</h3>
          <div className="grid grid-cols-4 gap-2 text-center">
            {REWARDS.map((r) => (
              <div key={r} className="bg-brand-lavender rounded-xl p-2">
                <p className="font-bold text-brand-purple">₹{r}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import { useT } from "../hooks/useT";

const QUESTIONS = [
  {
    q: "Capital of India?",
    opts: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    ans: 1,
  },
  { q: "1 + 1 = ?", opts: ["1", "2", "3", "4"], ans: 1 },
  {
    q: "Sun rises in which direction?",
    opts: ["West", "North", "East", "South"],
    ans: 2,
  },
  { q: "How many days in a week?", opts: ["5", "6", "7", "8"], ans: 2 },
  {
    q: "Which planet is closest to the Sun?",
    opts: ["Earth", "Venus", "Mercury", "Mars"],
    ans: 2,
  },
];

function QuizGame() {
  const {
    addBalance,
    addNotification,
    quizPlays,
    setQuizPlays,
    dailyEarnings,
  } = useApp();
  const t = useT();
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === QUESTIONS[current].ans;
    if (correct) {
      setScore((s) => s + 1);
      toast.success(t("correct"));
    } else {
      toast.error(t("wrong"));
    }
    setTimeout(() => {
      if (current + 1 >= QUESTIONS.length) {
        setDone(true);
        const earned = correct ? score + 1 : score;
        if (earned > 0 && dailyEarnings < 50) {
          addBalance(earned, "Quiz Game");
          addNotification(`Quiz completed! ₹${earned} earned!`, "reward");
        }
        setQuizPlays(quizPlays + 1);
      } else {
        setCurrent((c) => c + 1);
        setSelected(null);
      }
    }, 800);
  };

  if (quizPlays >= 5) {
    return (
      <div className="text-center p-6">
        <p className="text-4xl mb-3">🏆</p>
        <p className="font-bold text-gray-800">Daily Quiz Limit Reached</p>
        <p className="text-gray-500 text-sm mt-1">
          Come back tomorrow for more questions!
        </p>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="text-center p-6 space-y-4">
        <div className="text-6xl">🧠</div>
        <h3 className="font-bold text-xl">Quiz Challenge</h3>
        <p className="text-gray-500 text-sm">
          5 questions • ₹1 per correct answer • Max 5 plays/day
        </p>
        <Button
          onClick={() => setStarted(true)}
          className="w-full bg-brand-purple text-white"
          data-ocid="quiz.play_button"
        >
          {t("play")}
        </Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center p-6 space-y-4">
        <div className="text-6xl">🎉</div>
        <h3 className="font-bold text-2xl">Quiz Complete!</h3>
        <p className="text-5xl font-bold text-brand-purple">
          {score}/{QUESTIONS.length}
        </p>
        <p className="text-gray-600">
          You earned{" "}
          <span className="font-bold text-brand-orange">₹{score}</span>
        </p>
        <Button
          onClick={() => {
            setCurrent(0);
            setScore(0);
            setSelected(null);
            setDone(false);
            setStarted(false);
          }}
          className="w-full bg-brand-purple text-white"
          data-ocid="quiz.retry_button"
        >
          Play Again
        </Button>
      </div>
    );
  }

  const q = QUESTIONS[current];
  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">
          Question {current + 1}/{QUESTIONS.length}
        </span>
        <span className="font-bold text-brand-purple">
          {t("score")}: {score}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-brand-purple h-2 rounded-full transition-all"
          style={{ width: `${(current / QUESTIONS.length) * 100}%` }}
        />
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <p className="font-semibold text-gray-800 text-lg">{q.q}</p>
      </div>
      <div className="space-y-2">
        {q.opts.map((opt, oi) => (
          <button
            type="button"
            key={opt}
            onClick={() => handleAnswer(oi)}
            disabled={selected !== null}
            className={`w-full text-left p-4 rounded-xl border-2 font-medium transition-all ${
              selected === null
                ? "border-gray-200 bg-white hover:border-brand-purple"
                : oi === q.ans
                  ? "border-brand-green bg-green-50 text-brand-green"
                  : oi === selected
                    ? "border-red-400 bg-red-50 text-red-600"
                    : "border-gray-200 bg-white opacity-50"
            }`}
            data-ocid={`quiz.option.${oi + 1}`}
          >
            <span className="mr-3 font-bold">
              {String.fromCharCode(65 + oi)}.
            </span>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function MemoryGame() {
  const { addBalance, addNotification, dailyEarnings } = useApp();
  const [digits, setDigits] = useState<string>("");
  const [input, setInput] = useState("");
  const [_showing, _setShowing] = useState(false);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<"start" | "show" | "input" | "done">(
    "start",
  );

  const startRound = () => {
    const d = Math.floor(1000 + Math.random() * 9000).toString();
    setDigits(d);
    setInput("");
    setPhase("show");
    setTimeout(() => setPhase("input"), 2000);
  };

  const checkAnswer = () => {
    const correct = input === digits;
    if (correct) {
      setScore((s) => s + 1);
      toast.success("Correct! +₹1");
    } else {
      toast.error(`Wrong! The answer was ${digits}`);
    }
    if (round + 1 >= 3) {
      setPhase("done");
      const total = correct ? score + 1 : score;
      if (total > 0 && dailyEarnings < 50) {
        addBalance(total, "Memory Game");
        addNotification(`Memory game! ₹${total} earned!`, "reward");
      }
    } else {
      setRound((r) => r + 1);
      startRound();
    }
  };

  if (phase === "start") {
    return (
      <div className="text-center p-6 space-y-4">
        <div className="text-6xl">🧩</div>
        <h3 className="font-bold text-xl">Memory Game</h3>
        <p className="text-gray-500 text-sm">
          Remember 4 digits • 3 rounds • ₹1 per correct answer
        </p>
        <Button
          onClick={() => {
            setRound(0);
            setScore(0);
            startRound();
          }}
          className="w-full bg-brand-purple text-white"
          data-ocid="memory.play_button"
        >
          Start Game
        </Button>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="text-center p-6 space-y-4">
        <div className="text-6xl">🏆</div>
        <h3 className="font-bold text-xl">Game Over!</h3>
        <p className="text-4xl font-bold text-brand-purple">{score}/3</p>
        <p className="text-gray-600">
          Earned <span className="font-bold">₹{score}</span>
        </p>
        <Button
          onClick={() => {
            setPhase("start");
            setRound(0);
            setScore(0);
          }}
          className="w-full bg-brand-purple text-white"
          data-ocid="memory.retry_button"
        >
          Play Again
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between">
        <span className="text-sm text-gray-500">Round {round + 1}/3</span>
        <span className="font-bold text-brand-purple">Score: {score}</span>
      </div>
      {phase === "show" ? (
        <div className="bg-brand-purple rounded-2xl p-8 text-center">
          <p className="text-white text-sm mb-2">Remember this number:</p>
          <p className="text-white text-5xl font-bold tracking-widest">
            {digits}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="bg-gray-100 rounded-2xl p-8 text-center">
            <p className="text-gray-500 font-mono text-5xl tracking-widest">
              ????
            </p>
          </div>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 4))}
            placeholder="Enter 4 digits"
            className="w-full border-2 border-brand-purple rounded-xl p-3 text-center text-2xl font-bold"
            data-ocid="memory.input"
          />
          <Button
            onClick={checkAnswer}
            disabled={input.length < 4}
            className="w-full bg-brand-purple text-white"
            data-ocid="memory.submit_button"
          >
            Submit
          </Button>
        </div>
      )}
    </div>
  );
}

export function QuizPage() {
  const t = useT();
  return (
    <Layout title="Games" showBack>
      <Tabs defaultValue="quiz" className="w-full">
        <TabsList
          className="w-full mx-4 mt-4"
          style={{ width: "calc(100% - 2rem)" }}
        >
          <TabsTrigger value="quiz" className="flex-1" data-ocid="quiz.tab">
            {t("quiz")}
          </TabsTrigger>
          <TabsTrigger value="memory" className="flex-1" data-ocid="memory.tab">
            {t("memoryGame")}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="quiz">
          <QuizGame />
        </TabsContent>
        <TabsContent value="memory">
          <MemoryGame />
        </TabsContent>
      </Tabs>
    </Layout>
  );
}

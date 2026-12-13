import { useEffect, useRef, useState } from "react";
import { RotateCcw, Trophy, Wind, HelpCircle, CheckCircle2, XCircle } from "lucide-react";
import { AIRCRAFT_CATALOG, AircraftModelId } from "../data/aircraftCatalog";
import { soundFX } from "../utils/soundEffects";

interface AviationMiniGamesProps {
  onEarnStars: (stars: number) => void;
  onOpenIn3D: (id: AircraftModelId) => void;
}

type WingOption = "biplane" | "swept" | "delta";
type EngineOption = "propeller" | "turbofan" | "afterburner";

const QUIZ_QUESTIONS: {
  id: AircraftModelId;
  clue: string;
  question: string;
  options: { id: AircraftModelId; label: string }[];
}[] = [
  {
    id: "biplane",
    clue: "I have two stacked wings braced by wooden struts and an open cockpit where pilots wore scarves.",
    question: "Which vintage airplane silhouette is this?",
    options: [
      { id: "biplane", label: "Stearman Kaydet Biplane" },
      { id: "mustang", label: "P-51D Mustang" },
      { id: "cargo", label: "C-130 Hercules" },
    ],
  },
  {
    id: "supersonic",
    clue: "My needle-sharp nose bends down for landing, and my S-curved delta wings slice through Mach 2!",
    question: "Which supersonic legend is this?",
    options: [
      { id: "airliner", label: "A350 Sky Cruiser" },
      { id: "supersonic", label: "Concorde Supersonic Jet" },
      { id: "mustang", label: "P-51D Mustang" },
    ],
  },
  {
    id: "cargo",
    clue: "My wings sit high on top of my body so four turboprops stay clear of snow and dirt runways.",
    question: "Which heavy-duty cargo plane is this?",
    options: [
      { id: "biplane", label: "Stearman Kaydet Biplane" },
      { id: "supersonic", label: "Concorde" },
      { id: "cargo", label: "C-130 Hercules Lifter" },
    ],
  },
  {
    id: "mustang",
    clue: "I have a 4-blade nose propeller, a clear 360° bubble canopy, and a cooling scoop under my belly.",
    question: "Which WWII speedster is this?",
    options: [
      { id: "mustang", label: "P-51D Mustang" },
      { id: "airliner", label: "Dreamliner Jet" },
      { id: "biplane", label: "Stearman Biplane" },
    ],
  },
  {
    id: "airliner",
    clue: "I carry hundreds of travelers across oceans with curled winglets and two giant quiet turbofans.",
    question: "Which modern passenger jet is this?",
    options: [
      { id: "cargo", label: "C-130 Hercules" },
      { id: "airliner", label: "A350 / Dreamliner" },
      { id: "supersonic", label: "Concorde" },
    ],
  },
];

function AircraftSilhouetteSVG({ modelId }: { modelId: AircraftModelId }) {
  if (modelId === "biplane") {
    return (
      <svg viewBox="0 0 260 120" className="w-full max-w-[260px] h-28 text-slate-900">
        <rect x="45" y="30" width="160" height="12" rx="6" fill="currentColor" />
        <rect x="55" y="64" width="140" height="11" rx="5" fill="currentColor" />
        <rect x="75" y="38" width="5" height="30" fill="currentColor" />
        <rect x="180" y="38" width="5" height="30" fill="currentColor" />
        <ellipse cx="130" cy="54" rx="22" ry="18" fill="currentColor" />
        <rect x="128" y="16" width="4" height="76" rx="2" fill="#EA580C" />
        <circle cx="108" cy="88" r="9" fill="currentColor" />
        <circle cx="152" cy="88" r="9" fill="currentColor" />
      </svg>
    );
  }
  if (modelId === "supersonic") {
    return (
      <svg viewBox="0 0 260 120" className="w-full max-w-[260px] h-28 text-slate-900">
        <path d="M22 68 L110 58 L215 44 L238 66 L215 74 L120 74 Z" fill="currentColor" />
        <path d="M125 66 L195 26 L205 66 Z" fill="currentColor" />
        <path d="M100 66 L208 94 L212 72 Z" fill="#0284C7" />
      </svg>
    );
  }
  if (modelId === "cargo") {
    return (
      <svg viewBox="0 0 260 120" className="w-full max-w-[260px] h-28 text-slate-900">
        <rect x="24" y="42" width="212" height="12" rx="5" fill="currentColor" />
        <ellipse cx="130" cy="64" rx="24" ry="22" fill="currentColor" />
        <path d="M124 22 L136 22 L134 44 L126 44 Z" fill="currentColor" />
        <circle cx="72" cy="54" r="10" fill="#0284C7" />
        <circle cx="100" cy="54" r="10" fill="#0284C7" />
        <circle cx="160" cy="54" r="10" fill="#0284C7" />
        <circle cx="188" cy="54" r="10" fill="#0284C7" />
      </svg>
    );
  }
  if (modelId === "mustang") {
    return (
      <svg viewBox="0 0 260 120" className="w-full max-w-[260px] h-28 text-slate-900">
        <path d="M30 62 L230 62 L212 73 L48 73 Z" fill="currentColor" />
        <ellipse cx="130" cy="62" rx="16" ry="18" fill="currentColor" />
        <path d="M120 44 C120 32, 140 32, 140 44 Z" fill="#0284C7" />
        <rect x="128" y="24" width="4" height="72" rx="2" fill="#EA580C" />
        <rect x="96" y="70" width="6" height="22" fill="currentColor" />
        <rect x="158" y="70" width="6" height="22" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 120" className="w-full max-w-[260px] h-28 text-slate-900">
      <path d="M22 72 L112 52 L148 52 L238 72 L236 52 L226 52 L226 68 L148 66 L112 66 L34 68 L34 52 L24 52 Z" fill="currentColor" />
      <circle cx="130" cy="58" r="18" fill="currentColor" />
      <path d="M126 18 L134 18 L134 44 L126 44 Z" fill="currentColor" />
      <circle cx="88" cy="72" r="12" fill="#0284C7" />
      <circle cx="172" cy="72" r="12" fill="#0284C7" />
    </svg>
  );
}

export default function AviationMiniGames({
  onEarnStars,
  onOpenIn3D,
}: AviationMiniGamesProps) {
  const [activeGame, setActiveGame] = useState<"windtunnel" | "silhouette">("windtunnel");

  // Game 1: Wind Tunnel & Plane Builder state
  const [wing, setWing] = useState<WingOption>("swept");
  const [engine, setEngine] = useState<EngineOption>("turbofan");
  const [throttle, setThrottle] = useState(65);
  const [pitchDeg, setPitchDeg] = useState(8);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Aerodynamic physics calc
  const wingLiftFactor = wing === "biplane" ? 1.35 : wing === "swept" ? 1.05 : 0.85;
  const wingDragFactor = wing === "biplane" ? 1.32 : wing === "swept" ? 0.9 : 0.78;
  const engineThrustBonus =
    engine === "propeller" ? 0.78 : engine === "turbofan" ? 1.15 : 1.55;

  const airspeedKmh = Math.round(
    throttle * 4.5 * engineThrustBonus / Math.sqrt(wingDragFactor)
  );
  const stalled = pitchDeg > 20;
  const liftScore = stalled
    ? Math.round(airspeedKmh * 0.28)
    : Math.round(airspeedKmh * (0.45 + pitchDeg * 0.045) * wingLiftFactor);
  const weightScore = 240;
  const thrustScore = Math.round(throttle * 3.1 * engineThrustBonus);
  const dragScore = Math.round((airspeedKmh * 0.42 + Math.abs(pitchDeg) * 5) * wingDragFactor);

  const flightState = stalled
    ? "Stall Warning — Wing angle is too steep!"
    : liftScore > weightScore + 45
    ? "Climbing Smoothly into the Sky"
    : liftScore >= weightScore - 20
    ? "Level Cruise Achieved"
    : "Needs More Speed or Lift";

  // Wind tunnel 2D animation
  useEffect(() => {
    if (activeGame !== "windtunnel") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i / 34) * 680,
      y: 35 + ((i * 37) % 230),
    }));

    let rafId = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Sky gradient background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#E0F2FE");
      bg.addColorStop(1, "#F8FAFC");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle tunnel grid
      ctx.strokeStyle = "rgba(15, 23, 42, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Airflow streamlines
      const speedPx = Math.max(1.5, airspeedKmh / 90);
      ctx.strokeStyle = stalled ? "rgba(220, 38, 38, 0.55)" : "rgba(2, 132, 199, 0.55)";
      ctx.lineWidth = 2;
      particles.forEach((p) => {
        p.x -= speedPx;
        if (p.x < -30) {
          p.x = w + 20;
        }
        // Deflect streamlines around wing center (340, 150)
        const dx = p.x - 340;
        const dy = p.y - 150;
        const dist = Math.hypot(dx, dy);
        let curveY = p.y;
        if (dist < 110) {
          const push = (1 - dist / 110) * (dy < 0 ? -18 : 14);
          curveY += push;
        }
        ctx.beginPath();
        ctx.moveTo(p.x, curveY);
        ctx.lineTo(p.x + 24 + speedPx * 2, curveY);
        ctx.stroke();
      });

      // Draw aircraft side profile rotated by pitchDeg
      ctx.save();
      ctx.translate(340, 150);
      ctx.rotate((-pitchDeg * Math.PI) / 180);

      // Fuselage
      ctx.fillStyle = "#0F172A";
      ctx.beginPath();
      ctx.roundRect(-75, -12, 150, 24, 12);
      ctx.fill();

      // Tail fin
      ctx.fillStyle = "#EA580C";
      ctx.beginPath();
      ctx.moveTo(-68, -10);
      ctx.lineTo(-82, -40);
      ctx.lineTo(-46, -10);
      ctx.closePath();
      ctx.fill();

      // Wing configuration
      ctx.fillStyle = "#0284C7";
      if (wing === "biplane") {
        ctx.fillRect(-20, -28, 56, 8);
        ctx.fillRect(-16, 8, 52, 8);
        ctx.fillStyle = "#64748B";
        ctx.fillRect(-6, -20, 3, 28);
        ctx.fillRect(22, -20, 3, 28);
      } else if (wing === "swept") {
        ctx.beginPath();
        ctx.moveTo(-25, 0);
        ctx.lineTo(28, -6);
        ctx.lineTo(14, 12);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(-58, 4);
        ctx.lineTo(42, 0);
        ctx.lineTo(12, 10);
        ctx.closePath();
        ctx.fill();
      }

      // Engine visual
      if (engine === "propeller") {
        ctx.fillStyle = "#D97706";
        ctx.fillRect(74, -22, 5, 44);
      } else if (engine === "afterburner") {
        ctx.fillStyle = "#F97316";
        ctx.beginPath();
        ctx.moveTo(-75, -6);
        ctx.lineTo(-75 - Math.max(12, throttle * 0.45), 0);
        ctx.lineTo(-75, 6);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = "#475569";
        ctx.fillRect(-8, 12, 32, 14);
      }
      ctx.restore();

      // Force Vectors (Lift, Weight, Thrust, Drag)
      const drawArrow = (
        x1: number,
        y1: number,
        dx: number,
        dy: number,
        color: string,
        label: string
      ) => {
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1 + dx, y1 + dy);
        ctx.stroke();
        ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(label, x1 + dx + (dx >= 0 ? 6 : -44), y1 + dy + (dy >= 0 ? 14 : -6));
      };

      const liftPx = Math.min(90, Math.max(18, liftScore * 0.22));
      const weightPx = Math.min(90, weightScore * 0.22);
      const thrustPx = Math.min(110, Math.max(16, thrustScore * 0.22));
      const dragPx = Math.min(110, Math.max(14, dragScore * 0.22));

      drawArrow(340, 120, 0, -liftPx, "#059669", `Lift`);
      drawArrow(340, 180, 0, weightPx, "#475569", `Weight`);
      drawArrow(425, 150, thrustPx, 0, "#EA580C", `Thrust`);
      drawArrow(255, 150, -dragPx, 0, "#DC2626", `Drag`);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [activeGame, wing, engine, throttle, pitchDeg, airspeedKmh, liftScore, thrustScore, dragScore, stalled]);

  // Game 2: Sky Silhouette Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [pickedOption, setPickedOption] = useState<AircraftModelId | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuiz = QUIZ_QUESTIONS[quizIndex];

  const handleAnswerQuiz = (optionId: AircraftModelId) => {
    if (pickedOption) return;
    setPickedOption(optionId);
    if (optionId === currentQuiz.id) {
      soundFX.playSuccess();
      setQuizScore((s) => s + 1);
      onEarnStars(1);
    } else {
      soundFX.playSoftError();
    }
  };

  const handleNextQuiz = () => {
    soundFX.playClick();
    if (quizIndex + 1 >= QUIZ_QUESTIONS.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((i) => i + 1);
      setPickedOption(null);
    }
  };

  const resetQuiz = () => {
    soundFX.playClick();
    setQuizIndex(0);
    setPickedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            Interactive Aviation Labs
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1 text-balance">
            Learn how planes fly by playing
          </h1>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-xl shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveGame("windtunnel");
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeGame === "windtunnel"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Wind className="w-4 h-4" />
            <span>Wind Tunnel Builder</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setActiveGame("silhouette");
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeGame === "silhouette"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Sky Silhouette Quiz</span>
          </button>
        </div>
      </div>

      {activeGame === "windtunnel" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Wind Tunnel Stage */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Live Aerodynamic Wind Tunnel
                </h2>
                <p className="text-xs text-slate-500">
                  Watch the 4 forces of flight change as you redesign the aircraft
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                  stalled
                    ? "bg-rose-50 text-rose-800 border-rose-200"
                    : liftScore >= weightScore - 20
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : "bg-amber-50 text-amber-800 border-amber-200"
                }`}
              >
                {flightState}
              </span>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-sky-50">
              <canvas
                ref={canvasRef}
                width={680}
                height={300}
                className="w-full h-auto block"
              />
            </div>

            {/* Live Force Readout */}
            <div className="grid grid-cols-4 gap-3 pt-4 mt-4 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-500">Airspeed</p>
                <p className="text-base font-bold font-mono tabular-nums text-slate-900">
                  {airspeedKmh} km/h
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Lift Force</p>
                <p className="text-base font-bold font-mono tabular-nums text-emerald-700">
                  {liftScore} kN
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Thrust</p>
                <p className="text-base font-bold font-mono tabular-nums text-orange-600">
                  {thrustScore} kN
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Drag</p>
                <p className="text-base font-bold font-mono tabular-nums text-rose-600">
                  {dragScore} kN
                </p>
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                1. Pick Wing Design
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "biplane", label: "Biplane", note: "High Lift" },
                    { id: "swept", label: "Swept Jet", note: "Balanced" },
                    { id: "delta", label: "Delta", note: "Low Drag" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setWing(item.id);
                    }}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      wing === item.id
                        ? "border-sky-600 bg-sky-50 text-slate-900"
                        : "border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                2. Pick Engine Type
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "propeller", label: "Propeller", note: "Classic" },
                    { id: "turbofan", label: "Turbofan", note: "Airliner" },
                    { id: "afterburner", label: "Jet Burner", note: "Supersonic" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      setEngine(item.id);
                    }}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      engine === item.id
                        ? "border-sky-600 bg-sky-50 text-slate-900"
                        : "border-slate-200 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.note}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Engine Throttle</span>
                  <span className="font-mono tabular-nums text-orange-600">{throttle}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={throttle}
                  onChange={(e) => setThrottle(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Wing Angle (Angle of Attack)</span>
                  <span className="font-mono tabular-nums text-sky-700">{pitchDeg}°</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={28}
                  value={pitchDeg}
                  onChange={(e) => setPitchDeg(Number(e.target.value))}
                  className="w-full accent-sky-600 cursor-pointer"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Tip: Tilting above 20° breaks smooth airflow and causes an aerodynamic stall!
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
          {quizFinished ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <Trophy className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Flight Check Complete!
              </h2>
              <p className="text-base text-slate-600">
                You identified{" "}
                <strong className="font-mono tabular-nums text-slate-900">
                  {quizScore} / {QUIZ_QUESTIONS.length}
                </strong>{" "}
                aircraft silhouettes and added stars to your Pilot Log.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono tabular-nums">
                  Question {quizIndex + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span className="font-mono tabular-nums font-semibold text-sky-700">
                  Score: {quizScore}
                </span>
              </div>

              <div className="rounded-xl bg-sky-50 border border-sky-100 p-6 flex flex-col items-center justify-center">
                <AircraftSilhouetteSVG modelId={currentQuiz.id} />
                <p className="text-xs text-slate-500 mt-2">Front Silhouette View</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {currentQuiz.question}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Clue: {currentQuiz.clue}
                </p>
              </div>

              <div className="space-y-2.5">
                {currentQuiz.options.map((opt) => {
                  const isCorrect = opt.id === currentQuiz.id;
                  const isPicked = pickedOption === opt.id;
                  let style = "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
                  if (pickedOption) {
                    if (isCorrect) {
                      style = "border-emerald-500 bg-emerald-50 text-emerald-900";
                    } else if (isPicked) {
                      style = "border-rose-400 bg-rose-50 text-rose-900";
                    } else {
                      style = "border-slate-200 bg-slate-50 text-slate-400";
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={Boolean(pickedOption)}
                      onClick={() => handleAnswerQuiz(opt.id)}
                      className={`w-full p-3.5 rounded-xl border text-left text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer ${style}`}
                    >
                      <span>{opt.label}</span>
                      {pickedOption && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {pickedOption && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {pickedOption && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenIn3D(currentQuiz.id)}
                    className="text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                  >
                    Inspect{" "}
                    {AIRCRAFT_CATALOG.find((a) => a.id === currentQuiz.id)?.nickname} in 3D →
                  </button>
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="h-10 px-5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold cursor-pointer"
                  >
                    {quizIndex + 1 >= QUIZ_QUESTIONS.length ? "See Results" : "Next Plane"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

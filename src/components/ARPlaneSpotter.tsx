import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  ScanSearch,
  Box,
  Send,
  X,
  AlertCircle,
  Loader2,
  Gauge,
  Sliders,
  RotateCcw,
} from "lucide-react";
import { AIRCRAFT_CATALOG, AircraftModelId } from "../data/aircraftCatalog";
import { soundFX } from "../utils/soundEffects";

export interface IdentifiedAircraftResult {
  detected: boolean;
  aircraftName: string;
  category: string;
  airlineDetected: string;
  matchedModelId: AircraftModelId;
  era: string;
  firstFlightYear: string;
  topSpeed: string;
  wingspan: string;
  engineModel: string;
  engineConfig: string;
  engineThrust: string;
  bypassRatio: string;
  cockpitSummary?: string;
  cockpitControlsNote?: string;
  summaryForKids: string;
  historicalFacts: string[];
  howItFlies: string;
  confidenceLabel: string;
}

interface ARPlaneSpotterProps {
  onOpenIn3D: (modelId: AircraftModelId) => void;
  onAircraftSpotted: (modelId: AircraftModelId, name: string) => void;
}

const SAMPLE_PHOTOS = [
  {
    id: "biplane",
    label: "Vintage Biplane",
    src: "/src/assets/images/ar_sample_biplane_1796276702215.jpg",
  },
  {
    id: "mustang",
    label: "P-51 Mustang",
    src: "/src/assets/images/ar_sample_mustang_1796276702540.jpg",
  },
  {
    id: "airliner",
    label: "Airbus A350 Jet",
    src: "/src/assets/images/ar_sample_airliner_1796276703278.jpg",
  },
  {
    id: "supersonic",
    label: "Concorde Mach 2",
    src: "/src/assets/images/ar_sample_supersonic_1796276702747.jpg",
  },
];

export default function ARPlaneSpotter({
  onOpenIn3D,
  onAircraftSpotted,
}: ARPlaneSpotterProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(SAMPLE_PHOTOS[2].src);
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [result, setResult] = useState<IdentifiedAircraftResult | null>(null);

  const [question, setQuestion] = useState("");
  const [askingPilot, setAskingPilot] = useState(false);
  const [pilotAnswer, setPilotAnswer] = useState<string | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    soundFX.playClick();
    setCameraError(null);
    setScanError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        "Live camera is not available in this browser. Upload a plane photo or pick a sample sky scene below."
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch {
      setCameraError(
        "Camera permission was blocked or no webcam was found. You can still upload a photo of a toy plane, book, or test with the sky photos below."
      );
    }
  };

  const captureDataUrl = async (): Promise<{ dataUrl: string; mimeType: string }> => {
    if (cameraActive && videoRef.current && videoRef.current.readyState >= 2) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 960;
      canvas.height = video.videoHeight || 720;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      return { dataUrl: canvas.toDataURL("image/jpeg", 0.88), mimeType: "image/jpeg" };
    }

    const resp = await fetch(previewUrl);
    const blob = await resp.blob();
    const mimeType = blob.type || "image/jpeg";
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Could not read image."));
      reader.readAsDataURL(blob);
    });
    return { dataUrl, mimeType };
  };

  const handleScanAircraft = async () => {
    soundFX.playRadarPing();
    setScanning(true);
    setScanError(null);
    setPilotAnswer(null);

    try {
      const { dataUrl, mimeType } = await captureDataUrl();
      if (cameraActive) {
        setPreviewUrl(dataUrl);
      }

      const res = await fetch("/api/identify-aircraft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: dataUrl, mimeType }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not analyze this aircraft image.");
      }

      const validIds: AircraftModelId[] = [
        "biplane",
        "mustang",
        "fighter",
        "airliner",
        "jumbo",
        "trijet",
        "supersonic",
        "cargo",
      ];
      const safeModelId: AircraftModelId = validIds.includes(data.matchedModelId)
        ? data.matchedModelId
        : "airliner";

      const normalized: IdentifiedAircraftResult = {
        ...data,
        matchedModelId: safeModelId,
        historicalFacts: Array.isArray(data.historicalFacts) ? data.historicalFacts : [],
      };

      setResult(normalized);
      if (normalized.detected) {
        soundFX.playSuccess();
        onAircraftSpotted(normalized.matchedModelId, normalized.aircraftName);
      } else {
        soundFX.playSoftError();
      }
    } catch (err: unknown) {
      soundFX.playSoftError();
      const msg = err instanceof Error ? err.message : "Scan failed.";
      setScanError(msg);
    } finally {
      setScanning(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setScanError(null);
    setResult(null);
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(String(reader.result));
    };
    reader.readAsDataURL(file);
  };

  const handleAskCaptainSky = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || askingPilot) return;
    soundFX.playClick();
    setAskingPilot(true);
    try {
      const res = await fetch("/api/ask-pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          aircraftName: result?.aircraftName || "General Aviation",
          question: question.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not reach Captain Sky.");
      setPilotAnswer(data.answer);
      setQuestion("");
    } catch (err: unknown) {
      setPilotAnswer(
        err instanceof Error ? err.message : "Sorry, radio interference! Try asking again."
      );
    } finally {
      setAskingPilot(false);
    }
  };

  const matchedCatalogSpec =
    AIRCRAFT_CATALOG.find((a) => a.id === result?.matchedModelId) ?? AIRCRAFT_CATALOG[2];

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-sky-700 tracking-wide">
            Augmented Reality Aircraft &amp; Engine Identifier
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1 text-balance">
            Point at any plane, airline jet, or toy model
          </h1>
          <p className="text-sm md:text-base text-slate-600 mt-1.5 max-w-2xl">
            Aim your camera or upload a photo to identify fighter jets, Boeing/Airbus airliners, cargo giants, cockpit controls, engine specs, and historical stories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!cameraActive ? (
            <button
              type="button"
              onClick={startCamera}
              className="h-11 px-4 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Start Live AR Camera</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                stopCamera();
              }}
              className="h-11 px-4 rounded-xl bg-slate-200 text-slate-900 hover:bg-slate-300 text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Close Camera</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-11 px-4 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Photo</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>
      </div>

      {cameraError && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <span>{cameraError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Live AR Viewfinder */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 aspect-[4/3] shadow-sm">
            {cameraActive ? (
              <video
                ref={videoRef}
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={previewUrl}
                alt="Selected aircraft target for AR scan"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}

            <div className="pointer-events-none absolute inset-5">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-white/85 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/85 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-white/85 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-white/85 rounded-br-lg" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-white/40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-orange-400" />
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-5 pt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="text-white">
                {result && result.detected ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-sky-300 font-medium">
                      <span>{result.confidenceLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{result.category}</span>
                      {result.airlineDetected && result.airlineDetected !== "N/A" && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{result.airlineDetected}</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mt-0.5">
                      {result.aircraftName}
                    </h2>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-200 font-mono tabular-nums mt-1">
                      <span>First Flight {result.firstFlightYear}</span>
                      <span aria-hidden="true">·</span>
                      <span>{result.engineModel}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-sky-300 font-medium">
                      {cameraActive ? "Live Camera Viewfinder Ready" : "Target Ready in Viewfinder"}
                    </p>
                    <p className="text-sm text-slate-100 mt-0.5">
                      Tap Scan Aircraft to identify the model, airline, and engine specs.
                    </p>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleScanAircraft}
                disabled={scanning}
                className="h-11 px-5 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:bg-orange-400 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {scanning ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Scanning Sky...</span>
                  </>
                ) : (
                  <>
                    <ScanSearch className="w-4 h-4" />
                    <span>Scan Aircraft</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-600 mb-2">
              Quick Test Targets (or upload your own airline/toy plane photo)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SAMPLE_PHOTOS.map((sample) => {
                const isSelected = !cameraActive && previewUrl === sample.src;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      stopCamera();
                      setPreviewUrl(sample.src);
                      setResult(null);
                      setScanError(null);
                    }}
                    className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-white ${
                      isSelected
                        ? "border-sky-600 ring-2 ring-sky-600/20"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={sample.src}
                        alt={sample.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="text-xs font-semibold text-slate-800 truncate">
                        {sample.label}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Historical Facts & Engine Specs */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 md:p-6 flex flex-col justify-between shadow-sm">
          {scanError ? (
            <div className="flex flex-col items-start gap-3 text-sm text-rose-900 bg-rose-50 border border-rose-200 rounded-xl p-4">
              <div className="flex items-center gap-2 font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Could not scan image</span>
              </div>
              <p className="text-xs sm:text-sm text-rose-800 leading-relaxed">{scanError}</p>
              <button
                type="button"
                onClick={handleScanAircraft}
                disabled={scanning}
                className="h-9 px-3.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Try Scan Again</span>
              </button>
            </div>
          ) : result ? (
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{result.era}</span>
                  <span aria-hidden="true">·</span>
                  <span>{result.category}</span>
                  {result.airlineDetected && result.airlineDetected !== "N/A" && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-sky-700">{result.airlineDetected}</span>
                    </>
                  )}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  {result.aircraftName}
                </h2>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                  {result.summaryForKids}
                </p>
              </div>

              {/* Airframe Specs Strip */}
              <div className="grid grid-cols-3 gap-3 py-2.5 border-y border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">First Flight</p>
                  <p className="text-sm font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                    {result.firstFlightYear}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Top Speed</p>
                  <p className="text-sm font-semibold font-mono tabular-nums text-slate-900 mt-0.5 truncate" title={result.topSpeed}>
                    {result.topSpeed}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Wingspan</p>
                  <p className="text-sm font-semibold font-mono tabular-nums text-slate-900 mt-0.5 truncate" title={result.wingspan}>
                    {result.wingspan}
                  </p>
                </div>
              </div>

              {/* Engine Specifications */}
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Gauge className="w-3.5 h-3.5 text-sky-700" />
                  <span>Engine Specifications</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 block">Engine Model</span>
                    <span className="font-semibold text-slate-900">{result.engineModel}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Configuration</span>
                    <span className="font-semibold text-slate-900">{result.engineConfig}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Thrust / Power</span>
                    <span className="font-semibold font-mono tabular-nums text-orange-700">
                      {result.engineThrust}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Bypass Ratio</span>
                    <span className="font-semibold font-mono tabular-nums text-sky-800">
                      {result.bypassRatio}
                    </span>
                  </div>
                </div>
              </div>

              {/* Cockpit & Control Engineering */}
              {(result.cockpitSummary || result.cockpitControlsNote) && (
                <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Sliders className="w-3.5 h-3.5 text-sky-700" />
                    <span>Cockpit &amp; Flight Control Engineering</span>
                  </div>
                  {result.cockpitSummary && (
                    <p className="text-xs font-semibold text-slate-800">{result.cockpitSummary}</p>
                  )}
                  {result.cockpitControlsNote && (
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {result.cockpitControlsNote}
                    </p>
                  )}
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                  Fun Historical Facts
                </h3>
                <ul className="space-y-1.5">
                  {result.historicalFacts.map((fact, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-slate-700 leading-relaxed flex gap-2"
                    >
                      <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-sky-50 border border-sky-100 p-3">
                <p className="text-xs font-bold text-sky-900">How It Flies</p>
                <p className="text-xs sm:text-sm text-sky-950/85 mt-0.5 leading-relaxed">
                  {result.howItFlies}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <form onSubmit={handleAskCaptainSky} className="flex gap-2">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={`Ask Captain Sky about ${result.aircraftName}...`}
                    className="flex-1 h-10 px-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
                  />
                  <button
                    type="submit"
                    disabled={askingPilot || !question.trim()}
                    className="h-10 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{askingPilot ? "..." : "Ask"}</span>
                  </button>
                </form>
                {pilotAnswer && (
                  <p className="mt-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl p-3 leading-relaxed">
                    {pilotAnswer}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  How AR SkyScout Works
                </p>
                <h2 className="text-2xl font-bold text-slate-900 mt-1">
                  Ready for takeoff
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Click <strong className="text-slate-900">Scan Aircraft</strong> on the viewfinder to identify any Boeing, Airbus, or classic plane, detect the airline livery, and read its engine specifications.
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">01.</span>
                  <p className="text-sm text-slate-700">
                    Spot any commercial airline, Boeing/Airbus jet, or toy airplane.
                  </p>
                </div>
                <div className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">02.</span>
                  <p className="text-sm text-slate-700">
                    Unlock engine thrust, bypass ratio, and fun historical facts.
                  </p>
                </div>
                <div className="flex gap-3">
                  <span className="font-mono text-xs font-semibold text-sky-700 mt-0.5">03.</span>
                  <p className="text-sm text-slate-700">
                    Jump straight into the 3D Hangar to spin, explode, and inspect its parts!
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="pt-5 mt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onOpenIn3D(matchedCatalogSpec.id);
              }}
              className="w-full h-11 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Box className="w-4 h-4" />
              <span>
                Inspect {result?.detected ? matchedCatalogSpec.nickname : "3D Planes"} in 3D Hangar
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

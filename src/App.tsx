import { useCallback, useState } from "react";
import { X, Award, Check } from "lucide-react";
import { AIRCRAFT_CATALOG, AircraftModelId } from "./data/aircraftCatalog";
import ARPlaneSpotter from "./components/ARPlaneSpotter";
import AircraftHangar3D from "./components/AircraftHangar3D";
import PlaneAtlas from "./components/PlaneAtlas";
import AviationMiniGames from "./components/AviationMiniGames";
import { soundFX } from "./utils/soundEffects";

type AppTab = "ar" | "hangar" | "atlas" | "games";

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("ar");
  const [selectedModelId, setSelectedModelId] = useState<AircraftModelId>("mustang");
  const [discoveredIds, setDiscoveredIds] = useState<AircraftModelId[]>(["mustang"]);
  const [spottedNames, setSpottedNames] = useState<string[]>([]);
  const [pilotStars, setPilotStars] = useState<number>(2);
  const [logOpen, setLogOpen] = useState(false);

  const handleOpenIn3D = useCallback((modelId: AircraftModelId) => {
    setSelectedModelId(modelId);
    setActiveTab("hangar");
  }, []);

  const handleUnlockDiscovered = useCallback((modelId: AircraftModelId) => {
    setDiscoveredIds((prev) => (prev.includes(modelId) ? prev : [...prev, modelId]));
  }, []);

  const handleAircraftSpotted = useCallback((modelId: AircraftModelId, name: string) => {
    setDiscoveredIds((prev) => (prev.includes(modelId) ? prev : [...prev, modelId]));
    setSpottedNames((prev) => (prev.includes(name) ? prev : [name, ...prev]));
    setPilotStars((s) => s + 2);
  }, []);

  const handleEarnStars = useCallback((stars: number) => {
    setPilotStars((s) => s + stars);
  }, []);

  const pilotRank =
    pilotStars >= 10
      ? "Chief Test Pilot"
      : pilotStars >= 5
      ? "Sky Explorer"
      : "Cadet Spotter";

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900">
      {/* Strict 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 bg-white/95 border-b border-slate-200 px-4 sm:px-6 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            soundFX.playClick();
            setActiveTab("ar");
          }}
          className="text-xl font-bold tracking-tight text-slate-900 font-display whitespace-nowrap shrink-0"
        >
          SkyScout
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav className="flex items-center gap-4 sm:gap-7 overflow-x-auto" aria-label="Primary sections">
          {(
            [
              { id: "ar", label: "AR Spotter" },
              { id: "hangar", label: "3D Hangar" },
              { id: "atlas", label: "Plane Atlas" },
              { id: "games", label: "Mini-Games" },
            ] as const
          ).map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setActiveTab(item.id);
                }}
                className={`py-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "border-sky-600 text-slate-900"
                    : "border-transparent text-slate-500 hover:text-slate-900"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setLogOpen(true);
            }}
            className="h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pilot Log ({pilotStars})
          </button>
        </div>
      </header>

      {/* Active Workspace */}
      <main className="flex-1">
        {activeTab === "ar" && (
          <ARPlaneSpotter
            onOpenIn3D={handleOpenIn3D}
            onAircraftSpotted={handleAircraftSpotted}
          />
        )}
        {activeTab === "hangar" && (
          <AircraftHangar3D
            selectedModelId={selectedModelId}
            onSelectModel={setSelectedModelId}
            onUnlockDiscovered={handleUnlockDiscovered}
          />
        )}
        {activeTab === "atlas" && <PlaneAtlas onOpenIn3D={handleOpenIn3D} />}
        {activeTab === "games" && (
          <AviationMiniGames
            onEarnStars={handleEarnStars}
            onOpenIn3D={handleOpenIn3D}
          />
        )}
      </main>

      {/* Pilot Log Modal */}
      {logOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/45 flex items-center justify-center p-4"
          onClick={() => setLogOpen(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-sky-700">Junior Aviator Passport</p>
                <h2 className="text-2xl font-bold text-slate-900 mt-0.5">{pilotRank}</h2>
              </div>
              <button
                type="button"
                onClick={() => setLogOpen(false)}
                className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                aria-label="Close Pilot Log"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100">
              <div>
                <p className="text-xs text-slate-500">Pilot Stars Earned</p>
                <p className="text-xl font-bold font-mono tabular-nums text-orange-600 mt-0.5">
                  {pilotStars}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">3D Hangar Planes Explored</p>
                <p className="text-xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                  {discoveredIds.length} / {AIRCRAFT_CATALOG.length}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-2">
                Aircraft Collection
              </h3>
              <div className="space-y-2">
                {AIRCRAFT_CATALOG.map((plane) => {
                  const unlocked = discoveredIds.includes(plane.id);
                  return (
                    <div
                      key={plane.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {plane.name}
                        </p>
                        <p className="text-xs text-slate-500">{plane.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setLogOpen(false);
                          handleOpenIn3D(plane.id);
                        }}
                        className={`h-8 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer ${
                          unlocked
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {unlocked ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Explored</span>
                          </>
                        ) : (
                          <>
                            <Award className="w-3.5 h-3.5" />
                            <span>Inspect</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {spottedNames.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-1.5">
                  Recently Spotted in AR
                </p>
                <p className="text-sm text-slate-800">
                  {spottedNames.join(" · ")}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

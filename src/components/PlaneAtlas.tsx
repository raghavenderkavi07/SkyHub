import { useEffect, useState } from "react";
import {
  Box,
  Search,
  Gauge,
  Plane,
  Loader2,
  Globe,
  Compass,
  Sliders,
  Camera,
  Wrench,
} from "lucide-react";
import { AircraftModelId } from "../data/aircraftCatalog";
import {
  COMMERCIAL_AIRCRAFT,
  COMMERCIAL_AIRLINES,
  CommercialAircraft,
  CommercialAirline,
  FleetCategory,
} from "../data/commercialFleetCatalog";
import RealTimePlanePhoto from "./RealTimePlanePhoto";
import { soundFX } from "../utils/soundEffects";

interface PlaneAtlasProps {
  onOpenIn3D: (id: AircraftModelId) => void;
}

interface LiveLookupResult {
  type: "aircraft" | "airline";
  name: string;
  subtitle: string;
  status: string;
  wikipediaTitle: string;
  summaryForKids: string;
  engineModels: string;
  thrustAndSpeed: string;
  cockpitAndControls?: string;
  historicalFacts: string[];
  hangarModelId: AircraftModelId;
}

interface GalleryPhoto {
  proxyUrl: string;
  caption: string;
}

type FeaturePhotoTab = "exterior" | "cockpit" | "engine" | "signature";

const FLEET_CATEGORY_TABS: Array<{ id: "All" | FleetCategory; label: string }> = [
  { id: "All", label: `All Planes (${COMMERCIAL_AIRCRAFT.length})` },
  { id: "Fighter Jet", label: "Fighter Jets" },
  { id: "Boeing Commercial", label: "Boeing Commercial" },
  { id: "Airbus Commercial", label: "Airbus Commercial" },
  { id: "Cargo Giant", label: "Cargo Giants" },
  { id: "Supersonic", label: "Supersonic" },
];

export default function PlaneAtlas({ onOpenIn3D }: PlaneAtlasProps) {
  const [atlasSection, setAtlasSection] = useState<"aircraft" | "airlines">("aircraft");
  const [categoryFilter, setCategoryFilter] = useState<"All" | FleetCategory>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "In Service" | "Historic">("All");
  const [regionFilter, setRegionFilter] = useState<string>("All");
  const [airlineStatusFilter, setAirlineStatusFilter] = useState<
    "All" | "Active" | "Historic / Merged"
  >("All");
  const [searchText, setSearchText] = useState("");

  const [selectedAircraft, setSelectedAircraft] = useState<CommercialAircraft>(
    COMMERCIAL_AIRCRAFT.find((a) => a.id === "f22") ?? COMMERCIAL_AIRCRAFT[0]
  );
  const [activePhotoTab, setActivePhotoTab] = useState<FeaturePhotoTab>("exterior");
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState<GalleryPhoto | null>(null);
  const [selectedControlIdx, setSelectedControlIdx] = useState<number>(0);

  const [selectedAirline, setSelectedAirline] = useState<CommercialAirline>(
    COMMERCIAL_AIRLINES[0]
  );

  // Real-time Wikimedia gallery for active aircraft/airline
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [galleryLoading, setGalleryLoading] = useState(false);

  // Live Gemini lookup for any unlisted aircraft or airline worldwide
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [liveResult, setLiveResult] = useState<LiveLookupResult | null>(null);

  const queryTerm =
    atlasSection === "aircraft"
      ? activePhotoTab === "cockpit"
        ? selectedAircraft.cockpitSpec.photoQuery
        : activePhotoTab === "engine"
          ? selectedAircraft.engineSpec.photoQuery
          : selectedAircraft.model
      : `${selectedAirline.name} aircraft`;

  useEffect(() => {
    let cancelled = false;
    setGalleryLoading(true);
    fetch(`/api/aircraft-gallery?q=${encodeURIComponent(queryTerm)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setGallery(Array.isArray(data.photos) ? data.photos : []);
        }
      })
      .catch(() => {
        if (!cancelled) setGallery([]);
      })
      .finally(() => {
        if (!cancelled) setGalleryLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [queryTerm]);

  const selectAircraftAndReset = (plane: CommercialAircraft) => {
    setSelectedAircraft(plane);
    setActivePhotoTab("exterior");
    setSelectedGalleryPhoto(null);
    setSelectedControlIdx(0);
  };

  const normalizedQuery = searchText.trim().toLowerCase();

  const filteredAircraft = COMMERCIAL_AIRCRAFT.filter((plane) => {
    if (categoryFilter !== "All" && plane.fleetCategory !== categoryFilter) return false;
    if (statusFilter === "In Service" && plane.status !== "In Service") return false;
    if (statusFilter === "Historic" && plane.status === "In Service") return false;
    if (normalizedQuery) {
      const hay =
        `${plane.model} ${plane.nickname} ${plane.manufacturer} ${plane.fleetCategory} ${plane.engineSpec.models.join(" ")} ${plane.cockpitSpec.flightControlSystem} ${plane.notableAirlines.join(" ")}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const filteredAirlines = COMMERCIAL_AIRLINES.filter((airline) => {
    if (airlineStatusFilter !== "All" && airline.status !== airlineStatusFilter) return false;
    if (regionFilter !== "All" && airline.region !== regionFilter) return false;
    if (normalizedQuery) {
      const hay =
        `${airline.name} ${airline.country} ${airline.iataCode} ${airline.signatureFleet.join(" ")}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const handleLiveLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim() || liveLoading) return;
    soundFX.playRadarPing();
    setLiveLoading(true);
    setLiveError(null);
    try {
      const resp = await fetch("/api/lookup-aviation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchText.trim() }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || "Could not look up that aircraft or airline.");
      setLiveResult(data);
      soundFX.playSuccess();
    } catch (err: unknown) {
      soundFX.playSoftError();
      setLiveError(err instanceof Error ? err.message : "Lookup failed.");
    } finally {
      setLiveLoading(false);
    }
  };

  const activeControl =
    selectedAircraft.cockpitSpec.controls[selectedControlIdx] ??
    selectedAircraft.cockpitSpec.controls[0];

  const featurePhotoMeta: Record<
    FeaturePhotoTab,
    { label: string; caption: string; wikiTitle?: string; query: string }
  > = {
    exterior: {
      label: "Exterior Airframe",
      caption: `${selectedAircraft.model} — ${selectedAircraft.nickname}`,
      wikiTitle: selectedAircraft.wikipediaTitle,
      query: selectedAircraft.model,
    },
    cockpit: {
      label: "Inside the Cockpit",
      caption: `${selectedAircraft.cockpitSpec.flightControlSystem} · ${selectedAircraft.cockpitSpec.displayTech}`,
      query: selectedAircraft.cockpitSpec.photoQuery,
    },
    engine: {
      label: "Engine Hardware",
      caption: `${selectedAircraft.engineSpec.models[0]} · ${selectedAircraft.engineSpec.thrustPerEngine}`,
      query: selectedAircraft.engineSpec.photoQuery,
    },
    signature: {
      label: selectedAircraft.signatureFeature.title,
      caption: selectedAircraft.signatureFeature.caption,
      query: selectedAircraft.signatureFeature.photoQuery,
    },
  };

  const currentHero = featurePhotoMeta[activePhotoTab];

  return (
    <section className="max-w-[1340px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header + Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-sky-700">
              Visual Aviation &amp; Engineering Encyclopedia
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1 text-balance">
              Fighters, Airliners, Cargo &amp; Cockpits
            </h1>
            <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
              Explore stealth fighter jets, all Boeing (707–787) and Airbus (A220–A380) airliners, cargo giants, and world airlines with real-time photos of every cockpit, engine, and flight control.
            </p>
          </div>

          {/* Section Switcher */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setAtlasSection("aircraft");
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                atlasSection === "aircraft"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Plane className="w-4 h-4" />
              <span>All Aircraft ({COMMERCIAL_AIRCRAFT.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setAtlasSection("airlines");
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                atlasSection === "airlines"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>World Airlines ({COMMERCIAL_AIRLINES.length}+)</span>
            </button>
          </div>
        </div>

        {/* Search + Live Lookup Bar */}
        <form
          onSubmit={handleLiveLookup}
          className="mt-5 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Filter F-22, Boeing 747, A380, C-17, BelugaXL, Side-Stick — or look up ANY plane worldwide..."
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
            />
          </div>
          <button
            type="submit"
            disabled={!searchText.trim() || liveLoading}
            className="h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {liveLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <Compass className="w-4 h-4" />
                <span>Live Lookup Any Plane / Airline</span>
              </>
            )}
          </button>
        </form>

        {liveError && (
          <p className="mt-3 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            {liveError}
          </p>
        )}

        {/* Live Lookup Result Card */}
        {liveResult && (
          <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/50 p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white">
              <RealTimePlanePhoto
                wikipediaTitle={liveResult.wikipediaTitle}
                query={liveResult.name}
                alt={liveResult.name}
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-sky-700 font-semibold">
                    {liveResult.subtitle} · {liveResult.status}
                  </p>
                  <h2 className="text-xl font-bold text-slate-900">{liveResult.name}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenIn3D(liveResult.hangarModelId)}
                    className="h-9 px-3.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span>View in 3D</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiveResult(null)}
                    className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{liveResult.summaryForKids}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-slate-200 rounded-xl p-3">
                <div>
                  <span className="text-slate-500 block">Engines</span>
                  <span className="font-semibold text-slate-900">{liveResult.engineModels}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Performance / Fleet</span>
                  <span className="font-semibold text-slate-900 font-mono tabular-nums">
                    {liveResult.thrustAndSpeed}
                  </span>
                </div>
                {liveResult.cockpitAndControls && (
                  <div className="sm:col-span-2 pt-2 border-t border-slate-100">
                    <span className="text-slate-500 block">Cockpit &amp; Flight Controls</span>
                    <span className="font-medium text-slate-800">
                      {liveResult.cockpitAndControls}
                    </span>
                  </div>
                )}
              </div>
              <ul className="space-y-1 text-xs text-slate-700">
                {liveResult.historicalFacts?.map((f, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono font-semibold text-sky-700">0{i + 1}.</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 1: ALL AIRCRAFT (FIGHTERS, BOEING, AIRBUS, CARGO, SUPERSONIC) */}
      {atlasSection === "aircraft" ? (
        <div className="space-y-6">
          {/* Category & Era Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
              {FLEET_CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setCategoryFilter(tab.id);
                    if (tab.id !== "All") {
                      const firstInCategory = COMMERCIAL_AIRCRAFT.find(
                        (p) => p.fleetCategory === tab.id
                      );
                      if (firstInCategory) {
                        selectAircraftAndReset(firstInCategory);
                      }
                    }
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    categoryFilter === tab.id
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start md:self-auto">
              {(["All", "In Service", "Historic"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setStatusFilter(st);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    statusFilter === st
                      ? "bg-sky-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {st === "All" ? "All Eras" : st}
                </button>
              ))}
            </div>
          </div>

          {/* PICTURE-BASED SPOTLIGHT: MULTI-PHOTO FEATURE LAB + COCKPIT ENGINEERING */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-7 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Left: Picture-Based Real-Time Feature Viewer */}
              <div className="lg:col-span-5 space-y-4">
                {/* Main Feature Photograph */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                  {selectedGalleryPhoto ? (
                    <RealTimePlanePhoto
                      directProxyUrl={selectedGalleryPhoto.proxyUrl}
                      alt={selectedGalleryPhoto.caption || selectedAircraft.model}
                    />
                  ) : (
                    <RealTimePlanePhoto
                      key={`${selectedAircraft.id}-${activePhotoTab}`}
                      wikipediaTitle={currentHero.wikiTitle}
                      query={currentHero.query}
                      alt={`${selectedAircraft.model} - ${currentHero.label}`}
                    />
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-4 pt-10 text-white">
                    <p className="text-[11px] font-semibold text-sky-300">
                      {selectedGalleryPhoto ? "Live Wikimedia Feature Photo" : currentHero.label}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-100 mt-0.5 line-clamp-2">
                      {selectedGalleryPhoto
                        ? selectedGalleryPhoto.caption
                        : currentHero.caption}
                    </p>
                  </div>
                </div>

                {/* 4-Photo Visual Feature Grid (Exterior / Cockpit / Engine / Signature Feature) */}
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Camera className="w-3.5 h-3.5 text-sky-700" />
                      <span>Tap Any Real-Time Feature Photo</span>
                    </span>
                    <span className="text-[11px] text-slate-500">4 Live Angles</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                    {(
                      [
                        {
                          key: "exterior" as const,
                          title: "Airframe Exterior",
                          wiki: selectedAircraft.wikipediaTitle,
                          q: selectedAircraft.model,
                        },
                        {
                          key: "cockpit" as const,
                          title: "Cockpit Controls",
                          q: selectedAircraft.cockpitSpec.photoQuery,
                        },
                        {
                          key: "engine" as const,
                          title: "Jet Engine",
                          q: selectedAircraft.engineSpec.photoQuery,
                        },
                        {
                          key: "signature" as const,
                          title: selectedAircraft.signatureFeature.title,
                          q: selectedAircraft.signatureFeature.photoQuery,
                        },
                      ] as Array<{
                        key: FeaturePhotoTab;
                        title: string;
                        wiki?: string;
                        q: string;
                      }>
                    ).map((card) => {
                      const isSelected = !selectedGalleryPhoto && activePhotoTab === card.key;
                      return (
                        <button
                          key={`${selectedAircraft.id}-${card.key}`}
                          type="button"
                          onClick={() => {
                            soundFX.playClick();
                            setSelectedGalleryPhoto(null);
                            setActivePhotoTab(card.key);
                          }}
                          className={`group text-left rounded-xl overflow-hidden border bg-white transition-all cursor-pointer ${
                            isSelected
                              ? "border-sky-600 ring-2 ring-sky-600/20"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                            <RealTimePlanePhoto
                              wikipediaTitle={card.wiki}
                              query={card.q}
                              alt={`${selectedAircraft.model} ${card.title}`}
                            />
                          </div>
                          <div className="px-2.5 py-1.5">
                            <p className="text-[11px] font-semibold text-slate-800 truncate">
                              {card.title}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Extra Wikimedia Commons Strip */}
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-slate-700">
                      More Real-Time Photos ({currentHero.label})
                    </span>
                    {galleryLoading && <span>Loading...</span>}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {gallery.slice(0, 3).map((photo, idx) => {
                      const activeG = selectedGalleryPhoto?.proxyUrl === photo.proxyUrl;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            soundFX.playClick();
                            setSelectedGalleryPhoto(photo);
                          }}
                          className={`aspect-[4/3] rounded-lg overflow-hidden border bg-slate-100 cursor-pointer transition-all ${
                            activeG
                              ? "border-orange-500 ring-2 ring-orange-500/25"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                          title={photo.caption}
                        >
                          <RealTimePlanePhoto
                            directProxyUrl={photo.proxyUrl}
                            alt={photo.caption || selectedAircraft.model}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Complete Airframe, Cockpit Engineering & Engine Specs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-sky-700">
                        {selectedAircraft.fleetCategory}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedAircraft.manufacturer}</span>
                      <span aria-hidden="true">·</span>
                      <span>{selectedAircraft.status}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {selectedAircraft.productionYears}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
                      {selectedAircraft.model}
                    </h2>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {selectedAircraft.nickname} · {selectedAircraft.signatureFeature.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      onOpenIn3D(selectedAircraft.hangarModelId);
                    }}
                    className="h-10 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Box className="w-4 h-4" />
                    <span>Inspect 3D Airframe</span>
                  </button>
                </div>

                <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                  {selectedAircraft.kidSummary}
                </p>

                {/* Airframe Specs Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">First Flight</p>
                    <p className="text-sm font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                      {selectedAircraft.firstFlight}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Speed</p>
                    <p className="text-sm font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                      {selectedAircraft.cruiseMach}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Max Range</p>
                    <p className="text-sm font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                      {selectedAircraft.maxRange}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Crew / Capacity</p>
                    <p className="text-sm font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                      {selectedAircraft.passengerCapacity}
                    </p>
                  </div>
                </div>

                {/* INTERACTIVE COCKPIT DESIGN & CONTROL ENGINEERING */}
                <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Sliders className="w-4 h-4 text-sky-700" />
                      <span>Cockpit Design &amp; Control Engineering</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedGalleryPhoto(null);
                        setActivePhotoTab("cockpit");
                      }}
                      className="text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Show Cockpit Photo →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs bg-white border border-sky-100 rounded-xl p-3">
                    <div>
                      <span className="text-slate-500 block">Flight Control Architecture</span>
                      <span className="font-semibold text-slate-900">
                        {selectedAircraft.cockpitSpec.flightControlSystem}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Cockpit Crew</span>
                      <span className="font-semibold text-slate-900">
                        {selectedAircraft.cockpitSpec.crewSize}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Displays &amp; Avionics</span>
                      <span className="font-semibold text-slate-900">
                        {selectedAircraft.cockpitSpec.displayTech}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Control Selector */}
                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-2">
                      Tap a cockpit control to see how engineers built it:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {selectedAircraft.cockpitSpec.controls.map((ctrl, idx) => {
                        const isPicked = idx === selectedControlIdx;
                        return (
                          <button
                            key={ctrl.controlName}
                            type="button"
                            onClick={() => {
                              soundFX.playClick();
                              setSelectedControlIdx(idx);
                            }}
                            className={`text-left px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                              isPicked
                                ? "bg-slate-900 text-white border-slate-900"
                                : "bg-white text-slate-800 border-slate-200 hover:border-sky-400"
                            }`}
                          >
                            {ctrl.controlName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {activeControl && (
                    <div className="rounded-xl bg-white border border-sky-200/80 p-3.5 space-y-2 text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900">
                        <Wrench className="w-3.5 h-3.5 text-orange-600" />
                        <span>{activeControl.controlName}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        <strong className="text-slate-900">How It&apos;s Engineered: </strong>
                        {activeControl.howEngineered}
                      </p>
                      <p className="text-slate-700 leading-relaxed pt-1.5 border-t border-slate-100">
                        <strong className="text-sky-800">What It Moves on the Plane: </strong>
                        {activeControl.whatItMoves}
                      </p>
                    </div>
                  )}
                </div>

                {/* Engine Specifications Panel */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Gauge className="w-4 h-4 text-sky-700" />
                      <span>Engine Specifications</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedGalleryPhoto(null);
                        setActivePhotoTab("engine");
                      }}
                      className="text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Show Engine Photo →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-500 block">Engine Models</span>
                      <span className="font-semibold text-slate-900">
                        {selectedAircraft.engineSpec.models.join(" / ")}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Configuration</span>
                      <span className="font-semibold text-slate-900">
                        {selectedAircraft.engineSpec.configuration}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Thrust / Power Per Engine</span>
                      <span className="font-semibold font-mono tabular-nums text-orange-700">
                        {selectedAircraft.engineSpec.thrustPerEngine}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Bypass Ratio &amp; Fan Width</span>
                      <span className="font-semibold font-mono tabular-nums text-sky-800">
                        {selectedAircraft.engineSpec.bypassRatio} ·{" "}
                        {selectedAircraft.engineSpec.fanDiameter}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed pt-2 border-t border-slate-200/70">
                    <strong className="text-slate-900">How These Engines Work: </strong>
                    {selectedAircraft.engineSpec.howEngineWorks}
                  </p>
                </div>

                {/* Historical Facts + Famous Operators */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 mb-2">
                      Fun Historical Facts
                    </h3>
                    <ul className="space-y-1.5">
                      {selectedAircraft.historicalFacts.map((fact, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-slate-700 flex gap-2 leading-relaxed"
                        >
                          <span className="font-mono font-semibold text-sky-700">0{idx + 1}.</span>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-900 mb-2">
                      Famous Airlines / Operators
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedAircraft.notableAirlines.map((airlineName) => (
                        <button
                          key={airlineName}
                          type="button"
                          onClick={() => {
                            const match = COMMERCIAL_AIRLINES.find((a) =>
                              a.name
                                .toLowerCase()
                                .includes(airlineName.toLowerCase().split(" ")[0])
                            );
                            if (match) {
                              soundFX.playClick();
                              setSelectedAirline(match);
                              setAtlasSection("airlines");
                            } else {
                              setSearchText(airlineName);
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-50 border border-slate-200 text-xs font-medium text-slate-800 cursor-pointer"
                        >
                          {airlineName}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All Aircraft Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAircraft.map((plane) => {
              const active = selectedAircraft.id === plane.id;
              return (
                <button
                  key={plane.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    selectAircraftAndReset(plane);
                    window.scrollTo({ top: 180, behavior: "smooth" });
                  }}
                  className={`text-left rounded-2xl border overflow-hidden bg-white transition-all cursor-pointer flex flex-col ${
                    active
                      ? "border-sky-600 ring-2 ring-sky-600/20"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <RealTimePlanePhoto
                      wikipediaTitle={plane.wikipediaTitle}
                      query={plane.model}
                      alt={plane.model}
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-sky-700">{plane.fleetCategory}</span>
                        <span className="font-mono tabular-nums">{plane.firstFlight}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{plane.model}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {plane.cockpitSpec.flightControlSystem} ·{" "}
                        {plane.engineSpec.thrustPerEngine}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{plane.status}</span>
                      <span className="font-semibold text-sky-700">
                        Cockpit, Engine &amp; Photos →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* SECTION 2: WORLD COMMERCIAL AIRLINES (PAST & PRESENT) */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
              {(["All", "Active", "Historic / Merged"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setAirlineStatusFilter(st);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    airlineStatusFilter === st
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {st === "All" ? "All Airlines" : st}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
              {[
                "All",
                "North America",
                "Europe",
                "Middle East",
                "Asia-Pacific",
                "Latin America",
                "Africa",
              ].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setRegionFilter(reg);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    regionFilter === reg
                      ? "bg-sky-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Active Airline Spotlight */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <RealTimePlanePhoto
                wikipediaTitle={selectedAirline.wikipediaTitle}
                query={`${selectedAirline.name} airliner`}
                alt={`${selectedAirline.name} aircraft`}
                accentColor={selectedAirline.accentColor}
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-bold text-slate-900">
                    {selectedAirline.iataCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedAirline.country}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedAirline.status}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedAirline.yearsActive}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
                  {selectedAirline.name}
                </h2>
              </div>

              <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                {selectedAirline.kidFact}
              </p>

              <div className="text-xs text-slate-600">
                <strong className="text-slate-900">Main Hubs: </strong>
                {selectedAirline.hubs}
              </div>

              <div>
                <p className="text-xs font-bold text-slate-900 mb-2">
                  Signature Fleet (Tap any plane to inspect cockpit &amp; engines)
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedAirline.signatureFleet.map((planeLabel) => (
                    <button
                      key={planeLabel}
                      type="button"
                      onClick={() => {
                        const match = COMMERCIAL_AIRCRAFT.find(
                          (c) =>
                            planeLabel
                              .toLowerCase()
                              .includes(c.id.replace("b", "").replace("a", "a")) ||
                            c.model
                              .toLowerCase()
                              .includes(planeLabel.toLowerCase().split(" ")[1] || "")
                        );
                        if (match) {
                          soundFX.playClick();
                          selectAircraftAndReset(match);
                          setAtlasSection("aircraft");
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-sky-50 border border-slate-200 text-xs font-semibold text-slate-800 cursor-pointer"
                    >
                      {planeLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Airlines Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAirlines.map((airline) => {
              const active = selectedAirline.id === airline.id;
              return (
                <button
                  key={airline.id}
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    setSelectedAirline(airline);
                    window.scrollTo({ top: 180, behavior: "smooth" });
                  }}
                  className={`text-left rounded-2xl border overflow-hidden bg-white transition-all cursor-pointer flex flex-col ${
                    active
                      ? "border-sky-600 ring-2 ring-sky-600/20"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                    <RealTimePlanePhoto
                      wikipediaTitle={airline.wikipediaTitle}
                      query={`${airline.name} airliner`}
                      alt={`${airline.name} fleet`}
                      accentColor={airline.accentColor}
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-mono font-bold text-slate-900">
                          {airline.iataCode} · {airline.country}
                        </span>
                        <span className="font-mono tabular-nums">{airline.yearsActive}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-1">{airline.name}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{airline.kidFact}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{airline.status}</span>
                      <span className="font-semibold text-sky-700">View Fleet →</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

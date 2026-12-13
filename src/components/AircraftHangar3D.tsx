import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { ChevronDown, ChevronUp, RotateCcw, Volume2, VolumeX, Play, Pause } from "lucide-react";
import {
  AIRCRAFT_CATALOG,
  AircraftModelId,
  AircraftPartId,
} from "../data/aircraftCatalog";
import { buildProceduralAircraft, BuiltAircraft } from "../three/aircraftBuilder";
import { soundFX } from "../utils/soundEffects";

type CameraPreset = "hero" | "top" | "cockpit" | "side";

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number]; label: string }> = {
  hero: { pos: [6.2, 3.2, 6.8], target: [0, 0.2, 0], label: "3/4 Hero" },
  top: { pos: [0.01, 9.2, 0.5], target: [0, 0, 0], label: "Top Wing" },
  cockpit: { pos: [2.2, 1.75, 4.4], target: [0, 0.3, 1.0], label: "Cockpit" },
  side: { pos: [8.4, 1.4, 0.1], target: [0, 0.2, 0], label: "Side Profile" },
};

// Module-scope reusable math objects (Zero GC inside render loop)
const _tmpVec = new THREE.Vector3();
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();

function createRunwayTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#DCE6F2";
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle architectural hangar grid
  ctx.strokeStyle = "rgba(15, 23, 42, 0.06)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 1024; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // Runway center markings
  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  for (let y = 80; y < 960; y += 140) {
    ctx.fillRect(498, y, 28, 76);
  }

  // Turntable circle
  ctx.strokeStyle = "rgba(2, 132, 199, 0.35)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(512, 512, 340, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, "rgba(15, 23, 42, 0.42)");
  grad.addColorStop(0.55, "rgba(15, 23, 42, 0.16)");
  grad.addColorStop(1, "rgba(15, 23, 42, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface AircraftHangar3DProps {
  selectedModelId: AircraftModelId;
  onSelectModel: (id: AircraftModelId) => void;
  onUnlockDiscovered?: (id: AircraftModelId) => void;
}

export default function AircraftHangar3D({
  selectedModelId,
  onSelectModel,
  onUnlockDiscovered,
}: AircraftHangar3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const spec = AIRCRAFT_CATALOG.find((a) => a.id === selectedModelId) ?? AIRCRAFT_CATALOG[0];

  const [liveryIndex, setLiveryIndex] = useState(0);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [enginesRunning, setEnginesRunning] = useState(true);
  const [selectedPart, setSelectedPart] = useState<AircraftPartId | null>("wings");
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [muted, setMuted] = useState(soundFX.muted);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("hero");
  const [webglError, setWebglError] = useState(false);

  // Refs read by Three.js render loop without tearing down WebGL context
  const explodeTargetRef = useRef(0);
  const enginesRunningRef = useRef(true);
  const selectedPartRef = useRef<AircraftPartId | null>("wings");
  const cameraTransitionRef = useRef<{ active: boolean; preset: CameraPreset }>({
    active: false,
    preset: "hero",
  });
  const onPartClickedRef = useRef<(p: AircraftPartId) => void>(() => {});
  const aircraftHolderRef = useRef<THREE.Group | null>(null);
  const builtRef = useRef<BuiltAircraft | null>(null);
  const isSoftwareGlRef = useRef(false);

  useEffect(() => {
    setLiveryIndex(0);
    setExplodeAmount(0);
    explodeTargetRef.current = 0;
    setSelectedPart("wings");
    selectedPartRef.current = "wings";
    onUnlockDiscovered?.(selectedModelId);
  }, [selectedModelId, onUnlockDiscovered]);

  useEffect(() => {
    explodeTargetRef.current = explodeAmount;
  }, [explodeAmount]);

  useEffect(() => {
    enginesRunningRef.current = enginesRunning;
  }, [enginesRunning]);

  useEffect(() => {
    selectedPartRef.current = selectedPart;
  }, [selectedPart]);

  onPartClickedRef.current = (partId: AircraftPartId) => {
    soundFX.playClick();
    setSelectedPart(partId);
    setDockCollapsed(false);
  };

  // Initialize Three.js Studio Scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement("canvas").getContext("webgl2");
        if (!probe) return true;
        const ext = probe.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();
    isSoftwareGlRef.current = isSoftwareGl;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 1000;
    const height = container.clientHeight || 620;
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#E8F1FA");
    scene.fog = new THREE.Fog("#E8F1FA", 20, 58);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    camera.position.set(6.2, 3.2, 6.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.target.set(0, 0.2, 0);

    controls.addEventListener("start", () => {
      cameraTransitionRef.current.active = false;
    });

    // Warm/cool 3-point studio lighting rig
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x94a3b8, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.85);
    keyLight.position.set(7, 11, 8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.9);
    rimLight.position.set(-7, 5, -8);
    scene.add(rimLight);

    // Hangar Apron Floor & Grounding Contact Shadow
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const runwayTex = createRunwayTexture(maxAniso);
    const floorGeo = new THREE.CircleGeometry(28, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      map: runwayTex,
      roughness: 0.82,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.2;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowTex = createContactShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.5, 7.5),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.18;
    scene.add(contactShadow);

    const holder = new THREE.Group();
    scene.add(holder);
    aircraftHolderRef.current = holder;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for clickable aircraft parts
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6 || !builtRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(builtRef.current.clickableMeshes, false);
      if (hits.length > 0) {
        const partId = hits[0].object.userData.partId as AircraftPartId | undefined;
        if (partId) {
          onPartClickedRef.current(partId);
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1000;
      const h = container.clientHeight || 620;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let currentExplode = 0;
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const built = builtRef.current;
      if (built) {
        currentExplode = THREE.MathUtils.damp(
          currentExplode,
          explodeTargetRef.current,
          7.5,
          delta
        );

        (Object.keys(built.parts) as AircraftPartId[]).forEach((pid) => {
          _tmpVec.copy(built.explodeOffsets[pid]).multiplyScalar(currentExplode);
          built.parts[pid].position.copy(_tmpVec);
        });

        if (enginesRunningRef.current) {
          built.spinners.forEach((s) => {
            s.rotation.z += delta * 22;
          });
          built.afterburners.forEach((a, idx) => {
            const pulse = 0.85 + Math.sin(elapsed * 18 + idx) * 0.18;
            a.scale.set(1, pulse, 1);
            a.visible = true;
          });
          built.root.position.y = Math.sin(elapsed * 1.4) * 0.06;
          built.root.rotation.z = Math.sin(elapsed * 0.9) * 0.025;
        } else {
          built.afterburners.forEach((a) => {
            a.visible = false;
          });
          built.root.position.y = THREE.MathUtils.damp(built.root.position.y, 0, 6, delta);
          built.root.rotation.z = THREE.MathUtils.damp(built.root.rotation.z, 0, 6, delta);
        }
      }

      if (cameraTransitionRef.current.active) {
        const preset = CAMERA_PRESETS[cameraTransitionRef.current.preset];
        _camGoalPos.set(...preset.pos);
        _camGoalTarget.set(...preset.target);
        camera.position.lerp(_camGoalPos, 1 - Math.exp(-6.5 * delta));
        controls.target.lerp(_camGoalTarget, 1 - Math.exp(-6.5 * delta));
        if (camera.position.distanceTo(_camGoalPos) < 0.04) {
          cameraTransitionRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
      builtRef.current?.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      runwayTex.dispose();
      shadowTex.dispose();
      contactShadow.geometry.dispose();
      (contactShadow.material as THREE.Material).dispose();
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  // Swap 3D aircraft model or livery without destroying renderer
  useEffect(() => {
    const holder = aircraftHolderRef.current;
    if (!holder) return;

    if (builtRef.current) {
      holder.remove(builtRef.current.root);
      builtRef.current.dispose();
      builtRef.current = null;
    }

    const livery = spec.liveryOptions[liveryIndex] ?? spec.liveryOptions[0];
    const nextBuilt = buildProceduralAircraft(
      spec.id,
      livery.primary,
      livery.accent,
      isSoftwareGlRef.current
    );
    builtRef.current = nextBuilt;
    holder.add(nextBuilt.root);
  }, [spec, liveryIndex]);

  const handleCameraPreset = (preset: CameraPreset) => {
    soundFX.playClick();
    setCameraPreset(preset);
    cameraTransitionRef.current = { active: true, preset };
  };

  const partGuide = selectedPart ? spec.parts[selectedPart] : spec.parts.wings;

  return (
    <section className="relative w-full h-[calc(100vh-72px)] min-h-[580px] overflow-hidden bg-[#E8F1FA]">
      {/* Dedicated WebGL Mount Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Interactive 3D model of ${spec.name}`}
      />

      {webglError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#E8F1FA] p-6 text-center">
          <img
            src={spec.sampleImage || "/src/assets/images/hero_hangar_poster_1796276703482.jpg"}
            alt={spec.name}
            referrerPolicy="no-referrer"
            className="w-full max-w-lg rounded-2xl object-cover shadow-sm border border-slate-200 mb-4"
          />
          <h3 className="text-xl font-bold text-slate-900">{spec.name}</h3>
          <p className="text-sm text-slate-600 max-w-md mt-1">{spec.kidSummary}</p>
        </div>
      )}

      {/* Minimal Top-Left Title & Spec Header (Unobstructed 3D Center) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4 z-10">
        <div className="pointer-events-auto bg-white/95 border border-slate-200/90 rounded-xl px-4 py-3 shadow-sm max-w-lg">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span>{spec.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{spec.firstFlight}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{spec.topSpeedLabel}</span>
          </div>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 mt-0.5 leading-tight">
            {spec.name}
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-700 mt-1.5 pt-1.5 border-t border-slate-100">
            <span>
              <strong className="text-slate-900">Engine:</strong> {spec.engineModel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-sky-700 font-semibold">
              {spec.engineThrust}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Drag to spin, scroll to zoom, or click any plane part to inspect how it flies.
          </p>
        </div>

        {/* Sound mute control */}
        <button
          type="button"
          onClick={() => {
            soundFX.muted = !muted;
            setMuted(soundFX.muted);
          }}
          className="pointer-events-auto h-10 px-3 rounded-xl bg-white/95 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-semibold flex items-center gap-2 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span>{muted ? "Sound Off" : "Sound On"}</span>
        </button>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div
        className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(960px,95vw)] z-10 transition-transform duration-200 ${
          dockCollapsed ? "translate-y-[calc(100%-36px)]" : "translate-y-0"
        }`}
      >
        <div className="flex justify-center mb-1.5">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setDockCollapsed((prev) => !prev);
            }}
            className="h-8 px-4 rounded-t-xl bg-white/95 border border-b-0 border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Show Hangar Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hide Controls</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-white/95 border border-slate-200 rounded-2xl shadow-lg p-4 space-y-3">
          {/* Row 1: Aircraft Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
              {AIRCRAFT_CATALOG.map((plane) => {
                const active = plane.id === spec.id;
                return (
                  <button
                    key={plane.id}
                    type="button"
                    onClick={() => {
                      soundFX.playClick();
                      onSelectModel(plane.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {plane.nickname}
                  </button>
                );
              })}
            </div>

            {/* Camera Views */}
            <div className="flex items-center gap-1.5">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCameraPreset(key)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    cameraPreset === key
                      ? "bg-sky-600 text-white border-sky-600"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Exploded Slider, Paint Swatches, Prop Toggle + Part Discovery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5 flex flex-wrap items-center gap-4">
              {/* Exploded View Slider */}
              <div className="flex-1 min-w-[165px]">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Exploded Blueprint</span>
                  <span className="font-mono tabular-nums text-sky-700">
                    {Math.round(explodeAmount * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeAmount}
                  onChange={(e) => setExplodeAmount(parseFloat(e.target.value))}
                  aria-label="Exploded blueprint view"
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              {/* Engine Spin Toggle */}
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setEnginesRunning((v) => !v);
                }}
                className={`h-9 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 border whitespace-nowrap shrink-0 cursor-pointer ${
                  enginesRunning
                    ? "bg-orange-600 text-white border-orange-600"
                    : "bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                {enginesRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{enginesRunning ? "Engines On" : "Engines Off"}</span>
              </button>

              {/* Livery Swatches */}
              <div className="flex items-center gap-1.5" aria-label="Paint livery options">
                {spec.liveryOptions.map((liv, idx) => (
                  <button
                    key={liv.name}
                    type="button"
                    title={liv.name}
                    onClick={() => {
                      soundFX.playClick();
                      setLiveryIndex(idx);
                    }}
                    className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-transform ${
                      liveryIndex === idx ? "border-slate-900 scale-105" : "border-slate-200"
                    }`}
                    style={{ backgroundColor: liv.primary }}
                  >
                    <span
                      className="w-3 h-3 rounded-sm"
                      style={{ backgroundColor: liv.accent }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Inspected Part Fact Readout */}
            <div className="lg:col-span-7 flex items-start justify-between gap-3 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2.5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-sky-700">{partGuide.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{partGuide.role}</span>
                </div>
                <p className="text-xs md:text-sm text-slate-800 mt-0.5 leading-snug">
                  {partGuide.kidFact}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  setExplodeAmount(0);
                  handleCameraPreset("hero");
                }}
                title="Reset view"
                className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 text-xs font-medium flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { AircraftModelId } from "./aircraftCatalog";

export interface EngineSpec {
  models: string[];
  configuration: string;
  engineCount: number;
  thrustPerEngine: string;
  bypassRatio: string;
  fanDiameter: string;
  howEngineWorks: string;
  photoQuery: string;
}

export interface CockpitControlDetail {
  controlName: string;
  howEngineered: string;
  whatItMoves: string;
}

export interface CockpitSpec {
  flightControlSystem: string;
  crewSize: string;
  displayTech: string;
  photoQuery: string;
  controls: CockpitControlDetail[];
}

export interface VisualFeatureSpotlight {
  title: string;
  caption: string;
  photoQuery: string;
}

export type FleetCategory =
  | "Fighter Jet"
  | "Boeing Commercial"
  | "Airbus Commercial"
  | "Cargo Giant"
  | "Supersonic";

export interface CommercialAircraft {
  id: string;
  manufacturer: string;
  fleetCategory: FleetCategory;
  model: string;
  nickname: string;
  status: "In Service" | "Retired / Historic" | "Cargo / Limited Service";
  firstFlight: string;
  productionYears: string;
  wikipediaTitle: string;
  cruiseMach: string;
  maxRange: string;
  passengerCapacity: string;
  wingspan: string;
  length: string;
  hangarModelId: AircraftModelId;
  kidSummary: string;
  historicalFacts: string[];
  notableAirlines: string[];
  engineSpec: EngineSpec;
  cockpitSpec: CockpitSpec;
  signatureFeature: VisualFeatureSpotlight;
}

export interface CommercialAirline {
  id: string;
  name: string;
  iataCode: string;
  country: string;
  region: "North America" | "Europe" | "Middle East" | "Asia-Pacific" | "Latin America" | "Africa";
  status: "Active" | "Historic / Merged";
  yearsActive: string;
  hubs: string;
  wikipediaTitle: string;
  signatureFleet: string[];
  kidFact: string;
  accentColor: string;
}

export const COMMERCIAL_AIRCRAFT: CommercialAircraft[] = [
  // ================= FIGHTER JETS =================
  {
    id: "f22",
    manufacturer: "Lockheed Martin / Boeing",
    fleetCategory: "Fighter Jet",
    model: "F-22 Raptor",
    nickname: "Stealth Sky King",
    status: "In Service",
    firstFlight: "1997",
    productionYears: "1996–2011",
    wikipediaTitle: "Lockheed_Martin_F-22_Raptor",
    cruiseMach: "Mach 2.25",
    maxRange: "2,960 km (1,840 mi)",
    passengerCapacity: "1 Pilot",
    wingspan: "13.56 m (44.5 ft)",
    length: "18.92 m (62.1 ft)",
    hangarModelId: "fighter",
    kidSummary:
      "The world's premier stealth air-dominance fighter—able to cruise supersonic without afterburners and perform impossible mid-air flips using tilting jet nozzles.",
    historicalFacts: [
      "Its canopy is coated with a microscopic layer of gold-tinted metal so enemy radar bounces off instead of hitting the pilot's helmet.",
      "Can 'supercruise' at Mach 1.82 without lighting fuel-guzzling afterburners.",
      "Every missile bay door opens and closes in under one second so the jet stays invisible to radar.",
    ],
    notableAirlines: ["U.S. Air Force"],
    engineSpec: {
      models: ["Pratt & Whitney F119-PW-100"],
      configuration: "2 × Thrust-Vectoring Afterburning Turbofan",
      engineCount: 2,
      thrustPerEngine: "156 kN (35,000 lbf w/ Afterburner)",
      bypassRatio: "0.3:1",
      fanDiameter: "1.17 m (46 in)",
      howEngineWorks:
        "Flat rectangular exhaust nozzles pivot 20 degrees up and down, letting raw jet blast steer the airplane even when the wings are stalled!",
      photoQuery: "F-22 Raptor thrust vectoring nozzle",
    },
    cockpitSpec: {
      flightControlSystem: "Digital Triple-Redundant Fly-by-Wire HOTAS",
      crewSize: "1 Pilot (Zero-Zero Ejection Seat)",
      displayTech: "6 Color Liquid-Crystal MFDs + Wide-Angle HUD",
      photoQuery: "F-22 Raptor cockpit",
      controls: [
        {
          controlName: "Pressure-Sensing Side-Stick",
          howEngineered:
            "Mounted on the right armrest; instead of swinging wide, sensors measure tiny hand pressure (barely moving 6 mm) so the pilot stays accurate under 9G turns.",
          whatItMoves: "Elevons, twin rudders, and thrust-vectoring nozzles via flight computer",
        },
        {
          controlName: "Split Twin HOTAS Throttles",
          howEngineered:
            "Left-hand twin levers pack 15+ radar, radio, and speedbrake switches right under the thumb so the pilot never lets go in combat.",
          whatItMoves: "Both F119 engine fuel flow, afterburner gates, and vectoring schedule",
        },
        {
          controlName: "Wide-Angle Heads-Up Display (HUD)",
          howEngineered:
            "Projects green laser-sharp speed, altitude, and horizon bars onto angled glass directly in front of the pilot's eyes.",
          whatItMoves: "Optical combiner glass — zero head-down eye motion needed",
        },
        {
          controlName: "ACES II Ejection Handle",
          howEngineered:
            "Yellow-and-black pull loop between the knees fires canopy glass away and rockets the seat safely even at 0 speed on the runway.",
          whatItMoves: "Emergency escape rocket catapult & parachute sequence",
        },
      ],
    },
    signatureFeature: {
      title: "2D Thrust-Vectoring Exhaust Paddles",
      caption: "Rectangular nozzles shield hot engine glow from heat-seeking sensors and tilt up/down for extreme acrobatics.",
      photoQuery: "F-22 Raptor exhaust",
    },
  },
  {
    id: "f16",
    manufacturer: "General Dynamics / Lockheed Martin",
    fleetCategory: "Fighter Jet",
    model: "F-16 Fighting Falcon",
    nickname: "Viper Bubble-Canopy",
    status: "In Service",
    firstFlight: "1974",
    productionYears: "1973–Present",
    wikipediaTitle: "General_Dynamics_F-16_Fighting_Falcon",
    cruiseMach: "Mach 2.05",
    maxRange: "4,220 km (ferry)",
    passengerCapacity: "1 or 2 Pilots",
    wingspan: "9.96 m (32.7 ft)",
    length: "15.06 m (49.4 ft)",
    hangarModelId: "fighter",
    kidSummary:
      "Nicknamed 'Viper' by pilots, the agile F-16 was the first fighter jet engineered to be naturally unstable—computer chips make 1,000 tiny adjustments every second!",
    historicalFacts: [
      "The pilot seat tilts backward 30 degrees (like a racecar!) to help blood stay in the pilot's brain during intense 9G turns.",
      "Its frameless bubble canopy gives a completely clear 360-degree sky view with zero metal bows above the pilot.",
      "Over 4,600 F-16s have been built for 25+ air forces worldwide, including the U.S. Air Force Thunderbirds.",
    ],
    notableAirlines: ["U.S. Air Force Thunderbirds", "NATO Air Forces"],
    engineSpec: {
      models: ["Pratt & Whitney F100-PW-229", "GE F110-GE-129"],
      configuration: "1 × Afterburning Low-Bypass Turbofan",
      engineCount: 1,
      thrustPerEngine: "131 kN (29,500 lbf)",
      bypassRatio: "0.76:1",
      fanDiameter: "1.18 m (46.5 in)",
      howEngineWorks:
        "A giant smiling air intake under the belly feeds a single roaring turbofan capable of pushing the jet straight upward like a rocket!",
      photoQuery: "F-16 Fighting Falcon jet",
    },
    cockpitSpec: {
      flightControlSystem: "Quad-Redundant Analog/Digital Fly-by-Wire",
      crewSize: "1 Pilot (30° Reclined Seat)",
      displayTech: "Wide-Angle HUD + Dual Multifunction Displays",
      photoQuery: "F-16 cockpit",
      controls: [
        {
          controlName: "Force-Sensing Side-Stick",
          howEngineered:
            "First fighter jet to move the control stick off the floor to the right side console, wired to strain-gauge sensors instead of metal rods.",
          whatItMoves: "Wing flaperons and all-moving tail stabilators",
        },
        {
          controlName: "Single Curved-Track Throttle",
          howEngineered:
            "Slides forward smoothly on a curved rail with a lift-gate finger latch to ignite the afterburner stage.",
          whatItMoves: "Main fuel controller & afterburner nozzle petals",
        },
        {
          controlName: "30° Reclined Ejection Seat",
          howEngineered:
            "Tilted back 30 degrees with raised heel rests so high-G forces push through the pilot's chest instead of draining blood from the head.",
          whatItMoves: "Pilot posture & emergency rocket escape",
        },
        {
          controlName: "4-Way Trim & Dogfight Switch",
          howEngineered:
            "Thumb hat on the stick trims wing balance instantly while the throttle toggle switches radar modes in milliseconds.",
          whatItMoves: "Flight computer trim & HUD symbology",
        },
      ],
    },
    signatureFeature: {
      title: "Frameless 360° Bubble Canopy",
      caption: "Single-piece polycarbonate dome lifts upward with zero overhead metal bars blocking the sky.",
      photoQuery: "F-16 Fighting Falcon canopy",
    },
  },
  {
    id: "f35",
    manufacturer: "Lockheed Martin",
    fleetCategory: "Fighter Jet",
    model: "F-35 Lightning II",
    nickname: "Hover & Touchscreen Jet",
    status: "In Service",
    firstFlight: "2006",
    productionYears: "2006–Present",
    wikipediaTitle: "Lockheed_Martin_F-35_Lightning_II",
    cruiseMach: "Mach 1.6",
    maxRange: "2,200 km (1,370 mi)",
    passengerCapacity: "1 Pilot",
    wingspan: "10.7 m (35 ft)",
    length: "15.7 m (51.5 ft)",
    hangarModelId: "fighter",
    kidSummary:
      "The high-tech 'flying computer' fighter! One version (F-35B) can swivel its rear jet nozzle straight downward to hover and land vertically like a helicopter.",
    historicalFacts: [
      "The F-35 has NO traditional Heads-Up Display glass—instead, its $400,000 carbon-fiber helmet projects night vision and flight data straight onto the visor!",
      "Cameras around the jet stitch a 360-degree view so the pilot can literally 'look through the floor' of the airplane.",
      "Its giant panoramic dashboard screen works like a customizable 20-inch tablet.",
    ],
    notableAirlines: ["U.S. Navy", "Royal Air Force", "JASDF"],
    engineSpec: {
      models: ["Pratt & Whitney F135-PW-100 / PW-600"],
      configuration: "1 × High-Thrust Afterburning Turbofan (+ LiftFan on B)",
      engineCount: 1,
      thrustPerEngine: "191 kN (43,000 lbf)",
      bypassRatio: "0.57:1",
      fanDiameter: "1.29 m (51 in)",
      howEngineWorks:
        "Most powerful fighter jet engine ever built; on the F-35B, a shaft drives a vertical LiftFan behind the cockpit while the rear nozzle swivels 95° down!",
      photoQuery: "F-35B Lightning II vertical landing",
    },
    cockpitSpec: {
      flightControlSystem: "Unified Digital Fly-by-Wire + Hover Mode",
      crewSize: "1 Pilot (Helmet-Mounted AR Display)",
      displayTech: "20×8 in Panoramic Touchscreen + AR Visor",
      photoQuery: "F-35 cockpit",
      controls: [
        {
          controlName: "20-Inch Panoramic Glass Touchscreen",
          howEngineered:
            "Replaces dozens of old switches with one split-screen touch display where pilots pinch, tap, and rearrange flight maps and engine gauges.",
          whatItMoves: "Avionics, fuel management, and system health pages",
        },
        {
          controlName: "Augmented Reality Pilot Helmet",
          howEngineered:
            "Custom-molded to each pilot's skull; projects airspeed, horizon, and thermal infrared video right onto the visor wherever the pilot looks.",
          whatItMoves: "Live 360° Distributed Aperture Camera view",
        },
        {
          controlName: "STOVL Hover Conversion Button",
          howEngineered:
            "One guarded cockpit button opens the top LiftFan hatch and swivels the tail exhaust downward—automatically switching stick controls to hover!",
          whatItMoves: "3-bearing swivel nozzle, roll posts & LiftFan clutch",
        },
        {
          controlName: "Voice-Command + HOTAS Stick",
          howEngineered:
            "Pilots can even speak radio frequencies aloud while steering with the right-hand side-stick and left-hand throttle.",
          whatItMoves: "Control surfaces & communications",
        },
      ],
    },
    signatureFeature: {
      title: "3-Bearing Swivel Nozzle & LiftFan",
      caption: "Three angled pipe rings rotate smoothly so the jet blasts straight downward to hover in mid-air.",
      photoQuery: "F-35B nozzle",
    },
  },
  {
    id: "f18",
    manufacturer: "Boeing",
    fleetCategory: "Fighter Jet",
    model: "F/A-18E/F Super Hornet",
    nickname: "Aircraft Carrier Legend",
    status: "In Service",
    firstFlight: "1995",
    productionYears: "1995–Present",
    wikipediaTitle: "Boeing_F/A-18E/F_Super_Hornet",
    cruiseMach: "Mach 1.8",
    maxRange: "2,346 km (1,458 mi)",
    passengerCapacity: "1 or 2 Crew",
    wingspan: "13.62 m (44.7 ft)",
    length: "18.31 m (60.1 ft)",
    hangarModelId: "fighter",
    kidSummary:
      "Built by Boeing to launch off rocking aircraft carriers by steam catapult and slam back down onto steel arrestor wires—then fold its wings neatly for parking!",
    historicalFacts: [
      "Slingshots from 0 to 240 km/h in just 2 seconds off a carrier deck!",
      "A heavy steel tailhook drops from the back to snag thick cables stretched across the ship's runway.",
      "The Blue Angels flight demonstration team flies Super Hornets wingtip-to-wingtip just 45 cm apart!",
    ],
    notableAirlines: ["U.S. Navy Blue Angels", "Royal Australian Air Force"],
    engineSpec: {
      models: ["General Electric F414-GE-400"],
      configuration: "2 × Afterburning Turbofan",
      engineCount: 2,
      thrustPerEngine: "98 kN (22,000 lbf)",
      bypassRatio: "0.25:1",
      fanDiameter: "0.89 m (35 in)",
      howEngineWorks:
        "Twin rugged F414 engines spool up to full takeoff power in under 4 seconds—crucial in case the tailhook misses a carrier wire and the pilot must go around!",
      photoQuery: "F/A-18 Super Hornet aircraft carrier",
    },
    cockpitSpec: {
      flightControlSystem: "Center-Stick Digital Fly-by-Wire",
      crewSize: "1 Pilot (E) or 2 Crew (F)",
      displayTech: "Large Area Touchscreen + 3 MFDs + HUD",
      photoQuery: "F/A-18 Super Hornet cockpit",
      controls: [
        {
          controlName: "Center-Mounted Control Stick",
          howEngineered:
            "Positioned between the pilot's knees for strong two-handed control in stormy sea landings, packed with trim and weapon switches.",
          whatItMoves: "Leading-edge flaps, ailerons, and twin angled rudders",
        },
        {
          controlName: "Wing-Fold & Tailhook Levers",
          howEngineered:
            "Dedicated mechanical-feel handles shaped like a miniature wing and hook so pilots can identify them purely by touch without looking down!",
          whatItMoves: "Hydraulic wingtip hinges & steel arresting tailhook",
        },
        {
          controlName: "Dual Throttle Quadrant",
          howEngineered:
            "Side-by-side throttles let the pilot slam both engines to max afterburner the instant the tires touch the ship deck.",
          whatItMoves: "Left and right F414 engines independently",
        },
        {
          controlName: "Launch Bar Switch",
          howEngineered:
            "Drops a heavy steel nosewheel bar into the deck catapult shuttle before takeoff; pilot holds a dashboard towel-bar handle during the 2-second launch!",
          whatItMoves: "Nose strut catapult launch bar",
        },
      ],
    },
    signatureFeature: {
      title: "Folding Carrier Wings & Tailhook",
      caption: "Outer wings fold straight up hydraulically so dozens of jets fit onto a single ship deck.",
      photoQuery: "F/A-18 Super Hornet folded wings",
    },
  },
  {
    id: "sr71",
    manufacturer: "Lockheed Skunk Works",
    fleetCategory: "Fighter Jet",
    model: "SR-71 Blackbird",
    nickname: "Mach 3.2 Titanium Arrow",
    status: "Retired / Historic",
    firstFlight: "1964",
    productionYears: "1964–1998",
    wikipediaTitle: "Lockheed_SR-71_Blackbird",
    cruiseMach: "Mach 3.32",
    maxRange: "5,400 km (3,355 mi)",
    passengerCapacity: "2 (Pilot + RSO)",
    wingspan: "16.94 m (55.6 ft)",
    length: "32.74 m (107.4 ft)",
    hangarModelId: "supersonic",
    kidSummary:
      "The fastest jet-powered airplane ever built! Flying at 85,000 feet in astronaut pressure suits, the Blackbird outran every missile ever fired at it.",
    historicalFacts: [
      "Friction with air at 3,540 km/h heated the titanium skin to 315°C—so hot the plane leaked fuel on the ground until thermal expansion sealed the gaps mid-flight!",
      "Crossed the entire United States from Los Angeles to Washington D.C. in just 64 minutes!",
      "Painted deep indigo-black to radiate intense friction heat back into the sky.",
    ],
    notableAirlines: ["NASA", "U.S. Air Force"],
    engineSpec: {
      models: ["Pratt & Whitney J58-P4 Turboramjet"],
      configuration: "2 × Variable-Cycle Turboramjet",
      engineCount: 2,
      thrustPerEngine: "151 kN (34,000 lbf)",
      bypassRatio: "0:1 (Bypass Bleed Ramjet)",
      fanDiameter: "1.32 m (52 in)",
      howEngineWorks:
        "Pointed spikes in front of each engine slid backward 66 cm as speed climbed past Mach 2, funneling shockwaves around the core like a ramjet!",
      photoQuery: "SR-71 Blackbird engine",
    },
    cockpitSpec: {
      flightControlSystem: "Triple-Redundant Stability Augmentation + Analog Stick",
      crewSize: "2 Crew in Full Space Suits",
      displayTech: "Heat-Proof Analog Steam Gauges + Astro-Tracker",
      photoQuery: "SR-71 Blackbird cockpit",
      controls: [
        {
          controlName: "Center Stick & Triple-Axis SAS",
          howEngineered:
            "Mechanical pushrods assisted by hydraulic boost and stability computers keep the long dart steady in ultra-thin 85,000 ft air.",
          whatItMoves: "Wing elevons and giant all-moving twin rudders",
        },
        {
          controlName: "Inlet Spike Position Gauges & Controls",
          howEngineered:
            "Computers slide the nose cones of both engines inward millimeter-by-millimeter; pilots monitor manual override switches in case of an 'unstart' shockwave pop.",
          whatItMoves: "Translating engine inlet cones",
        },
        {
          controlName: "Nitrogen-Pressurized Fuel Transfer",
          howEngineered:
            "6 fuel tanks shift center-of-gravity backward at Mach 3 while nitrogen gas blankets the tanks so super-hot JP-7 fuel cannot spark.",
          whatItMoves: "6 fuselage & wing fuel tanks",
        },
        {
          controlName: "Star-Tracking Navigation Periscope",
          howEngineered:
            "A robotic celestial camera behind the cockpit tracked daylight stars through quartz glass to steer without GPS!",
          whatItMoves: "Optical star-tracker turret",
        },
      ],
    },
    signatureFeature: {
      title: "Moving Shockwave Inlet Spikes",
      caption: "Pointed nose cones inside each engine slide forward and backward to tame Mach 3.2 air.",
      photoQuery: "SR-71 Blackbird inlet spike",
    },
  },
  {
    id: "p51",
    manufacturer: "North American Aviation",
    fleetCategory: "Fighter Jet",
    model: "P-51D Mustang",
    nickname: "WWII Piston Legend",
    status: "Retired / Historic",
    firstFlight: "1940",
    productionYears: "1940–1951",
    wikipediaTitle: "North_American_P-51_Mustang",
    cruiseMach: "703 km/h (437 mph)",
    maxRange: "2,655 km (1,650 mi)",
    passengerCapacity: "1 Pilot",
    wingspan: "11.28 m (37 ft)",
    length: "9.83 m (32.3 ft)",
    hangarModelId: "mustang",
    kidSummary:
      "Sleek polished aluminum powered by a roaring V-12 engine; the Mustang was designed from blueprint to prototype in just 102 days.",
    historicalFacts: [
      "The Tuskegee Airmen 'Red Tails' painted their Mustangs' tails bright crimson and earned a legendary escort record.",
      "Its belly radiator scoop uses heated engine air to actually create a tiny bit of extra jet-like push!",
      "Still races at over 800 km/h in airshows today.",
    ],
    notableAirlines: ["Airshow & Heritage Fleets"],
    engineSpec: {
      models: ["Packard V-1650-7 Merlin (12-Cylinder V-12)"],
      configuration: "1 × Supercharged Liquid-Cooled V-12",
      engineCount: 1,
      thrustPerEngine: "1,490 hp (27-Liter V-12)",
      bypassRatio: "4-Blade Constant-Speed Prop",
      fanDiameter: "3.40 m (11 ft 2 in propeller)",
      howEngineWorks:
        "Twelve giant pistons spin a 4-blade Hamilton Standard propeller while a two-stage supercharger squeezes thin high-altitude air.",
      photoQuery: "P-51 Mustang propeller engine",
    },
    cockpitSpec: {
      flightControlSystem: "Direct Steel Cables & Pushrods (Zero Computers!)",
      crewSize: "1 Pilot",
      displayTech: "Mechanical Dials, Magnetic Compass & Bubble Canopy",
      photoQuery: "P-51 Mustang cockpit",
      controls: [
        {
          controlName: "Floor-Mounted Mechanical Stick",
          howEngineered:
            "Steel cables and aluminum pushrods connect the stick directly to the wings—the pilot literally feels the wind pushing back on the surfaces!",
          whatItMoves: "Ailerons and elevators directly via muscle power",
        },
        {
          controlName: "Throttle, Prop RPM & Mixture Quadrant",
          howEngineered:
            "Three side-by-side levers on the left wall control engine power, propeller blade angle, and fuel-air richness.",
          whatItMoves: "Carburetor butterfly valve & propeller pitch governor",
        },
        {
          controlName: "3-Axis Trim Wheels",
          howEngineered:
            "Round handwheels beside the seat adjust tiny tabs on the tail and wing so the pilot doesn't get tired holding the stick on 6-hour flights.",
          whatItMoves: "Rudder, elevator, and aileron trim tabs",
        },
        {
          controlName: "Manual Radiator Scoop Flap Switch",
          howEngineered:
            "Opens or closes the belly scoop door to keep coolant temperature ideal during climbs or fast dives.",
          whatItMoves: "Belly cooling exit door",
        },
      ],
    },
    signatureFeature: {
      title: "Belly Meredith-Effect Radiator Scoop",
      caption: "Turns hot radiator exhaust into extra forward push instead of slowing the plane down.",
      photoQuery: "P-51D Mustang scoop",
    },
  },

  // ================= BOEING COMMERCIAL FAMILY =================
  {
    id: "b707",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 707",
    nickname: "Jet Age Pioneer",
    status: "Retired / Historic",
    firstFlight: "1957",
    productionYears: "1958–1979",
    wikipediaTitle: "Boeing_707",
    cruiseMach: "Mach 0.84",
    maxRange: "6,920 km (4,300 mi)",
    passengerCapacity: "140–189",
    wingspan: "44.4 m (145 ft)",
    length: "46.6 m (152 ft)",
    hangarModelId: "jumbo",
    kidSummary:
      "The sleek 4-engine jet that launched the global Jet Age, cutting ocean crossings in half and making worldwide air travel possible for families.",
    historicalFacts: [
      "Pan Am flew the first Boeing 707 transatlantic flight in 1958, shrinking a 14-hour prop trip down to 7 hours.",
      "Its 35-degree swept-back wings and podded engines under the wing set the blueprint for almost every modern airliner.",
      "Test pilot Tex Johnston famously barrel-rolled the 707 prototype upside down over Lake Washington in 1955!",
    ],
    notableAirlines: ["Pan Am", "TWA", "American Airlines", "Lufthansa", "Qantas"],
    engineSpec: {
      models: ["Pratt & Whitney JT3C", "Pratt & Whitney JT3D", "Rolls-Royce Conway"],
      configuration: "4 × Underwing Turbojet / Low-Bypass Turbofan",
      engineCount: 4,
      thrustPerEngine: "75.6 kN (17,000 lbf)",
      bypassRatio: "1.4:1 (JT3D)",
      fanDiameter: "1.35 m (53 in)",
      howEngineWorks:
        "Early JT3C engines blasted almost all air straight through the fiery core like rockets, making them super loud before JT3D added a front fan.",
      photoQuery: "Boeing 707 engine",
    },
    cockpitSpec: {
      flightControlSystem: "Cables + Aerodynamic Servo Tabs (Manual Backup)",
      crewSize: "3–4 (Captain, First Officer, Flight Engineer, Navigator)",
      displayTech: "Classic Round Analog Dials + Wall-Sized Engineer Panel",
      photoQuery: "Boeing 707 cockpit",
      controls: [
        {
          controlName: "Classic Dual Control Yokes",
          howEngineered:
            "Shaped like steering wheels on floor columns; pulling moves small 'servo tabs' on the elevators so airflow itself helps tilt the heavy tail!",
          whatItMoves: "Ailerons, spoilers, and elevator control tabs",
        },
        {
          controlName: "4 Thrust Levers + Reverse Piggyback Levers",
          howEngineered:
            "Four tall levers in the center pedestal plus 4 smaller reverse levers mounted right behind them for runway braking.",
          whatItMoves: "4 JT3D engines and clamshell thrust reversers",
        },
        {
          controlName: "Flight Engineer's Electrical & Fuel Wall",
          howEngineered:
            "A third crewmember sat sideways behind the pilots managing 100+ gauges, fuel valves, and cabin pressurization knobs by hand!",
          whatItMoves: "Wing fuel crossfeed valves & cabin air packs",
        },
        {
          controlName: "Overhead Stabilizer Trim Wheel",
          howEngineered:
            "Large notched wheels beside the pedestal spin rapidly with a classic clacking noise as pilots balance the nose up or down.",
          whatItMoves: "Entire horizontal tail angle",
        },
      ],
    },
    signatureFeature: {
      title: "35° Swept Wings & Podded Engines",
      caption: "Invented the classic formula used by modern jets today: engines slung forward on pylons beneath swept wings.",
      photoQuery: "Boeing 707 Pan Am",
    },
  },
  {
    id: "b717",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 717",
    nickname: "Island Hopper",
    status: "In Service",
    firstFlight: "1998",
    productionYears: "1998–2006",
    wikipediaTitle: "Boeing_717",
    cruiseMach: "Mach 0.77",
    maxRange: "2,645 km (1,645 mi)",
    passengerCapacity: "106–117",
    wingspan: "28.4 m (93 ft)",
    length: "37.8 m (124 ft)",
    hangarModelId: "trijet",
    kidSummary:
      "Originally designed as the MD-95, this nimble short-hop jet has twin engines mounted on its rear fuselage and a high T-tail.",
    historicalFacts: [
      "When Boeing merged with McDonnell Douglas in 1997, it renamed the MD-95 as the Boeing 717.",
      "Hawaiian Airlines relies on 717s to hop quickly between Hawaiian islands in flights as short as 25 minutes.",
      "Putting the engines behind the cabin makes the front passenger seats remarkably quiet.",
    ],
    notableAirlines: ["Delta Air Lines", "Hawaiian Airlines", "QantasLink", "TWA"],
    engineSpec: {
      models: ["Rolls-Royce BR715-A1-30", "Rolls-Royce BR715-C1-30"],
      configuration: "2 × Rear-Mounted High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "93.4 kN (21,000 lbf)",
      bypassRatio: "4.6:1",
      fanDiameter: "1.47 m (58 in)",
      howEngineWorks:
        "Compact German-British turbofans bolted to the tailcone leave the wings completely clean for quick climbs and short island runways.",
      photoQuery: "Boeing 717 Hawaiian Airlines",
    },
    cockpitSpec: {
      flightControlSystem: "Cables + Hydraulic Rudder & Digital Flight Guidance",
      crewSize: "2 Pilots",
      displayTech: "6-Screen Electronic Instrument System (Honeywell VIA)",
      photoQuery: "Boeing 717 cockpit",
      controls: [
        {
          controlName: "Dual Yoke with Mechanical Control Tabs",
          howEngineered:
            "Upgraded from the DC-9 family, the yokes give pilots direct physical feedback while twin computers manage speed and altitude.",
          whatItMoves: "Clean-wing ailerons and T-tail elevator tabs",
        },
        {
          controlName: "Twin Autothrottle Levers",
          howEngineered:
            "Electric motors inside the center console physically slide the two throttle handles forward and backward on autopilot!",
          whatItMoves: "Rear-mounted BR715 turbofans",
        },
        {
          controlName: "Overhead Eyebrow Windows",
          howEngineered:
            "Small angled windows above the main windshield help pilots spot runways during steep circling turns.",
          whatItMoves: "Wide overhead sky visibility",
        },
        {
          controlName: "Slotted Flap & Slat Dial-a-Flap",
          howEngineered:
            "Special dial lets pilots set exact takeoff flap angles (like 11° or 15°) for maximum lift on short runways.",
          whatItMoves: "Full-span wing leading slats & trailing flaps",
        },
      ],
    },
    signatureFeature: {
      title: "Rear-Fuselage Twin Turbofans",
      caption: "Engines sit behind the cabin so passengers enjoy whisper-quiet island hops.",
      photoQuery: "Boeing 717 Delta",
    },
  },
  {
    id: "b727",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 727",
    nickname: "Iconic Trijet",
    status: "Cargo / Limited Service",
    firstFlight: "1963",
    productionYears: "1962–1984",
    wikipediaTitle: "Boeing_727",
    cruiseMach: "Mach 0.84",
    maxRange: "4,450 km (2,765 mi)",
    passengerCapacity: "149–189",
    wingspan: "32.9 m (108 ft)",
    length: "46.7 m (153 ft)",
    hangarModelId: "trijet",
    kidSummary:
      "Instantly recognizable by its towering T-tail, three rear engines, and built-in rear airstair that dropped right down from the tail!",
    historicalFacts: [
      "The middle engine sits inside the tailcone and breathes through a clever S-shaped air tunnel curving down from the top.",
      "Built-in stairs under the tail let passengers walk off directly onto the tarmac at small airports.",
      "Over 1,832 Boeing 727s were built—the best-selling jetliner of the 1960s and 1970s.",
    ],
    notableAirlines: ["Eastern Air Lines", "United Airlines", "American Airlines", "TWA", "Pan Am"],
    engineSpec: {
      models: ["Pratt & Whitney JT8D-7", "Pratt & Whitney JT8D-17R"],
      configuration: "3 × Rear-Mounted Low-Bypass Turbofan (Trijet)",
      engineCount: 3,
      thrustPerEngine: "77.4 kN (17,400 lbf)",
      bypassRatio: "1.0:1",
      fanDiameter: "1.08 m (42.5 in)",
      howEngineWorks:
        "Three rugged JT8D engines—two on the sides and one buried in the tail—gave enough power to lift out of hot, high-altitude mountain airports.",
      photoQuery: "Boeing 727 S-duct",
    },
    cockpitSpec: {
      flightControlSystem: "Dual Hydraulic + Manual Reversion Cables",
      crewSize: "3 (2 Pilots + Flight Engineer)",
      displayTech: "Classic Steam-Gauge Cockpit + Triple Engine Stacks",
      photoQuery: "Boeing 727 cockpit",
      controls: [
        {
          controlName: "Hydraulic Boeing Yokes",
          howEngineered:
            "Two hydraulic systems power the heavy T-tail controls smoothly, with automatic cable backup if fluid pressure ever drops.",
          whatItMoves: "Triple-slotted wings & high T-tail rudder/elevators",
        },
        {
          controlName: "3-Lever Trijet Throttle Stack",
          howEngineered:
            "Three chunky levers side-by-side (#1 Left, #2 Center S-Duct, #3 Right) let pilots adjust all three engines together or individually.",
          whatItMoves: "3 JT8D engines + clamshell thrust reversers",
        },
        {
          controlName: "Tail Airstair Control Handle",
          howEngineered:
            "A special hydraulic switch lowers a built-in staircase straight down from the plane's belly right between the engines!",
          whatItMoves: "Ventral rear passenger stairs",
        },
        {
          controlName: "Flight Engineer's Fuel & Hydraulic Desk",
          howEngineered:
            "Managed complex 3-engine hydraulic pumps, electrical generators, and wing fuel balancing.",
          whatItMoves: "3-engine crossfeed & pressurization",
        },
      ],
    },
    signatureFeature: {
      title: "Center S-Duct Engine & Rear Airstair",
      caption: "Air enters a scoop on top of the fuselage and snakes down an S-shaped pipe to the middle engine.",
      photoQuery: "Boeing 727 tail",
    },
  },
  {
    id: "b737",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 737 (Classic, NG & MAX)",
    nickname: "World's Workhorse",
    status: "In Service",
    firstFlight: "1967",
    productionYears: "1966–Present",
    wikipediaTitle: "Boeing_737",
    cruiseMach: "Mach 0.79",
    maxRange: "6,570 km (4,080 mi)",
    passengerCapacity: "130–230",
    wingspan: "35.9 m (118 ft)",
    length: "43.8 m (143 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "The most-produced commercial jetliner in history! Look closely at its engine intakes—they have a flat 'hamster-pouch' bottom so the plane sits low to the ground.",
    historicalFacts: [
      "At any single moment in the day, over 2,000 Boeing 737s are flying somewhere in Earth's skies.",
      "Engineers flattened the bottom of engine nacelles starting on the 737-300 so bigger modern fans wouldn't scrape the runway.",
      "The latest 737 MAX uses split scimitar winglets and scalloped 'chevron' engine nozzles.",
    ],
    notableAirlines: ["Southwest Airlines", "United Airlines", "Ryanair", "American Airlines", "Alaska Airlines"],
    engineSpec: {
      models: ["CFM International LEAP-1B (MAX)", "CFM56-7B (NG)", "P&W JT8D (Original)"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "124 kN (28,000 lbf)",
      bypassRatio: "9.0:1 (LEAP-1B)",
      fanDiameter: "1.76 m (69.4 in)",
      howEngineWorks:
        "The LEAP-1B uses 3D-woven carbon-fiber fan blades with titanium leading edges and moves 9 times more air around the core than through it.",
      photoQuery: "Boeing 737 MAX LEAP engine",
    },
    cockpitSpec: {
      flightControlSystem: "Hydro-Mechanical Cables + Computer Flight Envelope",
      crewSize: "2 Pilots",
      displayTech: "Four 15.1-inch Landscape Displays (MAX) + Dual HUD",
      photoQuery: "Boeing 737 MAX cockpit",
      controls: [
        {
          controlName: "Dual Connected Boeing Yokes",
          howEngineered:
            "Both yokes are mechanically linked under the floor—if the captain turns left, the co-pilot's yoke turns left too so each pilot always feels the other's input.",
          whatItMoves: "Ailerons, roll spoilers, and hydraulic elevators",
        },
        {
          controlName: "Motorized Autothrottle & Trim Wheels",
          howEngineered:
            "Iconic black-and-white striped trim wheels spin beside both pilots' knees while motorized thrust levers slide smoothly during climb and landing.",
          whatItMoves: "LEAP-1B thrust & horizontal tail angle",
        },
        {
          controlName: "Overhead Eyebrow & Lighted Switch Deck",
          howEngineered:
            "Dozens of guarded toggle switches above the windshield follow a clean top-to-bottom flow from electrical power to anti-ice.",
          whatItMoves: "Bleed air, wing anti-ice, and hydraulic pumps",
        },
        {
          controlName: "Rudder Pedals with Toe Brakes",
          howEngineered:
            "Push the bottom of a pedal to steer the tail rudder left/right; tilt the top edge with your toes to brake each main landing wheel separately!",
          whatItMoves: "Vertical tail rudder & main wheel disc brakes",
        },
      ],
    },
    signatureFeature: {
      title: "Split AT Winglets & Chevron Nozzles",
      caption: "Forked wingtip blades slice wingtip whirlpools while sawtooth engine edges hush jet roar.",
      photoQuery: "Boeing 737 MAX winglet",
    },
  },
  {
    id: "b747",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 747",
    nickname: "Queen of the Skies",
    status: "In Service",
    firstFlight: "1969",
    productionYears: "1968–2023",
    wikipediaTitle: "Boeing_747",
    cruiseMach: "Mach 0.855",
    maxRange: "14,320 km (8,900 mi)",
    passengerCapacity: "410–524",
    wingspan: "68.4 m (224 ft)",
    length: "76.3 m (250 ft)",
    hangarModelId: "jumbo",
    kidSummary:
      "The legendary double-deck jumbo jet with an unmistakable upper-deck hump, built in just 28 months by the 'Incredibles' engineering team.",
    historicalFacts: [
      "The cockpit sits upstairs in the hump so the entire nose on cargo 747s can swing open upward to swallow cars and helicopters.",
      "A special 747 even carried NASA's Space Shuttle piggyback across America on top of its fuselage!",
      "Production lasted 54 years (1968–2023) with 1,574 jumbo jets delivered.",
    ],
    notableAirlines: ["Pan Am", "British Airways", "Lufthansa", "Qantas", "KLM", "Korean Air"],
    engineSpec: {
      models: ["GEnx-2B67 (747-8)", "Pratt & Whitney PW4000", "Rolls-Royce RB211"],
      configuration: "4 × Underwing High-Bypass Turbofan",
      engineCount: 4,
      thrustPerEngine: "296 kN (66,500 lbf)",
      bypassRatio: "8.0:1 (GEnx-2B)",
      fanDiameter: "2.67 m (105 in)",
      howEngineWorks:
        "Four massive turbofans with sawtooth chevron rear edges gently mix hot exhaust with cool outside air to cut noise and boost lift.",
      photoQuery: "Boeing 747-8 GEnx engine",
    },
    cockpitSpec: {
      flightControlSystem: "Quad-Redundant Hydraulics (+ Fly-by-Wire Spoilers on 747-8)",
      crewSize: "2 Pilots (747-400 / -8)",
      displayTech: "6 Glass LCD Screens + Electronic Checklists",
      photoQuery: "Boeing 747-8 cockpit",
      controls: [
        {
          controlName: "Upper-Deck Dual Yokes",
          howEngineered:
            "Pilots sit 9 meters above the tarmac! Four separate hydraulic lines ensure that even if three fail, the pilots still have full steering.",
          whatItMoves: "Inboard/outboard ailerons, 12 wing spoilers & split elevators",
        },
        {
          controlName: "4-Lever Jumbo Thrust Pedestal",
          howEngineered:
            "Four tightly grouped levers let the pilot grip all four engines in one palm—or push the outer engines forward to help steer on icy taxiways.",
          whatItMoves: "4 GEnx-2B turbofans & 4 thrust reversers",
        },
        {
          controlName: "Body-Gear Steering Rudder Pedals",
          howEngineered:
            "Because the 747 is 76 meters long, turning the nosewheel on tight airport corners automatically steers the rear belly wheels in the opposite direction!",
          whatItMoves: "Two split tail rudders + steerable main body gear",
        },
        {
          controlName: "Triple-Slotted Flap Lever",
          howEngineered:
            "Gated handle extends massive 3-part flaps backward and downward, doubling wing lift so 440 tons can land safely.",
          whatItMoves: "Krueger nose flaps & triple-slotted trailing flaps",
        },
      ],
    },
    signatureFeature: {
      title: "Upper-Deck Hump & Swing-Up Nose",
      caption: "Moving the flight deck upstairs let cargo 747s flip their entire pointed nose open like a giant jaw.",
      photoQuery: "Boeing 747 nose cargo",
    },
  },
  {
    id: "b757",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 757",
    nickname: "Flying Pencil",
    status: "In Service",
    firstFlight: "1982",
    productionYears: "1981–2004",
    wikipediaTitle: "Boeing_757",
    cruiseMach: "Mach 0.80",
    maxRange: "7,250 km (4,505 mi)",
    passengerCapacity: "200–295",
    wingspan: "38.1 m (125 ft)",
    length: "54.4 m (178 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "Pilots love the slender 757 for its rocket-like climb performance—its oversized engines let it leap off short runways and cross oceans.",
    historicalFacts: [
      "Shares almost the exact same cockpit layout as the wide-body 767, so pilots can be certified to fly both planes together.",
      "Its tall, skinny landing gear gives the 757 a graceful heron-like stance on the runway.",
      "Icelandair uses 757s decorated like Northern Lights and glaciers.",
    ],
    notableAirlines: ["Delta Air Lines", "United Airlines", "Icelandair", "Eastern Air Lines"],
    engineSpec: {
      models: ["Rolls-Royce RB211-535E4", "Pratt & Whitney PW2037"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "193 kN (43,500 lbf)",
      bypassRatio: "6.0:1",
      fanDiameter: "1.99 m (78.5 in)",
      howEngineWorks:
        "Originally built for much heavier planes, its twin engines give the lightweight 757 one of the highest thrust-to-weight ratios of any airliner.",
      photoQuery: "Boeing 757 RB211",
    },
    cockpitSpec: {
      flightControlSystem: "Triple-Hydraulic Powered Controls + FMC",
      crewSize: "2 Pilots (Common Rating with 767)",
      displayTech: "First Digital Glass CRT/LCD Flight Deck in Boeing Fleet",
      photoQuery: "Boeing 757 cockpit",
      controls: [
        {
          controlName: "757/767 Common Yoke & Column",
          howEngineered:
            "Engineered identically to the much wider 767 cockpit so crews can switch between both jets with zero confusion.",
          whatItMoves: "Full-span ailerons, 12 spoiler panels & elevators",
        },
        {
          controlName: "EICAS Engine Health Screen",
          howEngineered:
            "Replaced 50 tiny steam gauges with two central computer screens that highlight engine warnings automatically.",
          whatItMoves: "Real-time RB211 / PW2000 turbine monitoring",
        },
        {
          controlName: "Flight Management Computer (FMC)",
          howEngineered:
            "Calculator-style keypad lets pilots program an entire ocean crossing route from takeoff to landing.",
          whatItMoves: "LNAV/VNAV autopilot path & autothrottle",
        },
        {
          controlName: "TO/GA Takeoff Thrust Buttons",
          howEngineered:
            "Two small thumb buttons behind the throttles command instant maximum climb power with a single press.",
          whatItMoves: "Autothrottle climb servo",
        },
      ],
    },
    signatureFeature: {
      title: "High-Stance Gear & Rocket Climb",
      caption: "Extra-tall landing legs keep long engine pods clear while oversized wings lift off fast.",
      photoQuery: "Boeing 757 takeoff",
    },
  },
  {
    id: "b767",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 767",
    nickname: "Ocean Trailblazer",
    status: "In Service",
    firstFlight: "1981",
    productionYears: "1981–Present",
    wikipediaTitle: "Boeing_767",
    cruiseMach: "Mach 0.80",
    maxRange: "11,070 km (6,880 mi)",
    passengerCapacity: "216–375",
    wingspan: "47.6 m (156 ft)",
    length: "61.4 m (201 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "The twin-aisle jet that proved two ultra-reliable engines could safely cross the Atlantic and Pacific Oceans without needing 3 or 4 engines.",
    historicalFacts: [
      "Pioneered ETOPS ocean-crossing rules for twinjets.",
      "Its 2-3-2 cabin seating gives almost every passenger either a window or an aisle seat!",
      "Still in production today as a massive global cargo freighter for FedEx and UPS.",
    ],
    notableAirlines: ["United Airlines", "Delta Air Lines", "American Airlines", "ANA"],
    engineSpec: {
      models: ["General Electric CF6-80C2", "Pratt & Whitney PW4062"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "282 kN (63,300 lbf)",
      bypassRatio: "5.3:1",
      fanDiameter: "2.36 m (93 in)",
      howEngineWorks:
        "Built with extra fire-suppression and electrical backups so a single engine alone can fly the plane safely for over 3 hours across ocean waters.",
      photoQuery: "Boeing 767 engine",
    },
    cockpitSpec: {
      flightControlSystem: "Triple Hydraulic + Electronic Attitude Displays",
      crewSize: "2 Pilots",
      displayTech: "2-Crew Glass Cockpit (First Wide-Body Without Engineer)",
      photoQuery: "Boeing 767 cockpit",
      controls: [
        {
          controlName: "2-Pilot Automated Overhead Panel",
          howEngineered:
            "Replaced the third Flight Engineer crewmember by using smart 'dark-cockpit' pushbuttons—lights stay off when everything is normal!",
          whatItMoves: "Electrical generators, fuel crossfeeds & bleed air",
        },
        {
          controlName: "Dual Yokes & Rudder Trim Knob",
          howEngineered:
            "If one engine shuts down over an ocean, pilots turn a large knob on the console to hold the tail rudder straight effortlessly.",
          whatItMoves: "Ailerons, elevators & rudder trim servo",
        },
        {
          controlName: "Autobrake Selector Dial",
          howEngineered:
            "Dial from 1 to MAX automatically squeezes the wheel brakes the exact millisecond the main tires touch the runway.",
          whatItMoves: "Hydraulic anti-skid main gear brakes",
        },
        {
          controlName: "Speedbrake / Spoiler Lever",
          howEngineered:
            "Armed before landing so panels pop up vertically from the top of the wing on touchdown to kill lift and press tires onto the pavement.",
          whatItMoves: "Upper-wing flight & ground spoilers",
        },
      ],
    },
    signatureFeature: {
      title: "ETOPS Twin-Engine Ocean Wings",
      caption: "Thick supercritical wings carry giant ocean-crossing fuel tanks with twin-engine simplicity.",
      photoQuery: "Boeing 767 winglet",
    },
  },
  {
    id: "b777",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 777 & 777X",
    nickname: "Triple Seven",
    status: "In Service",
    firstFlight: "1994",
    productionYears: "1993–Present",
    wikipediaTitle: "Boeing_777",
    cruiseMach: "Mach 0.84",
    maxRange: "15,843 km (9,845 mi)",
    passengerCapacity: "317–426",
    wingspan: "64.8 m / 71.8 m (777X)",
    length: "73.9 m (242 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "The giant of twin-engine jets! Its engines are literally wider than a Boeing 737 cabin, and the new 777X has folding wingtips to fit inside airport gates.",
    historicalFacts: [
      "The 777 was Boeing's first airplane designed 100% digitally on computers and its first fly-by-wire airliner.",
      "On the 777-200LR, a test flight flew 21,601 km nonstop from Hong Kong to London!",
      "Each main landing gear leg carries 6 wheels (12 main tires) to cushion 350+ tons.",
    ],
    notableAirlines: ["Emirates", "United Airlines", "Singapore Airlines", "Qatar Airways", "British Airways"],
    engineSpec: {
      models: ["GE90-115B (777-300ER)", "GE9X (777X)", "Rolls-Royce Trent 800"],
      configuration: "2 × Ultra-High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "512 kN (115,300 lbf)",
      bypassRatio: "10.0:1 (GE9X)",
      fanDiameter: "3.40 m (134 in — GE9X)",
      howEngineWorks:
        "The GE90 and GE9X hold Guinness World Records for the largest and most powerful jet engines ever built—an adult can stand upright inside the intake!",
      photoQuery: "Boeing 777 GE90 engine",
    },
    cockpitSpec: {
      flightControlSystem: "Boeing Digital Fly-by-Wire with Backdriven Yokes",
      crewSize: "2 Pilots",
      displayTech: "5–6 Large Flat-Panel LCDs + Touchscreen Cursor Control",
      photoQuery: "Boeing 777 cockpit",
      controls: [
        {
          controlName: "Tactile Fly-by-Wire Yokes",
          howEngineered:
            "Uses digital wires instead of steel cables, yet electric motors push back gently against the yoke so it feels natural and refuses to stall or overbank!",
          whatItMoves: "All primary wing & tail surfaces via 3 Primary Flight Computers",
        },
        {
          controlName: "Electronic Trackpad & Cursor Control",
          howEngineered:
            "Built into the center console like a laptop mousepad—pilots click checklists, airport taxi maps, and maintenance pages right on screen.",
          whatItMoves: "Electronic Flight Bag & MFD cursors",
        },
        {
          controlName: "777X Folding Wingtip Switch",
          howEngineered:
            "Overhead switch folds the outermost 3.5 meters of each carbon wing straight up after landing so the mega-wings fit standard airport gates!",
          whatItMoves: "Electric-hydraulic wingtip locking hinges",
        },
        {
          controlName: "Thrust Asymmetry Compensation",
          howEngineered:
            "If one giant GE90 engine fails, computers automatically push the tail rudder straight before the pilot even touches the pedals!",
          whatItMoves: "Triple-actuator vertical tail rudder",
        },
      ],
    },
    signatureFeature: {
      title: "Record-Breaking GE90 & Folding Wingtips",
      caption: "The 777X folds its carbon wingtips straight up on the ground, then locks them flat for 71.8m flight lift.",
      photoQuery: "Boeing 777X folding wingtip",
    },
  },
  {
    id: "b787",
    manufacturer: "Boeing",
    fleetCategory: "Boeing Commercial",
    model: "Boeing 787 Dreamliner",
    nickname: "Carbon Dreamliner",
    status: "In Service",
    firstFlight: "2009",
    productionYears: "2007–Present",
    wikipediaTitle: "Boeing_787_Dreamliner",
    cruiseMach: "Mach 0.85",
    maxRange: "14,010 km (8,705 mi)",
    passengerCapacity: "248–336",
    wingspan: "60.1 m (197 ft)",
    length: "68.3 m (224 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "Made 50% from super-light carbon-fiber composites with flexible wings that curve upward like a soaring seagull and windows that tint electronically!",
    historicalFacts: [
      "Dreamliner windows turn dark blue electronically using smart electrochromic gel.",
      "Its wings flex upward more than 7 meters during stress tests without snapping!",
      "Qantas uses 787-9s to fly 17 hours nonstop from Perth, Australia straight to London.",
    ],
    notableAirlines: ["ANA", "United Airlines", "Qatar Airways", "British Airways", "Qantas"],
    engineSpec: {
      models: ["General Electric GEnx-1B", "Rolls-Royce Trent 1000"],
      configuration: "2 × Bleedless High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "338 kN (76,000 lbf)",
      bypassRatio: "9.6:1 (GEnx)",
      fanDiameter: "2.82 m (111 in)",
      howEngineWorks:
        "Instead of siphoning hot air off the engine for cabin air, 787 engines use high-power electric generators so nearly every drop of thrust goes to flying.",
      photoQuery: "Boeing 787 Dreamliner engine",
    },
    cockpitSpec: {
      flightControlSystem: "Digital Fly-by-Wire + Gust Alleviation",
      crewSize: "2 Pilots",
      displayTech: "Five 15-inch Displays + Dual Standard Heads-Up Displays",
      photoQuery: "Boeing 787 cockpit",
      controls: [
        {
          controlName: "Standard Dual Heads-Up Displays",
          howEngineered:
            "Every 787 comes standard with fold-down transparent glass HUDs for BOTH Captain and First Officer—just like a fighter jet!",
          whatItMoves: "Projected synthetic runway & flight path vector",
        },
        {
          controlName: "Gust-Smoothing Fly-by-Wire Yokes",
          howEngineered:
            "Pressure sensors in the nose detect bumpy turbulence ahead and wiggle wing flaperons automatically to smooth the ride for passengers.",
          whatItMoves: "Flexible carbon-wing flaperons & spoilers",
        },
        {
          controlName: "4-Window Panoramic Windshield",
          howEngineered:
            "Curved extra-tall cockpit glass cuts down center pillars so pilots get a sweeping panoramic runway view.",
          whatItMoves: "Structural forward visibility",
        },
        {
          controlName: "Electric No-Bleed System Panel",
          howEngineered:
            "Overhead switches run electric wing-heat pads and electric cabin compressors instead of hot engine air pipes.",
          whatItMoves: "Electro-thermal wing ice protection",
        },
      ],
    },
    signatureFeature: {
      title: "Raked Gull-Flex Wings & Tinting Windows",
      caption: "Flexible carbon wings curve gracefully skyward in flight to erase wingtip drag.",
      photoQuery: "Boeing 787 wing flex",
    },
  },

  // ================= AIRBUS COMMERCIAL FAMILY =================
  {
    id: "a220",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A220",
    nickname: "Whisper Jet",
    status: "In Service",
    firstFlight: "2013",
    productionYears: "2013–Present",
    wikipediaTitle: "Airbus_A220",
    cruiseMach: "Mach 0.82",
    maxRange: "6,667 km (4,143 mi)",
    passengerCapacity: "100–160",
    wingspan: "35.1 m (115 ft)",
    length: "38.7 m (127 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "Originally created as the Bombardier CSeries before joining Airbus, the A220 is famous for huge windows and whisper-quiet geared engines.",
    historicalFacts: [
      "Economy seats are arranged 2-on-the-left and 3-on-the-right for extra wide elbow room.",
      "Its Pratt & Whitney Geared Turbofan cuts airport noise footprint by roughly 50%.",
      "Used by airBaltic, Swiss, Delta, and Air Canada on long routes.",
    ],
    notableAirlines: ["Delta Air Lines", "Air Canada", "SWISS", "airBaltic", "Air France", "JetBlue"],
    engineSpec: {
      models: ["Pratt & Whitney PW1500G Geared Turbofan"],
      configuration: "2 × Geared High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "108.5 kN (24,400 lbf)",
      bypassRatio: "12.0:1",
      fanDiameter: "1.85 m (73 in)",
      howEngineWorks:
        "A special internal gearbox lets the huge front fan spin slowly and quietly while the inner jet turbine spins super fast at peak efficiency!",
      photoQuery: "Airbus A220 engine",
    },
    cockpitSpec: {
      flightControlSystem: "Digital Fly-by-Wire Side-Stick",
      crewSize: "2 Pilots",
      displayTech: "5 Rockwell Collins Pro Line Fusion 15-in Displays + HUD",
      photoQuery: "Airbus A220 cockpit",
      controls: [
        {
          controlName: "Ergonomic Side-Sticks",
          howEngineered:
            "Positioned comfortably at each pilot's outer armrest with zero center control column—giving huge legroom and a clear view of all 5 screens!",
          whatItMoves: "Ailerons, spoilers & elevators via fly-by-wire computers",
        },
        {
          controlName: "Dual Cursor Trackball Devices",
          howEngineered:
            "Palm-rested trackballs on the center console let pilots point and click airport charts even in bumpy turbulence.",
          whatItMoves: "Interactive flight plan maps & synoptic screens",
        },
        {
          controlName: "Geared-Fan Autothrottles",
          howEngineered:
            "Unlike older Airbus jets where throttles stay parked, the A220's throttles glide smoothly back and forth automatically!",
          whatItMoves: "PW1500G geared turbofans",
        },
        {
          controlName: "Fold-Down Drop HUD",
          howEngineered:
            "Transparent optical glass drops down in front of the pilot's eyes showing runway edges even in thick fog.",
          whatItMoves: "Enhanced Vision System projection",
        },
      ],
    },
    signatureFeature: {
      title: "Planetary-Gear Whisper Fan",
      caption: "A 3:1 internal gearbox decouples fan speed from turbine speed for record-low noise.",
      photoQuery: "Airbus A220 Swiss",
    },
  },
  {
    id: "a300",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A300",
    nickname: "First Twin Wide-Body",
    status: "Cargo / Limited Service",
    firstFlight: "1972",
    productionYears: "1971–2007",
    wikipediaTitle: "Airbus_A300",
    cruiseMach: "Mach 0.78",
    maxRange: "7,540 km (4,685 mi)",
    passengerCapacity: "266–345",
    wingspan: "44.8 m (147 ft)",
    length: "54.1 m (177 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "Airbus's very first airplane! Back in 1972, everyone else put 3 or 4 engines on wide-body planes, but Airbus boldly built a wide cabin with just two.",
    historicalFacts: [
      "Named 'A300' because its designers aimed for roughly 300 passenger seats.",
      "Sections built across Europe were flown together inside giant guppy cargo planes.",
      "Many A300-600s still fly nightly carrying express packages for FedEx and UPS.",
    ],
    notableAirlines: ["Air France", "Lufthansa", "Eastern Air Lines", "Pan Am", "FedEx"],
    engineSpec: {
      models: ["General Electric CF6-80C2", "Pratt & Whitney PW4158"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "273 kN (61,500 lbf)",
      bypassRatio: "5.1:1",
      fanDiameter: "2.36 m (93 in)",
      howEngineWorks:
        "Two proven wide-body turbofans saved massive fuel compared to trijets and launched Airbus as a global aerospace giant.",
      photoQuery: "Airbus A300",
    },
    cockpitSpec: {
      flightControlSystem: "Triple-Hydraulic Conventional Yoke (Forward-Facing Crew on -600)",
      crewSize: "2 Pilots (-600) or 3 Crew (Early B2/B4)",
      displayTech: "Hybrid Analog / Early EFIS Digital Attitude Displays",
      photoQuery: "Airbus A300 cockpit",
      controls: [
        {
          controlName: "Wide-Grip Control Yoke",
          howEngineered:
            "Before Airbus switched to side-sticks on the A320, the A300 used a classic horned control yoke driving three independent hydraulic circuits.",
          whatItMoves: "Inboard/outboard ailerons & elevator",
        },
        {
          controlName: "Center-of-Gravity Trim Tank Controls",
          howEngineered:
            "First airliner to pump fuel into a small tail tank mid-cruise so the plane stays balanced without bending the tail upward and wasting fuel!",
          whatItMoves: "Horizontal tail fuel trim pumps",
        },
        {
          controlName: "Dark-Cockpit Overhead Pushbuttons",
          howEngineered:
            "Introduced the 'all lights out = everything healthy' philosophy that Airbus still uses on every jet today.",
          whatItMoves: "Electrical & hydraulic buses",
        },
        {
          controlName: "Dual Autothrottle Levers",
          howEngineered:
            "Early digital autothrottle system could hold exact climb and landing speeds automatically.",
          whatItMoves: "CF6 / PW4000 engines",
        },
      ],
    },
    signatureFeature: {
      title: "First Twin-Engine Wide-Body",
      caption: "Proved two giant engines could lift 300 travelers safely and cheaply.",
      photoQuery: "Airbus A300 Air France",
    },
  },
  {
    id: "a310",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A310",
    nickname: "Long-Hop Pioneer",
    status: "Cargo / Limited Service",
    firstFlight: "1982",
    productionYears: "1981–1998",
    wikipediaTitle: "Airbus_A310",
    cruiseMach: "Mach 0.80",
    maxRange: "9,540 km (5,930 mi)",
    passengerCapacity: "220–280",
    wingspan: "43.9 m (144 ft)",
    length: "46.7 m (153 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "A shorter, longer-range sibling of the A300 that introduced a modern digital 2-pilot cockpit and triangular wingtip fences.",
    historicalFacts: [
      "Its brand-new supercritical wing carried extra fuel for crossing oceans with only two engines.",
      "Its small triangular wingtip fences became an iconic Airbus trademark in the 1980s.",
      "Serves today in cargo and VIP government transport roles.",
    ],
    notableAirlines: ["Lufthansa", "Swissair", "Pan Am", "Air France", "Air Transat"],
    engineSpec: {
      models: ["General Electric CF6-80C2", "Pratt & Whitney PW4152"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "262 kN (59,000 lbf)",
      bypassRatio: "5.0:1",
      fanDiameter: "2.36 m (93 in)",
      howEngineWorks:
        "FADEC digital engine computers automatically managed fuel flow so two pilots could safely fly without needing a third flight engineer.",
      photoQuery: "Airbus A310",
    },
    cockpitSpec: {
      flightControlSystem: "Digital Electronic Flight Control + Traditional Yoke",
      crewSize: "2 Pilots",
      displayTech: "First Full Glass ECAM Cockpit in Wide-Body History",
      photoQuery: "Airbus A310 cockpit",
      controls: [
        {
          controlName: "Dual Yokes + Electric Trim",
          howEngineered:
            "Combined familiar yoke steering with Airbus's brand-new digital Electronic Centralized Aircraft Monitor (ECAM).",
          whatItMoves: "Supercritical wing surfaces & spoilers",
        },
        {
          controlName: "ECAM Master Warning & Action Screen",
          howEngineered:
            "Automatically pops up step-by-step checklists on screen if any valve or pump acts up—so pilots don't have to flip paper manuals!",
          whatItMoves: "Automated system diagnostics",
        },
        {
          controlName: "Wingtip Fence Monitoring & Slats",
          howEngineered:
            "Single flap/slat handle coordinates leading-edge slats and trailing flaps together cleanly.",
          whatItMoves: "High-lift wing edges",
        },
        {
          controlName: "Push-Button Overhead Matrix",
          howEngineered:
            "Clean gridded overhead switches eliminated the sideways engineer station forever.",
          whatItMoves: "Fuel, APU, and cabin air",
        },
      ],
    },
    signatureFeature: {
      title: "Arrowhead Wingtip Fences",
      caption: "Small upper-and-lower triangles at each wingtip stopped air from spilling sideways.",
      photoQuery: "Airbus A310 wingtip",
    },
  },
  {
    id: "a320",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A320 Family (A318–A321neo)",
    nickname: "Fly-by-Wire Legend",
    status: "In Service",
    firstFlight: "1987",
    productionYears: "1986–Present",
    wikipediaTitle: "Airbus_A320_family",
    cruiseMach: "Mach 0.78",
    maxRange: "8,700 km (A321XLR)",
    passengerCapacity: "107–244",
    wingspan: "35.8 m (117 ft)",
    length: "44.5 m (A321)",
    hangarModelId: "airliner",
    kidSummary:
      "The first airliner to replace heavy steering cables with digital fly-by-wire joysticks—and today the best-selling commercial jet family in history!",
    historicalFacts: [
      "Instead of a big steering wheel between their knees, A320 pilots fly with a neat side-stick joystick and fold-out meal trays!",
      "Spans 4 lengths: stubby 'Baby Bus' A318, A319, A320, and ocean-crossing A321XLR.",
      "Makes a funny 'barking dog' sound before pushback—that's the PTU hydraulic pump balancing pressure!",
    ],
    notableAirlines: ["Air France", "IndiGo", "easyJet", "JetBlue", "Delta Air Lines", "British Airways"],
    engineSpec: {
      models: ["CFM LEAP-1A", "Pratt & Whitney PW1100G-JM", "IAE V2500"],
      configuration: "2 × Underwing High-Bypass / Geared Turbofan",
      engineCount: 2,
      thrustPerEngine: "143 kN (32,160 lbf — A321neo)",
      bypassRatio: "12.0:1 (PW1100G) / 11.0:1 (LEAP-1A)",
      fanDiameter: "2.06 m (81 in)",
      howEngineWorks:
        "Airlines pick between two futuristic 'neo' (New Engine Option) turbofans that burn 20% less fuel per seat than older engines.",
      photoQuery: "Airbus A320neo engine",
    },
    cockpitSpec: {
      flightControlSystem: "Full Digital Fly-by-Wire with Alpha-Floor Protection",
      crewSize: "2 Pilots",
      displayTech: "6 EFIS/ECAM Glass Screens + Fold-Out Pilot Tray Tables",
      photoQuery: "Airbus A320 cockpit",
      controls: [
        {
          controlName: "Side-Stick Joystick & Tray Table",
          howEngineered:
            "Removing the center yoke cleared space for a fold-out table! Four flight computers turn joystick tilts into smooth g-load commands and block stalls.",
          whatItMoves: "Ailerons, roll spoilers & elevators electronically",
        },
        {
          controlName: "Detent-Gated Thrust Levers",
          howEngineered:
            "Instead of sliding on autopilot, A320 levers click into fixed notches: CL (Climb), FLX (Flex Takeoff), and TOGA (Max Power)!",
          whatItMoves: "FADEC digital engine thrust computers",
        },
        {
          controlName: "Push-Pull Flight Control Knobs (FCU)",
          howEngineered:
            "Push a knob toward the plane ('You fly it, computer!') for managed autopilot mode; pull toward yourself ('My turn!') for manual heading/speed.",
          whatItMoves: "Autopilot speed, heading & altitude modes",
        },
        {
          controlName: "Priority Takeover Red Button",
          howEngineered:
            "If both side-sticks ever move at once, pressing the red thumb button locks out the other stick and announces 'Priority Left/Right' aloud!",
          whatItMoves: "Dual side-stick summing logic",
        },
      ],
    },
    signatureFeature: {
      title: "Side-Stick + Fold-Out Tray Table Cockpit",
      caption: "Revolutionized airliner design in 1987 by replacing the yoke with a computer-protected joystick.",
      photoQuery: "Airbus A320 sidestick",
    },
  },
  {
    id: "a330",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A330 & A330neo",
    nickname: "Global Explorer",
    status: "In Service",
    firstFlight: "1992",
    productionYears: "1992–Present",
    wikipediaTitle: "Airbus_A330",
    cruiseMach: "Mach 0.82",
    maxRange: "13,450 km (8,357 mi)",
    passengerCapacity: "250–440",
    wingspan: "64.0 m (210 ft — neo)",
    length: "63.7 m (209 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "A versatile wide-body twinjet flown everywhere from short busy routes in Asia to long transatlantic vacations, now upgraded with sleek curved A330neo Sharklets.",
    historicalFacts: [
      "Airbus built the giant whale-shaped 'BelugaXL' cargo plane out of an A330 fuselage!",
      "The A330neo sports cool black 'raccoon mask' sunglasses around its cockpit windshield.",
      "Its wings were originally designed together with the 4-engine A340.",
    ],
    notableAirlines: ["Delta Air Lines", "Air France", "Cathay Pacific", "KLM", "Qantas"],
    engineSpec: {
      models: ["Rolls-Royce Trent 7000 (neo)", "Trent 700", "CF6-80E1"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "324 kN (72,800 lbf)",
      bypassRatio: "10.0:1 (Trent 7000)",
      fanDiameter: "2.85 m (112 in)",
      howEngineWorks:
        "Rolls-Royce's unique 3-shaft Trent 7000 spins three independent turbines at different speeds so the engine responds quickly and runs quietly.",
      photoQuery: "Airbus A330neo Trent 7000",
    },
    cockpitSpec: {
      flightControlSystem: "Airbus Common Fly-by-Wire Side-Stick",
      crewSize: "2 Pilots",
      displayTech: "6 Glass LCDs + Optional Dual HUD (A330neo)",
      photoQuery: "Airbus A330 cockpit",
      controls: [
        {
          controlName: "Common Airbus Side-Stick",
          howEngineered:
            "Designed to behave identically to the A320 and A350 so pilots only need a short course to fly wide-body routes!",
          whatItMoves: "Wide-body ailerons, spoilers & tailplane",
        },
        {
          controlName: "Notched CL / FLX / TOGA Levers",
          howEngineered:
            "Click into Climb detent after takeoff and stay parked there while computers adjust Trent 7000 power smoothly for 12+ hours.",
          whatItMoves: "Twin Trent 7000 FADEC computers",
        },
        {
          controlName: "Load-Alleviation Wing Control",
          howEngineered:
            "In rough air, computers deflect outer ailerons upward together to take bending stress off the giant 64-meter Sharklet wings.",
          whatItMoves: "Outer wing ailerons & spoilers",
        },
        {
          controlName: "Dual MCDU Flight Computers",
          howEngineered:
            "Twin glowing keyboards on the console verify oceanic winds, step climbs, and alternate diversion airports.",
          whatItMoves: "4D flight path & fuel prediction",
        },
      ],
    },
    signatureFeature: {
      title: "Curved A330neo Sharklets & Mask",
      caption: "4-meter blended wingtip curves plus the signature dark thermal cockpit mask.",
      photoQuery: "Airbus A330neo",
    },
  },
  {
    id: "a340",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A340 (-200 to -600)",
    nickname: "Four-Engine Marathoner",
    status: "Cargo / Limited Service",
    firstFlight: "1991",
    productionYears: "1991–2011",
    wikipediaTitle: "Airbus_A340",
    cruiseMach: "Mach 0.82",
    maxRange: "16,670 km (A340-500)",
    passengerCapacity: "250–380",
    wingspan: "63.5 m (208 ft)",
    length: "75.4 m (A340-600)",
    hangarModelId: "jumbo",
    kidSummary:
      "A graceful 4-engine long-distance marathoner! The stretched A340-600 was once the longest passenger airplane on Earth.",
    historicalFacts: [
      "Having 4 engines meant it could fly polar routes directly over the North Pole without ETOPS limits.",
      "The A340-600 is so long it has a third set of landing gear wheels tucked under the center belly.",
      "Singapore Airlines used the A340-500 to fly 18.5 hours nonstop from Singapore to Newark!",
    ],
    notableAirlines: ["Lufthansa", "Virgin Atlantic", "Swissair", "Air France", "Singapore Airlines"],
    engineSpec: {
      models: ["Rolls-Royce Trent 556 (-500/-600)", "CFM56-5C4 (-200/-300)"],
      configuration: "4 × Underwing High-Bypass Turbofan",
      engineCount: 4,
      thrustPerEngine: "249 kN (56,000 lbf — Trent 500)",
      bypassRatio: "7.6:1",
      fanDiameter: "2.47 m (97.4 in)",
      howEngineWorks:
        "Early A340s used four smaller CFM56 engines, while the giant -600 mounted four mighty Trent 500s.",
      photoQuery: "Airbus A340-600",
    },
    cockpitSpec: {
      flightControlSystem: "Quad-Engine Fly-by-Wire Side-Stick",
      crewSize: "2 Pilots",
      displayTech: "6 EFIS/ECAM Glass Screens + Tail Taxi Camera (-600)",
      photoQuery: "Airbus A340 cockpit",
      controls: [
        {
          controlName: "4-Lever Quad Thrust Pedestal",
          howEngineered:
            "Four slim Airbus detent levers let pilots manage 4 engines just as easily as 2—all controlled via digital FADEC.",
          whatItMoves: "4 underwing turbofans & 4 thrust reversers",
        },
        {
          controlName: "Belly & Tail Taxi Cameras (-600)",
          howEngineered:
            "Because the A340-600 stretches 75.4 meters long, live cameras mounted on the tail and belly beam onto cockpit screens so pilots don't cut taxiway corners!",
          whatItMoves: "External nose/main gear live video view",
        },
        {
          controlName: "Common Side-Stick Flight Laws",
          howEngineered:
            "Identical stick feel to the A330 despite having two extra engines and a center landing gear bogie.",
          whatItMoves: "Split ailerons & tail surfaces",
        },
        {
          controlName: "Center-Gear Downlock Indicator",
          howEngineered:
            "Monitors the extra 4-wheel main landing gear leg tucked directly beneath the center fuselage.",
          whatItMoves: "Center belly landing gear doors & actuators",
        },
      ],
    },
    signatureFeature: {
      title: "Center Belly Gear & Taxi Cameras",
      caption: "Extra 4-wheel leg under the belly plus live tail cameras help steer the 75.4m fuselage.",
      photoQuery: "Airbus A340-600 Lufthansa",
    },
  },
  {
    id: "a350",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A350 (-900 / -1000)",
    nickname: "XWB Carbon Cruiser",
    status: "In Service",
    firstFlight: "2013",
    productionYears: "2012–Present",
    wikipediaTitle: "Airbus_A350",
    cruiseMach: "Mach 0.85",
    maxRange: "18,000 km (A350-900ULR)",
    passengerCapacity: "300–410",
    wingspan: "64.8 m (212 ft)",
    length: "73.8 m (242 ft)",
    hangarModelId: "airliner",
    kidSummary:
      "With its curved Zorro-style cockpit mask and graceful scimitar winglets, the carbon-fiber A350 holds the world record for the longest nonstop passenger flight!",
    historicalFacts: [
      "Singapore Airlines flies the A350-900ULR nearly 19 hours nonstop from Singapore to New York!",
      "Its smart wings automatically morph their trailing edge shape in cruise to squeeze maximum lift out of thin air.",
      "Over 53% of the airframe is made from lightweight carbon-fiber reinforced polymer.",
    ],
    notableAirlines: ["Qatar Airways", "Singapore Airlines", "Air France", "Delta Air Lines", "Cathay Pacific"],
    engineSpec: {
      models: ["Rolls-Royce Trent XWB-84", "Rolls-Royce Trent XWB-97"],
      configuration: "2 × Ultra-Efficient 3-Shaft Turbofan",
      engineCount: 2,
      thrustPerEngine: "432 kN (97,000 lbf)",
      bypassRatio: "9.6:1",
      fanDiameter: "3.00 m (118 in)",
      howEngineWorks:
        "Custom-built exclusively for the A350, the Trent XWB uses hollow titanium fan blades and 3D-aerodynamic compressors for world-class range.",
      photoQuery: "Airbus A350 Trent XWB",
    },
    cockpitSpec: {
      flightControlSystem: "Adaptive-Wing Digital Fly-by-Wire",
      crewSize: "2 Pilots",
      displayTech: "Six 15-inch Widescreen LCDs + Dual HUDs + Trackballs",
      photoQuery: "Airbus A350 cockpit",
      controls: [
        {
          controlName: "Variable-Camber Flap & Morphing Wing",
          howEngineered:
            "Computers subtly droop or raise the inner and outer flaps mid-cruise as fuel burns off—reshaping the wing continuously for peak efficiency!",
          whatItMoves: "Differential inboard/outboard trailing flaps",
        },
        {
          controlName: "KCCU Keyboard & Cursor Trackballs",
          howEngineered:
            "Two slick illuminated keyboards with cursor trackballs let pilots click directly on giant 15-inch airport taxi maps and weather radar.",
          whatItMoves: "Interactive cockpit screens & Electronic Flight Bag",
        },
        {
          controlName: "Side-Stick + Brake-to-Vacate (BTV)",
          howEngineered:
            "Pilots simply click which runway exit turnoff they want on the map—the A350 calculates exact braking pressure to roll off right at that exit!",
          whatItMoves: "Carbon main wheel brakes & thrust reversers",
        },
        {
          controlName: "Emergency Descent Automation",
          howEngineered:
            "If cabin pressure ever drops, autopilot can automatically turn off the airway and descend smoothly to safe breathable air.",
          whatItMoves: "Auto-descent flight path & speedbrakes",
        },
      ],
    },
    signatureFeature: {
      title: "Curved Scimitar Wingtips & Raccoon Mask",
      caption: "Curved carbon wingtips blend seamlessly while the black windshield mask eases thermal stress.",
      photoQuery: "Airbus A350 winglet",
    },
  },
  {
    id: "a380",
    manufacturer: "Airbus",
    fleetCategory: "Airbus Commercial",
    model: "Airbus A380",
    nickname: "Superjumbo Giant",
    status: "In Service",
    firstFlight: "2005",
    productionYears: "2004–2021",
    wikipediaTitle: "Airbus_A380",
    cruiseMach: "Mach 0.85",
    maxRange: "14,800 km (9,200 mi)",
    passengerCapacity: "525–853",
    wingspan: "79.8 m (262 ft)",
    length: "72.7 m (238 ft)",
    hangarModelId: "jumbo",
    kidSummary:
      "The largest passenger airliner ever built! Two full-length decks from nose to tail, giant 80-meter wings, and 22 landing wheels.",
    historicalFacts: [
      "Airports around the world widened taxiways and built special double-deck boarding bridges for it.",
      "Emirates operates over 115 A380s—some even have upstairs onboard lounges and shower spas!",
      "Positioned mid-deck between the upstairs and downstairs cabins so pilots see taxi lines accurately.",
    ],
    notableAirlines: ["Emirates", "Singapore Airlines", "British Airways", "Qantas", "Lufthansa"],
    engineSpec: {
      models: ["Rolls-Royce Trent 900", "Engine Alliance GP7200"],
      configuration: "4 × High-Bypass Turbofan",
      engineCount: 4,
      thrustPerEngine: "340 kN (76,500 lbf)",
      bypassRatio: "8.7:1",
      fanDiameter: "2.95 m (116 in)",
      howEngineWorks:
        "Only the two inner engines have thrust reversers—the outer two hang so far out on the 80m wings they could kick up runway gravel!",
      photoQuery: "Airbus A380 engine",
    },
    cockpitSpec: {
      flightControlSystem: "Electro-Hydrostatic Backup Fly-by-Wire",
      crewSize: "2 Pilots (Mid-Deck Nose)",
      displayTech: "8 Large Widescreen LCDs + Vertical Situation Display",
      photoQuery: "Airbus A380 cockpit",
      controls: [
        {
          controlName: "4-Lever Pedestal (Inner-Only Reversers)",
          howEngineered:
            "Notice only levers #2 and #3 have pull-up reverse latches! Outer levers #1 and #4 have no reversers so they never suck up grass off narrow runways.",
          whatItMoves: "4 Trent 900 / GP7200 engines + 2 inner reversers",
        },
        {
          controlName: "3-Segment Split Rudder & Wing Ailerons",
          howEngineered:
            "Every wing has 3 separate ailerons and 8 spoilers, powered by both traditional hydraulics AND local electric actuators so there is zero heavy piping backup needed.",
          whatItMoves: "20+ primary control surfaces across 80m wings",
        },
        {
          controlName: "Brake-to-Vacate & Tail Camera",
          howEngineered:
            "Top tail-fin camera shows the entire 80-meter wingspan from behind so pilots can keep both wingtips safely on wide taxiways.",
          whatItMoves: "20-wheel main landing gear brakes & live tail view",
        },
        {
          controlName: "Mid-Deck Flight Deck Placement",
          howEngineered:
            "Placed halfway between the main and upper passenger decks—higher than an A320, yet lower than a 747—for comfortable runway judgment.",
          whatItMoves: "Pilot eye height & twin-stair cabin access",
        },
      ],
    },
    signatureFeature: {
      title: "Full-Length Double Deck & 22 Wheels",
      caption: "Two full passenger stories stretch from nose to tail atop 22 giant tires.",
      photoQuery: "Airbus A380 Emirates",
    },
  },

  // ================= CARGO GIANTS =================
  {
    id: "c130",
    manufacturer: "Lockheed Martin",
    fleetCategory: "Cargo Giant",
    model: "C-130J Super Hercules",
    nickname: "All-Terrain Lifter",
    status: "In Service",
    firstFlight: "1954",
    productionYears: "1954–Present",
    wikipediaTitle: "Lockheed_Martin_C-130J_Super_Hercules",
    cruiseMach: "671 km/h (417 mph)",
    maxRange: "3,334 km (2,070 mi)",
    passengerCapacity: "92 Troops / 20 Tons Cargo",
    wingspan: "40.4 m (132.6 ft)",
    length: "34.4 m (112.8 ft)",
    hangarModelId: "cargo",
    kidSummary:
      "The ultimate heavy-duty adventure plane—able to carry firetrucks, Antarctic supplies, or rescue boats and land on dirt, snow, or short islands.",
    historicalFacts: [
      "Holds the record as the longest continuously produced military aircraft in history—over 70 years!",
      "Hurricane Hunter Hercules planes fly straight into the eye of hurricanes to measure storm winds.",
      "With giant skis bolted onto its wheels, it lands on deep polar ice in Antarctica!",
    ],
    notableAirlines: ["Hurricane Hunters", "Antarctic Science Fleets", "70+ Nations"],
    engineSpec: {
      models: ["4 × Rolls-Royce AE 2100D3 Turboprop"],
      configuration: "4 × Wing-Mounted 6-Blade Turboprop",
      engineCount: 4,
      thrustPerEngine: "4,637 shp per engine",
      bypassRatio: "6-Blade Scimitar Composite Prop",
      fanDiameter: "4.11 m (13.5 ft propeller)",
      howEngineWorks:
        "Jet turbines spin curved 6-blade carbon propellers that can tilt flat or backward in seconds—allowing the C-130 to back up on the ground in reverse!",
      photoQuery: "C-130J Super Hercules propeller",
    },
    cockpitSpec: {
      flightControlSystem: "Hydraulic Boost + Lower Chin Viewing Glass",
      crewSize: "2 Pilots + Loadmaster",
      displayTech: "4 Glass LCDs + Dual Holographic HUDs",
      photoQuery: "C-130J cockpit",
      controls: [
        {
          controlName: "4 Propeller Pitch & Reverse Throttles",
          howEngineered:
            "Pulling all 4 throttles behind the idle stop twists the propeller blades backward, blasting wind forward to stop on tiny dirt strips—or back into parking spots!",
          whatItMoves: "6-blade Dowty R391 composite propellers",
        },
        {
          controlName: "Greenhouse Lower Chin Windows",
          howEngineered:
            "Extra glass panes right down by the pilots' rudder pedals let them see short gravel runways and airdrop targets directly beneath their boots.",
          whatItMoves: "Downward terrain visibility",
        },
        {
          controlName: "Heavy Horned Dual Yokes",
          howEngineered:
            "Built tough with high-grip horn handles so pilots can wrestle crosswinds while landing 70 tons on rough snow or sand.",
          whatItMoves: "Tall vertical rudder & high-wing ailerons",
        },
        {
          controlName: "Airdrop & Ramp Master Switch",
          howEngineered:
            "Green/Red jump-light and cargo ramp switches coordinate with the rear loadmaster to slide pallets out mid-air by parachute.",
          whatItMoves: "Rear hydraulic cargo door & ramp",
        },
      ],
    },
    signatureFeature: {
      title: "Rear Drive-On Cargo Ramp & Skis",
      caption: "Belly ramp opens flat to the dirt or drops straight open mid-flight for parachute supply drops.",
      photoQuery: "C-130 Hercules cargo ramp",
    },
  },
  {
    id: "c17",
    manufacturer: "Boeing",
    fleetCategory: "Cargo Giant",
    model: "Boeing C-17 Globemaster III",
    nickname: "Jet Freighter Giant",
    status: "In Service",
    firstFlight: "1991",
    productionYears: "1991–2015",
    wikipediaTitle: "Boeing_C-17_Globemaster_III",
    cruiseMach: "Mach 0.76",
    maxRange: "4,480 km (heavy payload)",
    passengerCapacity: "77.5 Tons Cargo / Tanks",
    wingspan: "51.75 m (169.8 ft)",
    length: "53.0 m (174 ft)",
    hangarModelId: "cargo",
    kidSummary:
      "A giant 4-engine jet freighter that flies with fighter-style control sticks and HUDs—capable of landing an entire battle tank onto a short 1,000-meter airstrip!",
    historicalFacts: [
      "Unlike other giant cargo planes, the C-17 replaces the steering yoke with a fighter-style center stick!",
      "Its jet thrust reversers blow exhaust UPWARD and forward so it doesn't kick up rocks—and it can even back up hills!",
      "Its flaps sit directly in the hot jet exhaust blast ('externally blown flaps') to create super-strong lift at slow speeds.",
    ],
    notableAirlines: ["U.S. Air Force", "Royal Air Force", "Indian Air Force", "RAAF"],
    engineSpec: {
      models: ["Pratt & Whitney F117-PW-100 (PW2000)"],
      configuration: "4 × Underwing High-Bypass Turbofan",
      engineCount: 4,
      thrustPerEngine: "180 kN (40,440 lbf)",
      bypassRatio: "6.0:1",
      fanDiameter: "1.99 m (78.5 in)",
      howEngineWorks:
        "Uses four Boeing 757 engines paired with special upward-angled thrust reversers and titanium flaps built to bathe right inside hot jet exhaust!",
      photoQuery: "Boeing C-17 Globemaster III",
    },
    cockpitSpec: {
      flightControlSystem: "Quad-Digital Fly-by-Wire Fighter Stick",
      crewSize: "2 Pilots + 1 Loadmaster",
      displayTech: "4 Glass MFDs + Dual Fighter-Style HUDs",
      photoQuery: "C-17 Globemaster cockpit",
      controls: [
        {
          controlName: "Fighter-Style Center Stick",
          howEngineered:
            "First giant cargo jet to dump the bulky yoke for a sleek fighter stick! Leaves the view of the screens wide open and enables effortless one-handed landings.",
          whatItMoves: "Externally blown flaps, spoilers & T-tail via fly-by-wire",
        },
        {
          controlName: "4-Engine Upward Thrust Reversers",
          howEngineered:
            "Pilots can even pop all four reversers mid-flight during steep combat descents to drop like an elevator without overspeeding!",
          whatItMoves: "Upward/forward engine blocker doors",
        },
        {
          controlName: "Dual Heads-Up Displays (HUD)",
          howEngineered:
            "Lets both pilots keep their eyes locked outside on tiny dirt airstrips while tracking exact steep descent angles.",
          whatItMoves: "Transparent flight-path projection",
        },
        {
          controlName: "Hydraulic Ramp & Kneeling Gear",
          howEngineered:
            "Can compress its 14 wheels to 'kneel' lower to the tarmac so heavy trucks roll straight up the rear ramp easily.",
          whatItMoves: "Main landing gear struts & rear ramp",
        },
      ],
    },
    signatureFeature: {
      title: "Externally Blown Titanium Flaps",
      caption: "Giant titanium flaps drop straight into the hot jet blast to bend thrust downward for short landings.",
      photoQuery: "C-17 Globemaster flaps",
    },
  },
  {
    id: "belugaxl",
    manufacturer: "Airbus",
    fleetCategory: "Cargo Giant",
    model: "Airbus BelugaXL (A330-743L)",
    nickname: "Smiling Whale Cargo",
    status: "In Service",
    firstFlight: "2018",
    productionYears: "2018–2023",
    wikipediaTitle: "Airbus_BelugaXL",
    cruiseMach: "Mach 0.79",
    maxRange: "4,300 km (2,670 mi)",
    passengerCapacity: "51 Tons (Two A350 Wings!)",
    wingspan: "60.3 m (197.8 ft)",
    length: "63.1 m (207 ft)",
    hangarModelId: "cargo",
    kidSummary:
      "Painted with smiling eyes and a cheerful whale grin, the BelugaXL is built to swallow two giant Airbus A350 wings inside its gigantic forehead!",
    historicalFacts: [
      "Airbus employees voted on the smiling whale face paint scheme—it won by a landslide!",
      "Engineers lowered the entire cockpit underneath the cargo floor so the giant forehead swings open upward without disconnecting flight wires.",
      "Its tail has extra vertical endplates to keep the massive bubble fuselage steady in crosswinds.",
    ],
    notableAirlines: ["Airbus Transport International"],
    engineSpec: {
      models: ["Rolls-Royce Trent 700"],
      configuration: "2 × Underwing High-Bypass Turbofan",
      engineCount: 2,
      thrustPerEngine: "316 kN (71,100 lbf)",
      bypassRatio: "5.0:1",
      fanDiameter: "2.47 m (97.4 in)",
      howEngineWorks:
        "Two proven Rolls-Royce Trent 700 turbofans lift the giant bulbous cargo hull between Airbus factories across Europe.",
      photoQuery: "Airbus BelugaXL",
    },
    cockpitSpec: {
      flightControlSystem: "Airbus Fly-by-Wire Side-Stick (Lowered Deck)",
      crewSize: "2 Pilots + Loadmaster",
      displayTech: "Airbus A330 Glass EFIS/ECAM Suite",
      photoQuery: "Airbus Beluga cockpit",
      controls: [
        {
          controlName: "Lower-Deck Side-Stick Cockpit",
          howEngineered:
            "By placing the entire cockpit downstairs beneath the cargo nose, the giant upper forehead door swings open safely without touching a single cockpit wire!",
          whatItMoves: "A330 wings, spoilers & boosted tail surfaces",
        },
        {
          controlName: "Crosswind-Compensated Rudder",
          howEngineered:
            "Because the giant whale body catches side wind like a sail, extra rudder boost and twin stabilizer endplates help keep it straight on landing.",
          whatItMoves: "Enlarged vertical rudder",
        },
        {
          controlName: "Automated Forehead Door Latching",
          howEngineered:
            "Hydraulic locks secure the massive 14-meter-tall nose shell tight and verify pressurized seals before takeoff.",
          whatItMoves: "Upper forehead cargo door",
        },
        {
          controlName: "Common A330 Thrust & ECAM",
          howEngineered:
            "Pilots use familiar A330 levers and screens, making transition training super fast.",
          whatItMoves: "Twin Trent 700 engines",
        },
      ],
    },
    signatureFeature: {
      title: "Lowered Flight Deck & Whale Forehead",
      caption: "Cockpit sits downstairs so the smiling whale's entire forehead hinges open to load whole wings.",
      photoQuery: "Airbus BelugaXL open nose",
    },
  },
  {
    id: "an225",
    manufacturer: "Antonov",
    fleetCategory: "Cargo Giant",
    model: "Antonov An-225 Mriya",
    nickname: "6-Engine Sky Titan",
    status: "Retired / Historic",
    firstFlight: "1988",
    productionYears: "1988 (1 Built)",
    wikipediaTitle: "Antonov_An-225_Mriya",
    cruiseMach: "800 km/h (Mach 0.75)",
    maxRange: "15,400 km (empty)",
    passengerCapacity: "250 Tons Record Payload",
    wingspan: "88.4 m (290 ft)",
    length: "84.0 m (275 ft)",
    hangarModelId: "jumbo",
    kidSummary:
      "The heaviest airplane ever flown in human history! Powered by SIX jet engines with a wingspan nearly as wide as a football field and 32 landing wheels.",
    historicalFacts: [
      "'Mriya' means 'Dream' in Ukrainian; it was originally built in 1988 to carry the Buran space shuttle piggyback.",
      "Its 88.4-meter wingspan is wider than the Wright Brothers' entire first flight distance!",
      "Carried record single-piece cargo loads like 190-ton power-plant generators and giant wind-turbine blades.",
    ],
    notableAirlines: ["Antonov Airlines"],
    engineSpec: {
      models: ["6 × Progress D-18T High-Bypass Turbofan"],
      configuration: "6 × Underwing High-Bypass Turbofan",
      engineCount: 6,
      thrustPerEngine: "229.5 kN (51,600 lbf) × 6",
      bypassRatio: "5.7:1",
      fanDiameter: "2.33 m (91.7 in)",
      howEngineWorks:
        "Six massive turbofans bolted beneath an 88-meter wing generated 1,377 kN of combined takeoff thrust to heave 640 tons into the sky!",
      photoQuery: "Antonov An-225 Mriya",
    },
    cockpitSpec: {
      flightControlSystem: "Quad-Redundant Hydraulic + Analog/EFIS",
      crewSize: "6 Crew (2 Pilots, 2 Flight Engineers, Navigator, Radio)",
      displayTech: "Classic 6-Engine Gauge Wall + Dual Pilot Stations",
      photoQuery: "Antonov An-225 cockpit",
      controls: [
        {
          controlName: "6-Lever Mega Throttle Pedestal",
          howEngineered:
            "Six chunky levers lined up side by side—one of the widest throttle quadrants ever built—managed by two flight engineers and the pilots!",
          whatItMoves: "6 D-18T engines & thrust reversers",
        },
        {
          controlName: "Kneeling Nose Gear Switch",
          howEngineered:
            "Drops the twin-nosewheel struts down so the massive 84-meter airplane 'bows' forward onto a rolling ramp for loading heavy trains and generators.",
          whatItMoves: "4 front nose wheels + hinged nose visor",
        },
        {
          controlName: "32-Wheel Steerable Landing System",
          howEngineered:
            "Rear sets of the 28 main wheels pivot automatically during ground turns so the giant 88m plane doesn't scrub tires off the runway.",
          whatItMoves: "4 nose wheels + 28 main bogie wheels",
        },
        {
          controlName: "Twin-Tail Outboard Rudders",
          howEngineered:
            "Split twin vertical tail fins sit at the tips of the horizontal stabilizer so piggyback spacecraft exhaust flowed cleanly down the middle!",
          whatItMoves: "Twin outboard vertical rudders",
        },
      ],
    },
    signatureFeature: {
      title: "6 Engines, Twin Tail & 32 Wheels",
      caption: "Twin vertical fins at the tail tips kept the roof clear for piggyback space shuttles.",
      photoQuery: "Antonov An-225 Mriya landing",
    },
  },

  // ================= SUPERSONIC =================
  {
    id: "concorde",
    manufacturer: "Aérospatiale / BAC",
    fleetCategory: "Supersonic",
    model: "Concorde",
    nickname: "Mach 2 Passenger Legend",
    status: "Retired / Historic",
    firstFlight: "1969",
    productionYears: "1965–1979",
    wikipediaTitle: "Concorde",
    cruiseMach: "Mach 2.04",
    maxRange: "7,222 km (4,488 mi)",
    passengerCapacity: "92–128",
    wingspan: "25.6 m (84 ft)",
    length: "61.66 m (202 ft)",
    hangarModelId: "supersonic",
    kidSummary:
      "The only successful supersonic passenger airliner—crossing the Atlantic Ocean at 2,179 km/h and arriving in New York 'earlier' on local clocks than when it left London!",
    historicalFacts: [
      "Stretched up to 25 cm longer mid-flight because Mach 2 air friction heated its skin to 127°C!",
      "At 60,000 feet, passengers saw the deep cobalt sky of near-space and the curvature of Earth.",
      "Its iconic needle nose bent downward 12.5 degrees for landing so pilots could see the runway.",
    ],
    notableAirlines: ["British Airways", "Air France", "Braniff (Leased)"],
    engineSpec: {
      models: ["Rolls-Royce/Snecma Olympus 593"],
      configuration: "4 × Variable-Intake Afterburning Turbojet",
      engineCount: 4,
      thrustPerEngine: "169.2 kN (38,050 lbf w/ Reheat)",
      bypassRatio: "0:1 (Pure Turbojet)",
      fanDiameter: "1.21 m (47.7 in)",
      howEngineWorks:
        "Computerized intake ramps inside the square pods slowed Mach 2 air down to subsonic speed before it hit the blades—creating 63% of the total cruise thrust from shockwaves alone!",
      photoQuery: "Concorde Olympus 593",
    },
    cockpitSpec: {
      flightControlSystem: "First Analog Fly-by-Wire in Commercial Aviation",
      crewSize: "3 (Captain, First Officer, Flight Engineer)",
      displayTech: "Mach Meter + Fuel Trim Panel + Classic M-Shaped Yoke",
      photoQuery: "Concorde cockpit",
      controls: [
        {
          controlName: "Droop-Nose & Visor Lever",
          howEngineered:
            "A special 4-position lever next to the pilot lowers the heat-shield visor and bends the entire 12-foot needle nose downward 5° for takeoff and 12.5° for landing!",
          whatItMoves: "Hydraulic nose hinge & retractable quartz visor",
        },
        {
          controlName: "M-Shaped Supersonic Yoke",
          howEngineered:
            "Cut away at the top like a racecar M-wheel so pilots could read every airspeed and pitch dial cleanly during steep 18-degree delta-wing landings.",
          whatItMoves: "6 wing elevons & 2 split rudders via analog fly-by-wire",
        },
        {
          controlName: "4 Afterburner (Reheat) Switches",
          howEngineered:
            "Small guarded switches above the 4 throttles light raw fuel inside the tailpipes for thunderous takeoff and punching past Mach 1.7.",
          whatItMoves: "Olympus 593 afterburner nozzles",
        },
        {
          controlName: "Mach-Trim Fuel Transfer Panel",
          howEngineered:
            "Because Concorde has no tailplane, the Flight Engineer pumped tons of fuel backward into Tank 11 at Mach 2 to keep the delta wing balanced effortlessly!",
          whatItMoves: "13 supersonic trim fuel tanks",
        },
      ],
    },
    signatureFeature: {
      title: "12.5° Droop-Snoot Nose & Ogival Wing",
      caption: "Tilts downward so pilots can see the runway over the steep delta-wing nose-high landing angle.",
      photoQuery: "Concorde droop nose",
    },
  },
];

export const COMMERCIAL_AIRLINES: CommercialAirline[] = [
  // NORTH AMERICA
  {
    id: "united",
    name: "United Airlines",
    iataCode: "UA",
    country: "United States",
    region: "North America",
    status: "Active",
    yearsActive: "1926–Present",
    hubs: "Chicago O'Hare, Newark, Denver, San Francisco",
    wikipediaTitle: "United_Airlines",
    signatureFleet: ["Boeing 737 MAX", "Boeing 757", "Boeing 767", "Boeing 777", "Boeing 787", "Airbus A321neo"],
    kidFact: "Started in 1926 flying airmail in open-cockpit biplanes across America; today operates nearly every Boeing family!",
    accentColor: "#1D4ED8",
  },
  {
    id: "delta",
    name: "Delta Air Lines",
    iataCode: "DL",
    country: "United States",
    region: "North America",
    status: "Active",
    yearsActive: "1925–Present",
    hubs: "Atlanta, Detroit, Minneapolis, Salt Lake City, Seattle",
    wikipediaTitle: "Delta_Air_Lines",
    signatureFleet: ["Airbus A220", "Airbus A321neo", "Airbus A330neo", "Airbus A350", "Boeing 717", "Boeing 757", "Boeing 767"],
    kidFact: "Began in 1925 as Huff Daland Dusters—the world's first aerial crop-dusting fleet—before growing into a massive Boeing & Airbus operator.",
    accentColor: "#B91C1C",
  },
  {
    id: "american",
    name: "American Airlines",
    iataCode: "AA",
    country: "United States",
    region: "North America",
    status: "Active",
    yearsActive: "1926–Present",
    hubs: "Dallas/Fort Worth, Charlotte, Chicago, Miami",
    wikipediaTitle: "American_Airlines",
    signatureFleet: ["Boeing 737", "Boeing 777", "Boeing 787", "Airbus A319", "Airbus A321"],
    kidFact: "Helped invent the legendary DC-3 in the 1930s and flies one of the largest fleets in the world with nearly 1,000 mainline jets.",
    accentColor: "#0284C7",
  },
  {
    id: "southwest",
    name: "Southwest Airlines",
    iataCode: "WN",
    country: "United States",
    region: "North America",
    status: "Active",
    yearsActive: "1967–Present",
    hubs: "Dallas Love Field, Denver, Las Vegas, Chicago Midway",
    wikipediaTitle: "Southwest_Airlines",
    signatureFleet: ["Boeing 737-700", "Boeing 737-800", "Boeing 737 MAX 8"],
    kidFact: "Flies an all-Boeing 737 fleet of over 800 jets, including special planes painted like killer whales, state flags, and canyon sunsets!",
    accentColor: "#EA580C",
  },
  {
    id: "jetblue",
    name: "JetBlue",
    iataCode: "B6",
    country: "United States",
    region: "North America",
    status: "Active",
    yearsActive: "1998–Present",
    hubs: "New York JFK, Boston, Fort Lauderdale",
    wikipediaTitle: "JetBlue",
    signatureFleet: ["Airbus A220", "Airbus A320", "Airbus A321LR"],
    kidFact: "Gives every Airbus A320 and A220 a playful blue tail design and a funny airplane pun name like 'Blue Skies Ahead'.",
    accentColor: "#0369A1",
  },
  {
    id: "alaska",
    name: "Alaska Airlines",
    iataCode: "AS",
    country: "United States",
    region: "North America",
    status: "Active",
    yearsActive: "1932–Present",
    hubs: "Seattle, Anchorage, Portland, San Francisco",
    wikipediaTitle: "Alaska_Airlines",
    signatureFleet: ["Boeing 737 NG", "Boeing 737 MAX", "Boeing 787"],
    kidFact: "Famous for flying to icy Alaskan towns without roads and painting salmon, Star Wars, and Disney art on its Boeing 737s.",
    accentColor: "#0F766E",
  },
  {
    id: "aircanada",
    name: "Air Canada",
    iataCode: "AC",
    country: "Canada",
    region: "North America",
    status: "Active",
    yearsActive: "1937–Present",
    hubs: "Toronto Pearson, Montreal, Vancouver",
    wikipediaTitle: "Air_Canada",
    signatureFleet: ["Airbus A220", "Airbus A320", "Airbus A330", "Boeing 737 MAX", "Boeing 777", "Boeing 787"],
    kidFact: "Canada's flag carrier flies the sleek maple-leaf Airbus A220—which was originally designed right in Montreal!",
    accentColor: "#DC2626",
  },
  {
    id: "panam",
    name: "Pan American World Airways (Pan Am)",
    iataCode: "PA",
    country: "United States",
    region: "North America",
    status: "Historic / Merged",
    yearsActive: "1927–1991",
    hubs: "New York JFK (Worldport), Miami, San Francisco",
    wikipediaTitle: "Pan_American_World_Airways",
    signatureFleet: ["Boeing 707", "Boeing 727", "Boeing 747", "Airbus A300", "Airbus A310"],
    kidFact: "Pan Am launched both the Boeing 707 AND the Boeing 747 jumbo jet, painting its famous blue globe on the tails of 'Clipper' planes.",
    accentColor: "#0284C7",
  },
  {
    id: "twa",
    name: "Trans World Airlines (TWA)",
    iataCode: "TW",
    country: "United States",
    region: "North America",
    status: "Historic / Merged",
    yearsActive: "1930–2001",
    hubs: "New York JFK (TWA Flight Center), St. Louis",
    wikipediaTitle: "Trans_World_Airlines",
    signatureFleet: ["Boeing 707", "Boeing 727", "Boeing 747", "Boeing 757", "Boeing 767", "Boeing 717"],
    kidFact: "Built a breathtaking bird-winged terminal at JFK Airport in 1962 that is now a retro hotel with a real plane parked outside!",
    accentColor: "#B91C1C",
  },
  {
    id: "eastern",
    name: "Eastern Air Lines",
    iataCode: "EA",
    country: "United States",
    region: "North America",
    status: "Historic / Merged",
    yearsActive: "1926–1991",
    hubs: "Miami, Atlanta, New York LaGuardia",
    wikipediaTitle: "Eastern_Air_Lines",
    signatureFleet: ["Boeing 727", "Boeing 757", "Airbus A300"],
    kidFact: "Led by World War I flying ace Eddie Rickenbacker, Eastern was the first North American airline to fly the Airbus A300 and launch the Boeing 757.",
    accentColor: "#0369A1",
  },
  {
    id: "braniff",
    name: "Braniff International",
    iataCode: "BN",
    country: "United States",
    region: "North America",
    status: "Historic / Merged",
    yearsActive: "1928–1982",
    hubs: "Dallas/Fort Worth, Kansas City",
    wikipediaTitle: "Braniff_International_Airways",
    signatureFleet: ["Boeing 707", "Boeing 727", "Boeing 747", "Concorde"],
    kidFact: "Broke the 'plain white airplane' rule in 1965 by painting jets bright orange, lime green, turquoise, and even hiring artist Alexander Calder!",
    accentColor: "#EA580C",
  },
  {
    id: "northwest",
    name: "Northwest Airlines",
    iataCode: "NW",
    country: "United States",
    region: "North America",
    status: "Historic / Merged",
    yearsActive: "1926–2010",
    hubs: "Minneapolis, Detroit, Tokyo Narita",
    wikipediaTitle: "Northwest_Airlines",
    signatureFleet: ["Boeing 747", "Boeing 757", "Airbus A320", "Airbus A330"],
    kidFact: "Famous for its bold red tail compass pointing northwest and pioneering early transpacific flights over Alaska to Tokyo.",
    accentColor: "#DC2626",
  },

  // EUROPE
  {
    id: "britishairways",
    name: "British Airways",
    iataCode: "BA",
    country: "United Kingdom",
    region: "Europe",
    status: "Active",
    yearsActive: "1974–Present (BOAC 1939)",
    hubs: "London Heathrow, London Gatwick",
    wikipediaTitle: "British_Airways",
    signatureFleet: ["Airbus A320", "Airbus A350", "Airbus A380", "Boeing 777", "Boeing 787", "Concorde"],
    kidFact: "Flew the supersonic Concorde at Mach 2 across the Atlantic and operated one of the world's largest Boeing 747 fleets!",
    accentColor: "#1E3A8A",
  },
  {
    id: "lufthansa",
    name: "Lufthansa",
    iataCode: "LH",
    country: "Germany",
    region: "Europe",
    status: "Active",
    yearsActive: "1953–Present (1926 roots)",
    hubs: "Frankfurt, Munich",
    wikipediaTitle: "Lufthansa",
    signatureFleet: ["Airbus A320", "Airbus A340", "Airbus A350", "Airbus A380", "Boeing 747"],
    kidFact: "Its crane logo dates back to 1918! Today Lufthansa is one of the very few airlines still flying passenger Boeing 747-8s AND Airbus A380s.",
    accentColor: "#1E293B",
  },
  {
    id: "airfrance",
    name: "Air France",
    iataCode: "AF",
    country: "France",
    region: "Europe",
    status: "Active",
    yearsActive: "1933–Present",
    hubs: "Paris Charles de Gaulle, Paris Orly",
    wikipediaTitle: "Air_France",
    signatureFleet: ["Airbus A220", "Airbus A320", "Airbus A330", "Airbus A350", "Boeing 777", "Boeing 787", "Concorde"],
    kidFact: "Helped launch both the very first Airbus A300 and the supersonic Concorde, sporting a winged seahorse emblem on every jet.",
    accentColor: "#1D4ED8",
  },
  {
    id: "klm",
    name: "KLM Royal Dutch Airlines",
    iataCode: "KL",
    country: "Netherlands",
    region: "Europe",
    status: "Active",
    yearsActive: "1919–Present",
    hubs: "Amsterdam Schiphol",
    wikipediaTitle: "KLM",
    signatureFleet: ["Airbus A321neo", "Airbus A330", "Boeing 737", "Boeing 777", "Boeing 787"],
    kidFact: "Founded in October 1919, KLM is the oldest airline in the world still operating under its original name—and its sky-blue planes are unmistakable!",
    accentColor: "#0284C7",
  },
  {
    id: "ryanair",
    name: "Ryanair",
    iataCode: "FR",
    country: "Ireland",
    region: "Europe",
    status: "Active",
    yearsActive: "1984–Present",
    hubs: "Dublin, London Stansted, Milan Bergamo",
    wikipediaTitle: "Ryanair",
    signatureFleet: ["Boeing 737"],
    kidFact: "Europe's largest airline group operates hundreds of bright-yellow-harp Boeing 737s with rapid 25-minute airport turnarounds.",
    accentColor: "#1E40AF",
  },
  {
    id: "easyjet",
    name: "easyJet",
    iataCode: "U2",
    country: "United Kingdom",
    region: "Europe",
    status: "Active",
    yearsActive: "1995–Present",
    hubs: "London Gatwick, London Luton, Milan, Geneva",
    wikipediaTitle: "EasyJet",
    signatureFleet: ["Airbus A319", "Airbus A320", "Airbus A321neo"],
    kidFact: "Painted in bright signal orange, easyJet flies over 330 Airbus single-aisle jets across Europe.",
    accentColor: "#EA580C",
  },
  {
    id: "turkish",
    name: "Turkish Airlines",
    iataCode: "TK",
    country: "Turkey",
    region: "Europe",
    status: "Active",
    yearsActive: "1933–Present",
    hubs: "Istanbul Airport",
    wikipediaTitle: "Turkish_Airlines",
    signatureFleet: ["Airbus A321neo", "Airbus A330", "Airbus A350", "Boeing 737", "Boeing 777", "Boeing 787"],
    kidFact: "Holds the world record for flying to more countries (over 125!) than any other commercial airline on Earth.",
    accentColor: "#DC2626",
  },
  {
    id: "swiss",
    name: "SWISS (and historic Swissair)",
    iataCode: "LX",
    country: "Switzerland",
    region: "Europe",
    status: "Active",
    yearsActive: "2002–Present (Swissair 1931–2002)",
    hubs: "Zurich, Geneva",
    wikipediaTitle: "Swiss_International_Air_Lines",
    signatureFleet: ["Airbus A220", "Airbus A320neo", "Airbus A330", "Airbus A340", "Airbus A350", "Boeing 777"],
    kidFact: "First airline in the world to fly the Airbus A220, carrying the crisp white Swiss cross on every bright red tail.",
    accentColor: "#DC2626",
  },
  {
    id: "sabena",
    name: "Sabena",
    iataCode: "SN",
    country: "Belgium",
    region: "Europe",
    status: "Historic / Merged",
    yearsActive: "1923–2001",
    hubs: "Brussels Airport",
    wikipediaTitle: "Sabena",
    signatureFleet: ["Boeing 707", "Boeing 737", "Boeing 747", "Airbus A310", "Airbus A330", "Airbus A340"],
    kidFact: "One of the earliest European airlines (1923); it pioneered air routes to Africa and even operated city-center helicopter shuttles in the 1950s.",
    accentColor: "#0284C7",
  },

  // MIDDLE EAST
  {
    id: "emirates",
    name: "Emirates",
    iataCode: "EK",
    country: "United Arab Emirates",
    region: "Middle East",
    status: "Active",
    yearsActive: "1985–Present",
    hubs: "Dubai International (DXB)",
    wikipediaTitle: "Emirates_(airline)",
    signatureFleet: ["Airbus A380", "Airbus A350", "Boeing 777"],
    kidFact: "The only airline flying giant wide-bodies exclusively—operating over 115 double-deck Airbus A380s and 130+ Boeing 777s!",
    accentColor: "#B91C1C",
  },
  {
    id: "qatar",
    name: "Qatar Airways",
    iataCode: "QR",
    country: "Qatar",
    region: "Middle East",
    status: "Active",
    yearsActive: "1993–Present",
    hubs: "Doha Hamad International",
    wikipediaTitle: "Qatar_Airways",
    signatureFleet: ["Airbus A350", "Airbus A380", "Airbus A320", "Boeing 777", "Boeing 787"],
    kidFact: "Was the global launch airline for the Airbus A350 and sports a desert Oryx antelope on every sleek grey-and-burgundy tail.",
    accentColor: "#881337",
  },
  {
    id: "etihad",
    name: "Etihad Airways",
    iataCode: "EY",
    country: "United Arab Emirates",
    region: "Middle East",
    status: "Active",
    yearsActive: "2003–Present",
    hubs: "Abu Dhabi",
    wikipediaTitle: "Etihad_Airways",
    signatureFleet: ["Airbus A321", "Airbus A350", "Airbus A380", "Boeing 777", "Boeing 787"],
    kidFact: "Geometric golden desert-dune tail facets decorate its Airbus A350s and 787 Dreamliners.",
    accentColor: "#B45309",
  },

  // ASIA-PACIFIC
  {
    id: "singapore",
    name: "Singapore Airlines",
    iataCode: "SQ",
    country: "Singapore",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1972–Present",
    hubs: "Singapore Changi",
    wikipediaTitle: "Singapore_Airlines",
    signatureFleet: ["Airbus A350", "Airbus A380", "Boeing 737 MAX", "Boeing 777", "Boeing 787"],
    kidFact: "Launched the first commercial Airbus A380 flight in 2007 and flies the world's longest nonstop air route on its A350-900ULR!",
    accentColor: "#1E3A8A",
  },
  {
    id: "ana",
    name: "ANA (All Nippon Airways)",
    iataCode: "NH",
    country: "Japan",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1952–Present",
    hubs: "Tokyo Haneda, Tokyo Narita",
    wikipediaTitle: "All_Nippon_Airways",
    signatureFleet: ["Boeing 787 Dreamliner", "Boeing 777", "Boeing 767", "Airbus A320neo", "Airbus A380"],
    kidFact: "Was the world's very first airline to fly the Boeing 787 Dreamliner—and painted three A380s as giant smiling sea turtles for Hawaii!",
    accentColor: "#0284C7",
  },
  {
    id: "jal",
    name: "Japan Airlines (JAL)",
    iataCode: "JL",
    country: "Japan",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1951–Present",
    hubs: "Tokyo Haneda, Tokyo Narita",
    wikipediaTitle: "Japan_Airlines",
    signatureFleet: ["Airbus A350", "Boeing 737", "Boeing 767", "Boeing 777", "Boeing 787"],
    kidFact: "Uses a famous 'Tsurumaru' red crane logo and flies both the Airbus A350-1000 and Boeing 787 across the Pacific.",
    accentColor: "#DC2626",
  },
  {
    id: "cathay",
    name: "Cathay Pacific",
    iataCode: "CX",
    country: "Hong Kong",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1946–Present",
    hubs: "Hong Kong International",
    wikipediaTitle: "Cathay_Pacific",
    signatureFleet: ["Airbus A321neo", "Airbus A330", "Airbus A350", "Boeing 747", "Boeing 777"],
    kidFact: "Founded by two World War II cargo pilots in 1946 with a single DC-3 named 'Betsy'—now flies A350s and 777s around the globe.",
    accentColor: "#0F766E",
  },
  {
    id: "indigo",
    name: "IndiGo",
    iataCode: "6E",
    country: "India",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "2006–Present",
    hubs: "Delhi, Mumbai, Bengaluru",
    wikipediaTitle: "IndiGo",
    signatureFleet: ["Airbus A320neo", "Airbus A321neo", "Airbus A350"],
    kidFact: "One of the biggest Airbus A320neo operators on Earth, with over 350 sleek white-and-indigo jets flying across Asia and beyond.",
    accentColor: "#1D4ED8",
  },
  {
    id: "airindia",
    name: "Air India",
    iataCode: "AI",
    country: "India",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1932–Present",
    hubs: "Delhi, Mumbai",
    wikipediaTitle: "Air_India",
    signatureFleet: ["Airbus A320neo", "Airbus A350", "Boeing 777", "Boeing 787"],
    kidFact: "Started in 1932 when aviator J.R.D. Tata piloted a tiny single-engine mail plane from Karachi to Mumbai!",
    accentColor: "#B91C1C",
  },
  {
    id: "qantas",
    name: "Qantas",
    iataCode: "QF",
    country: "Australia",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1920–Present",
    hubs: "Sydney, Melbourne, Brisbane, Perth",
    wikipediaTitle: "Qantas",
    signatureFleet: ["Airbus A220", "Airbus A330", "Airbus A380", "Boeing 737", "Boeing 787"],
    kidFact: "The 'Flying Kangaroo' started in 1920 in the Australian Outback—making it the world's third-oldest airline!",
    accentColor: "#DC2626",
  },
  {
    id: "korean",
    name: "Korean Air",
    iataCode: "KE",
    country: "South Korea",
    region: "Asia-Pacific",
    status: "Active",
    yearsActive: "1969–Present",
    hubs: "Seoul Incheon",
    wikipediaTitle: "Korean_Air",
    signatureFleet: ["Airbus A220", "Airbus A330", "Airbus A380", "Boeing 747", "Boeing 777", "Boeing 787"],
    kidFact: "Painted in calming celadon sky-blue, Korean Air flies both the Boeing 747-8 jumbo and Airbus A380 superjumbo.",
    accentColor: "#0284C7",
  },

  // LATIN AMERICA & AFRICA
  {
    id: "latam",
    name: "LATAM Airlines",
    iataCode: "LA",
    country: "Chile / Brazil",
    region: "Latin America",
    status: "Active",
    yearsActive: "1929 (LAN) / 2012–Present",
    hubs: "Santiago, São Paulo, Lima, Bogotá",
    wikipediaTitle: "LATAM_Airlines",
    signatureFleet: ["Airbus A320", "Airbus A321", "Boeing 767", "Boeing 777", "Boeing 787"],
    kidFact: "Crosses the towering snow-capped Andes mountains daily and connects South America to Easter Island in the deep Pacific.",
    accentColor: "#4338CA",
  },
  {
    id: "varig",
    name: "Varig",
    iataCode: "RG",
    country: "Brazil",
    region: "Latin America",
    status: "Historic / Merged",
    yearsActive: "1927–2006",
    hubs: "Rio de Janeiro, São Paulo",
    wikipediaTitle: "Varig",
    signatureFleet: ["Boeing 707", "Boeing 727", "Boeing 737", "Boeing 747", "Boeing 767", "Boeing 777"],
    kidFact: "Brazil's first commercial airline (1927) whose iconic compass-rose tail logo flew every Boeing generation from the 707 to the 777.",
    accentColor: "#1D4ED8",
  },
  {
    id: "ethiopian",
    name: "Ethiopian Airlines",
    iataCode: "ET",
    country: "Ethiopia",
    region: "Africa",
    status: "Active",
    yearsActive: "1945–Present",
    hubs: "Addis Ababa Bole",
    wikipediaTitle: "Ethiopian_Airlines",
    signatureFleet: ["Airbus A350", "Boeing 737 MAX", "Boeing 777", "Boeing 787"],
    kidFact: "Africa's largest airline was the very first carrier on the continent to fly both the Boeing 787 Dreamliner and the Airbus A350!",
    accentColor: "#15803D",
  },
  {
    id: "saa",
    name: "South African Airways",
    iataCode: "SA",
    country: "South Africa",
    region: "Africa",
    status: "Active",
    yearsActive: "1934–Present",
    hubs: "Johannesburg O.R. Tambo",
    wikipediaTitle: "South_African_Airways",
    signatureFleet: ["Airbus A320", "Airbus A330", "Airbus A340", "Boeing 747"],
    kidFact: "Once operated Boeing 747SP 'Special Performance' jets capable of taking off from high-altitude Johannesburg and flying straight to London!",
    accentColor: "#D97706",
  },
];

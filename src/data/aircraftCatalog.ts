export type AircraftModelId =
  | "biplane"
  | "mustang"
  | "fighter"
  | "airliner"
  | "jumbo"
  | "trijet"
  | "supersonic"
  | "cargo";

export type AircraftPartId =
  | "wings"
  | "fuselage"
  | "cockpit"
  | "propulsion"
  | "tail"
  | "gear";

export interface AircraftPartGuide {
  id: AircraftPartId;
  label: string;
  role: string;
  kidFact: string;
}

export interface AircraftSpec {
  id: AircraftModelId;
  name: string;
  nickname: string;
  category: string;
  era: string;
  firstFlight: string;
  topSpeedKmh: number;
  topSpeedLabel: string;
  wingspanM: number;
  wingspanLabel: string;
  ceilingFt: string;
  engineModel: string;
  engineThrust: string;
  engineConfig: string;
  bypassRatio: string;
  defaultLivery: string;
  liveryOptions: { name: string; primary: string; accent: string }[];
  kidSummary: string;
  howItFlies: string;
  historicalFacts: string[];
  sampleImage?: string;
  parts: Record<AircraftPartId, AircraftPartGuide>;
}

export const AIRCRAFT_CATALOG: AircraftSpec[] = [
  {
    id: "biplane",
    name: "Stearman Kaydet Biplane",
    nickname: "Biplane",
    category: "Biplane",
    era: "1930s · Golden Age of Flight",
    firstFlight: "1934",
    topSpeedKmh: 200,
    topSpeedLabel: "200 km/h (124 mph)",
    wingspanM: 9.8,
    wingspanLabel: "9.8 m (32 ft)",
    ceilingFt: "11,200 ft",
    engineModel: "Continental R-670 Radial",
    engineThrust: "220 hp (7 cylinders)",
    engineConfig: "1 × Air-Cooled Radial Piston",
    bypassRatio: "Wood Prop",
    defaultLivery: "#B91C1C",
    liveryOptions: [
      { name: "Barnstormer Red", primary: "#B91C1C", accent: "#FEF3C7" },
      { name: "Trainer Yellow", primary: "#D97706", accent: "#1E3A8A" },
      { name: "Royal Blue", primary: "#1D4ED8", accent: "#F8FAFC" },
    ],
    kidSummary:
      "With two stacked wings braced by struts and wires, biplanes could take off from short grass fields and perform dizzying airshow loop-the-loops.",
    howItFlies:
      "Stacking two wings creates huge lift at slow speeds, making the plane super nimble and easy to turn tightly in the sky.",
    historicalFacts: [
      "More than 10,000 Stearman biplanes were built, and nearly every World War II pilot learned to fly in one first.",
      "Its open cockpit meant pilots wore leather helmets, wool scarves, and goggles to block the rushing wind.",
      "A big 7-cylinder radial engine sits right behind a carved wooden propeller that pulls the plane forward.",
    ],
    sampleImage: "/src/assets/images/ar_sample_biplane_1796276702215.jpg",
    parts: {
      wings: {
        id: "wings",
        label: "Stacked Twin Wings",
        role: "Double-deck lift generation",
        kidFact:
          "Wooden struts hold the top and bottom wings apart so both catch air and create strong lift even at gentle speeds.",
      },
      fuselage: {
        id: "fuselage",
        label: "Fabric-Covered Fuselage",
        role: "Lightweight central body",
        kidFact:
          "Early biplanes stretched tight cotton fabric over a metal tube skeleton and painted it with glossy weatherproof dope.",
      },
      cockpit: {
        id: "cockpit",
        label: "Open Tandem Cockpits",
        role: "Pilot & instructor seats",
        kidFact:
          "Two open seats sit behind curved windshields—an instructor sat in front while the student pilot steered from behind.",
      },
      propulsion: {
        id: "propulsion",
        label: "Radial Engine & Wood Prop",
        role: "Air-cooled thrust",
        kidFact:
          "7 cylinders arranged in a circle around the nose stay cool in the rushing air as the wooden propeller spins.",
      },
      tail: {
        id: "tail",
        label: "Rounded Rudder & Tailplane",
        role: "Yaw & pitch balance",
        kidFact:
          "The rounded tail fin acts like feathers on an arrow, keeping the biplane pointed straight through bumpy wind.",
      },
      gear: {
        id: "gear",
        label: "Fixed Fairing Landing Gear",
        role: "Grass-runway shock absorption",
        kidFact:
          "Teardrop wheel covers called 'spats' smooth out the airflow around the big tires during flight.",
      },
    },
  },
  {
    id: "mustang",
    name: "P-51D Mustang",
    nickname: "Prop Fighter",
    category: "Prop Fighter",
    era: "1940s · High-Speed Piston Era",
    firstFlight: "1940",
    topSpeedKmh: 703,
    topSpeedLabel: "703 km/h (437 mph)",
    wingspanM: 11.3,
    wingspanLabel: "11.3 m (37 ft)",
    ceilingFt: "41,900 ft",
    engineModel: "Packard V-1650-7 Merlin V-12",
    engineThrust: "1,490 hp Supercharged",
    engineConfig: "1 × Liquid-Cooled V-12",
    bypassRatio: "4-Blade Prop",
    defaultLivery: "#CBD5E1",
    liveryOptions: [
      { name: "Polished Silver", primary: "#CBD5E1", accent: "#DC2626" },
      { name: "Olive Drab", primary: "#4D7C0F", accent: "#FACC15" },
      { name: "Reno Gold", primary: "#F59E0B", accent: "#0F172A" },
    ],
    kidSummary:
      "Sleek, polished aluminum and powered by a roaring V-12 Merlin engine, the Mustang was designed from scratch in just 102 days.",
    howItFlies:
      "Its smooth laminar-flow wings cut drag dramatically, letting a single 4-blade propeller push it past 700 km/h.",
    historicalFacts: [
      "The famous Red Tails (Tuskegee Airmen) painted their Mustang tails bright red and became legendary escort pilots.",
      "Under its belly sits a square radiator scoop that actually creates a tiny bit of extra jet-like thrust when hot air exits.",
      "Its clear bubble canopy gave pilots a full 360-degree view of the sky above and behind them.",
    ],
    sampleImage: "/src/assets/images/ar_sample_mustang_1796276702540.jpg",
    parts: {
      wings: {
        id: "wings",
        label: "Laminar-Flow Wings",
        role: "Low-drag high-speed lift",
        kidFact:
          "The wing's thickest curve sits farther back than older planes, letting air glide smoothly with far less drag.",
      },
      fuselage: {
        id: "fuselage",
        label: "Aluminum Monocoque Body",
        role: "Streamlined airframe & radiator",
        kidFact:
          "That scoop under the belly cools the giant V-12 engine and uses warm exhaust air to push the plane slightly faster.",
      },
      cockpit: {
        id: "cockpit",
        label: "360° Bubble Canopy",
        role: "All-around visibility",
        kidFact:
          "Molded from a single sheet of clear acrylic glass, the bubble canopy has no heavy metal bars blocking the pilot's view.",
      },
      propulsion: {
        id: "propulsion",
        label: "4-Blade Propeller & V-12",
        role: "1,490 horsepower pull",
        kidFact:
          "Four wide blades bite the air like giant spinning wings, driven by a supercharged 12-cylinder liquid-cooled engine.",
      },
      tail: {
        id: "tail",
        label: "Red-Stripe Dorsal Tail",
        role: "High-speed directional control",
        kidFact:
          "A curved fillet ahead of the tail fin keeps the Mustang steady during steep high-speed dives.",
      },
      gear: {
        id: "gear",
        label: "Retractable Main Gear",
        role: "Tucked-away wheels",
        kidFact:
          "Right after takeoff, hydraulic pistons fold the wheels inward into the wings so they don't slow the plane down.",
      },
    },
  },
  {
    id: "fighter",
    name: "F-22 Raptor Stealth Fighter",
    nickname: "Stealth Fighter",
    category: "Fighter Jet",
    era: "1997–Present · 5th-Gen Supersonic",
    firstFlight: "1997",
    topSpeedKmh: 2414,
    topSpeedLabel: "2,414 km/h (Mach 2.25)",
    wingspanM: 13.6,
    wingspanLabel: "13.6 m (44.5 ft)",
    ceilingFt: "65,000 ft",
    engineModel: "2 × Pratt & Whitney F119-PW-100",
    engineThrust: "156 kN × 2 w/ Thrust Vectoring",
    engineConfig: "2 × Vectoring Afterburning Turbofan",
    bypassRatio: "0.3:1 (Supercruise)",
    defaultLivery: "#475569",
    liveryOptions: [
      { name: "Stealth Raptor Grey", primary: "#475569", accent: "#94A3B8" },
      { name: "Aggressor Arctic", primary: "#CBD5E1", accent: "#1E293B" },
      { name: "Thunderbird Red", primary: "#F8FAFC", accent: "#DC2626" },
    ],
    kidSummary:
      "Built with sharp diamond-shaped edges to bounce radar waves away, the F-22 can cruise faster than sound without even lighting its afterburners!",
    howItFlies:
      "Paddles on its twin jet exhausts tilt up and down (thrust vectoring) so the Raptor can flip nose-over-tail tighter than normal wings allow.",
    historicalFacts: [
      "The golden tint on its frameless canopy comes from microscopic indium-tin-oxide metal coating that stops radar from peeking inside.",
      "Its pilot flies with a pressure-sensing side-stick and HOTAS throttle—never taking hands off the controls in combat.",
      "All fuel tanks and gear fold cleanly behind sawtooth doors so the outer skin stays smooth to radar.",
    ],
    parts: {
      wings: {
        id: "wings",
        label: "Diamond Cropped-Delta Wings",
        role: "Supersonic lift & radar stealth",
        kidFact:
          "Notice how the front and back wing edges match angles with the tail fins to scatter radar beams away from enemy dishes.",
      },
      fuselage: {
        id: "fuselage",
        label: "Chined Stealth Fuselage",
        role: "Smooth radar-deflecting body",
        kidFact:
          "Sharp side ridges called chines blend the nose straight into the wings, creating extra lift during steep climbs.",
      },
      cockpit: {
        id: "cockpit",
        label: "Gold-Tinted Frameless Canopy",
        role: "HOTAS + Glass MFD Cockpit",
        kidFact:
          "One giant molded bubble canopy with zero metal arches gives the pilot an unobstructed view of the entire sky.",
      },
      propulsion: {
        id: "propulsion",
        label: "Twin Thrust-Vectoring Nozzles",
        role: "Up/down steering jet exhaust",
        kidFact:
          "Rectangular exhaust paddles tilt 20 degrees up or down to push the jet's tail into super-tight acrobatic flips.",
      },
      tail: {
        id: "tail",
        label: "Twin Canted Vertical Tails",
        role: "Agile supersonic yaw control",
        kidFact:
          "Tilting both tail fins outward at 28 degrees bounces radar sideways while keeping huge steering power at slow speeds.",
      },
      gear: {
        id: "gear",
        label: "Sawtooth-Door Tricycle Gear",
        role: "Flush-stowed landing gear",
        kidFact:
          "Even the landing gear doors have zigzag sawtooth edges so radar waves can't bounce straight back.",
      },
    },
  },
  {
    id: "airliner",
    name: "Airbus A350 / Boeing 787 Twinjet",
    nickname: "Twinjet (737–787 / A320–A350)",
    category: "Commercial Airliner",
    era: "1980s–Present · Modern Twinjets",
    firstFlight: "2013",
    topSpeedKmh: 945,
    topSpeedLabel: "945 km/h (Mach 0.85)",
    wingspanM: 64.8,
    wingspanLabel: "64.8 m (212 ft)",
    ceilingFt: "43,100 ft",
    engineModel: "Rolls-Royce Trent XWB / GEnx-1B",
    engineThrust: "338–432 kN per engine",
    engineConfig: "2 × Ultra-High-Bypass Turbofan",
    bypassRatio: "9.6:1",
    defaultLivery: "#F8FAFC",
    liveryOptions: [
      { name: "Cobalt Sky", primary: "#F8FAFC", accent: "#0284C7" },
      { name: "Sunset Coral", primary: "#F8FAFC", accent: "#EA580C" },
      { name: "Emerald Pacific", primary: "#F8FAFC", accent: "#059669" },
    ],
    kidSummary:
      "Built mostly from super-strong carbon fiber instead of heavy metal, modern twin-engine jets like the Boeing 777/787 and Airbus A350/A320neo fly halfway around Earth quietly.",
    howItFlies:
      "Swept wings with upturned winglets tame swirling wingtip air, while giant high-bypass turbofans sip fuel quietly.",
    historicalFacts: [
      "Upward-curving winglets at the tips reduce fuel burn by up to 5% by stopping wasteful air whirlpools.",
      "In flight, flexible composite wings actually bend upward by several meters like giant bird wings!",
      "Each underwing turbofan engine can pull in over a ton of air every single second.",
    ],
    sampleImage: "/src/assets/images/ar_sample_airliner_1796276703278.jpg",
    parts: {
      wings: {
        id: "wings",
        label: "Swept Composite Wings & Winglets",
        role: "Efficient transonic lift",
        kidFact:
          "Sweeping the wings backward delays shockwaves near the speed of sound, and the curled tips smooth out wingtip vortices.",
      },
      fuselage: {
        id: "fuselage",
        label: "Pressurized Carbon Cabin",
        role: "Passenger & cargo tube",
        kidFact:
          "At 40,000 feet the air outside is freezing and thin, so the cabin seals tight and pumps warm breathable air inside.",
      },
      cockpit: {
        id: "cockpit",
        label: "Fly-by-Wire Flight Deck",
        role: "Digital glass cockpit",
        kidFact:
          "Modern airliners use computers and crisp LCD displays to help pilots steer smoothly through clouds and crosswinds.",
      },
      propulsion: {
        id: "propulsion",
        label: "Twin High-Bypass Turbofans",
        role: "338–432 kN quiet thrust",
        kidFact:
          "Most of the thrust comes from the huge front fan blowing cool air around the hot jet core—making it powerful and quiet.",
      },
      tail: {
        id: "tail",
        label: "Swept Vertical Stabilizer",
        role: "Cruise stability & trim",
        kidFact:
          "The tall tail holds the rudder and balances the airplane even if one engine slows down.",
      },
      gear: {
        id: "gear",
        label: "Multi-Wheel Bogie Gear",
        role: "Heavy landing cushion",
        kidFact:
          "Nitrogen-filled struts and multiple tires spread out hundreds of tons of landing weight safely across the runway.",
      },
    },
  },
  {
    id: "jumbo",
    name: "Boeing 747 / Airbus A380 Jumbo",
    nickname: "4-Engine Jumbo (747 / A380)",
    category: "Commercial Airliner",
    era: "1969–Present · Double-Deck Giants",
    firstFlight: "1969",
    topSpeedKmh: 988,
    topSpeedLabel: "988 km/h (Mach 0.855)",
    wingspanM: 68.4,
    wingspanLabel: "68.4–79.8 m (224–262 ft)",
    ceilingFt: "45,100 ft",
    engineModel: "GEnx-2B / Rolls-Royce Trent 900",
    engineThrust: "296–340 kN × 4",
    engineConfig: "4 × Underwing High-Bypass Turbofan",
    bypassRatio: "8.7:1",
    defaultLivery: "#F8FAFC",
    liveryOptions: [
      { name: "Pan Am / Classic", primary: "#F8FAFC", accent: "#0284C7" },
      { name: "Lufthansa Navy", primary: "#F8FAFC", accent: "#1E3A8A" },
      { name: "Emirates Gold", primary: "#F8FAFC", accent: "#B91C1C" },
    ],
    kidSummary:
      "Double-deck giants of the skies! Featuring an unmistakable upstairs deck and four thunderous underwing turbofans built to lift over 500 travelers across oceans.",
    howItFlies:
      "Four massive engines slung forward on swept wings balance the giant upper-deck fuselage and deliver immense takeoff power.",
    historicalFacts: [
      "The Boeing 747 cockpit sits upstairs in the hump so the entire nose on cargo versions can swing open upward.",
      "The Airbus A380 carries up to 853 passengers on two full-length decks with 22 landing wheels underneath.",
      "Over 1,570 Boeing 747s and 251 Airbus A380s have connected continents worldwide.",
    ],
    parts: {
      wings: {
        id: "wings",
        label: "Giant Swept Quad-Pod Wings",
        role: "Ultra-heavy lift",
        kidFact:
          "Four engines hang forward of the wing edge to prevent wing flutter at high cruising speeds.",
      },
      fuselage: {
        id: "fuselage",
        label: "Double-Deck Wide Fuselage",
        role: "Upstairs & downstairs cabins",
        kidFact:
          "A grand spiral or straight staircase inside connects the main deck to the upper lounge deck.",
      },
      cockpit: {
        id: "cockpit",
        label: "Elevated Upper Flight Deck",
        role: "High-altitude command",
        kidFact:
          "Pilots sit nearly 9 meters above the runway—higher than a two-story house!",
      },
      propulsion: {
        id: "propulsion",
        label: "Four High-Bypass Turbofans",
        role: "1,200+ kN combined thrust",
        kidFact:
          "Four GEnx or Trent engines work together to push over 440 tons off the ground in under 45 seconds.",
      },
      tail: {
        id: "tail",
        label: "Towering Jumbo Tail Fin",
        role: "Directional control",
        kidFact:
          "Standing over 19 meters tall, the tail fin holds giant hydraulic rudders and fuel trim piping.",
      },
      gear: {
        id: "gear",
        label: "Multi-Bogie Heavy Gear",
        role: "18 to 22 landing tires",
        kidFact:
          "Four main undercarriage legs beneath the belly and wings distribute the jumbo's weight across the runway.",
      },
    },
  },
  {
    id: "trijet",
    name: "Boeing 727 / 717 Rear-Jet",
    nickname: "Rear-Engine T-Tail (727 / 717)",
    category: "Commercial Airliner",
    era: "1963–Present · T-Tail Classics",
    firstFlight: "1963",
    topSpeedKmh: 950,
    topSpeedLabel: "950 km/h (Mach 0.84)",
    wingspanM: 32.9,
    wingspanLabel: "32.9 m (108 ft)",
    ceilingFt: "42,000 ft",
    engineModel: "Pratt & Whitney JT8D / RR BR715",
    engineThrust: "77.4–93.4 kN per engine",
    engineConfig: "3 × Rear Turbofan (S-Duct Center)",
    bypassRatio: "1.0:1 – 4.6:1",
    defaultLivery: "#F8FAFC",
    liveryOptions: [
      { name: "Eastern Silver", primary: "#E2E8F0", accent: "#0284C7" },
      { name: "TWA Crimson", primary: "#F8FAFC", accent: "#B91C1C" },
      { name: "Braniff Pumpkin", primary: "#EA580C", accent: "#FEF3C7" },
    ],
    kidSummary:
      "Classic T-tail airliners with engines mounted right on the rear fuselage—including the 727's famous middle engine fed by an S-duct atop the tail!",
    howItFlies:
      "Keeping engines off the wings lets the wings sit clean and low with huge triple-slotted flaps for short runways.",
    historicalFacts: [
      "The 727 had a built-in rear airstair tucked beneath the center engine so travelers could walk right off onto the tarmac.",
      "Its center #2 engine breathes air from a dorsal scoop above the cabin through an S-shaped pipe.",
      "The Boeing 717 keeps this super-quiet rear-engine T-tail layout alive today in Hawaii and Atlanta!",
    ],
    parts: {
      wings: {
        id: "wings",
        label: "Clean Swept Wings",
        role: "High-lift triple flaps",
        kidFact:
          "With no engines hanging underneath, the entire trailing edge deploys giant flaps for slow, safe landings.",
      },
      fuselage: {
        id: "fuselage",
        label: "Streamlined Narrow Fuselage",
        role: "Quiet forward cabin",
        kidFact:
          "Because the engines sit way back behind the tail, passengers up front hear mostly rushing wind!",
      },
      cockpit: {
        id: "cockpit",
        label: "6-Pane Classic Flight Deck",
        role: "Classic or glass flight deck",
        kidFact:
          "Iconic wrap-around cockpit windows with overhead eyebrow glass let pilots see steep turns clearly.",
      },
      propulsion: {
        id: "propulsion",
        label: "Rear Side Pods + Center S-Duct",
        role: "3-engine rear thrust",
        kidFact:
          "Two turbofans bolt onto the rear sides while a third engine hides inside the tailcone!",
      },
      tail: {
        id: "tail",
        label: "High Swept T-Tail",
        role: "Clear of jet exhaust",
        kidFact:
          "The horizontal stabilizer sits high on top of the vertical fin so engine exhaust never shakes it.",
      },
      gear: {
        id: "gear",
        label: "Short-Stance Tricycle Gear",
        role: "Low tarmac boarding",
        kidFact:
          "Short landing gear keeps the fuselage low enough for built-in boarding stairs.",
      },
    },
  },
  {
    id: "supersonic",
    name: "Concorde Supersonic Jet",
    nickname: "Supersonic (Concorde)",
    category: "Supersonic Jet",
    era: "1969–2003 · Supersonic Passenger Era",
    firstFlight: "1969",
    topSpeedKmh: 2179,
    topSpeedLabel: "2,179 km/h (Mach 2.04)",
    wingspanM: 25.6,
    wingspanLabel: "25.6 m (84 ft)",
    ceilingFt: "60,000 ft",
    engineModel: "Rolls-Royce/Snecma Olympus 593",
    engineThrust: "169.2 kN × 4 (w/ Reheat)",
    engineConfig: "4 × Afterburning Turbojet",
    bypassRatio: "0:1 (Pure Turbojet)",
    defaultLivery: "#F8FAFC",
    liveryOptions: [
      { name: "Concorde White", primary: "#F8FAFC", accent: "#1D4ED8" },
      { name: "Testbed Crimson", primary: "#F8FAFC", accent: "#DC2626" },
      { name: "Mach Obsidian", primary: "#1E293B", accent: "#F59E0B" },
    ],
    kidSummary:
      "Flying twice as fast as the speed of sound, Concorde crossed the Atlantic Ocean from London to New York in under three hours!",
    howItFlies:
      "Its graceful S-curved 'ogival' delta wing creates swirling air lift for slow landings AND slices effortlessly through Mach 2 shockwaves.",
    historicalFacts: [
      "Friction with air at Mach 2 heated Concorde's nose to 127°C, making the entire aluminum plane stretch 25 cm longer mid-flight!",
      "Its famous 'droop snoot' nose tilted downward during takeoff and landing so pilots could see the runway clearly.",
      "At 60,000 feet—twice as high as normal airliners—passengers could actually see the curve of the Earth!",
    ],
    sampleImage: "/src/assets/images/ar_sample_supersonic_1796276702747.jpg",
    parts: {
      wings: {
        id: "wings",
        label: "Ogival Delta Wings",
        role: "Supersonic shockwave & vortex lift",
        kidFact:
          "Notice the gentle S-curve along the front edge! It makes controlled air whirlpools at low speed so Concorde doesn't need flaps.",
      },
      fuselage: {
        id: "fuselage",
        label: "Slim Heat-Resistant Airframe",
        role: "Low supersonic drag",
        kidFact:
          "Painted glossy white to reflect solar heat, the pencil-thin body stretched nearly a foot longer when flying at Mach 2.",
      },
      cockpit: {
        id: "cockpit",
        label: "Droop-Snoot Nose & Visor",
        role: "Takeoff visibility + Mach streamlining",
        kidFact:
          "Pilots lowered the pointed nose 12.5 degrees for landing, then raised it back into a sleek needle once climbing.",
      },
      propulsion: {
        id: "propulsion",
        label: "Four Olympus Afterburners",
        role: "Mach 2 turbojet thrust",
        kidFact:
          "Pairs of rectangular engine pods under the wings used special air-ramp doors to slow supersonic air down before it hit the blades.",
      },
      tail: {
        id: "tail",
        label: "Swept Fin & Fuel Trim Tank",
        role: "Center-of-gravity balancing",
        kidFact:
          "Because Concorde has no horizontal tailplane, it pumped fuel into a tail tank at Mach 2 to keep its balance perfect!",
      },
      gear: {
        id: "gear",
        label: "Tall Narrow Landing Gear",
        role: "High-angle takeoff clearance",
        kidFact:
          "Delta-wing planes tilt nose-high when landing, so Concorde needed extra-tall landing gear plus a tiny tail bumper wheel.",
      },
    },
  },
  {
    id: "cargo",
    name: "C-130 Hercules Lifter",
    nickname: "Cargo Lifter",
    category: "Cargo Lifter",
    era: "1954–Present · Heavy Utility Legend",
    firstFlight: "1954",
    topSpeedKmh: 592,
    topSpeedLabel: "592 km/h (368 mph)",
    wingspanM: 40.4,
    wingspanLabel: "40.4 m (132 ft)",
    ceilingFt: "28,000 ft",
    engineModel: "Rolls-Royce AE 2100D3 Turboprop",
    engineThrust: "4,637 shp × 4",
    engineConfig: "4 × Wing-Mounted Turboprop",
    bypassRatio: "6-Blade Scimitar",
    defaultLivery: "#64748B",
    liveryOptions: [
      { name: "Arctic Rescue", primary: "#E2E8F0", accent: "#EA580C" },
      { name: "Airfield Slate", primary: "#64748B", accent: "#F59E0B" },
      { name: "Forest Ranger", primary: "#475569", accent: "#16A34A" },
    ],
    kidSummary:
      "The ultimate heavy-duty adventure plane—able to carry firetrucks, Antarctic supplies, or rescue boats and land on dirt, snow, or short islands.",
    howItFlies:
      "High-mounted wings keep its four huge propellers safely above gravel and water while giving a wide open cargo floor inside.",
    historicalFacts: [
      "The C-130 holds the record as the longest continuously produced military aircraft in history—over 70 years!",
      "Some special 'Hurricane Hunter' Hercules planes fly straight into the eye of hurricanes to measure storm winds.",
      "With ski attachments on its wheels, it lands on deep polar ice in Antarctica to supply science stations.",
    ],
    parts: {
      wings: {
        id: "wings",
        label: "High-Mounted Broad Wings",
        role: "Heavy lift & ground clearance",
        kidFact:
          "Putting the wings on top of the body leaves the entire belly clear for a huge flat cargo floor and keeps props away from rocks.",
      },
      fuselage: {
        id: "fuselage",
        label: "Wide Cargo Bay & Rear Ramp",
        role: "Roll-on heavy transport",
        kidFact:
          "The back underside folds down into a giant ramp so trucks, boats, or humanitarian crates can drive right inside.",
      },
      cockpit: {
        id: "cockpit",
        label: "Panoramic Greenhouse Cockpit",
        role: "Low-level terrain visibility",
        kidFact:
          "Extra lower windows near the pilots' feet let them see dirt airstrips and drop zones directly below the nose.",
      },
      propulsion: {
        id: "propulsion",
        label: "Four Turboprop Engines",
        role: "Instant rough-field thrust",
        kidFact:
          "Turboprops use jet engines to spin giant propellers, giving instant power for short takeoffs and even reverse braking on landing!",
      },
      tail: {
        id: "tail",
        label: "Towering Vertical Tail",
        role: "Heavy crosswind control",
        kidFact:
          "Standing nearly 12 meters tall, the huge tail gives pilots powerful steering even when carrying heavy cargo.",
      },
      gear: {
        id: "gear",
        label: "Podded Rough-Field Gear",
        role: "Dirt, snow & gravel landings",
        kidFact:
          "Tandem wheels tuck straight up into boxy side pods instead of the wings, keeping the cargo floor completely flat.",
      },
    },
  },
];

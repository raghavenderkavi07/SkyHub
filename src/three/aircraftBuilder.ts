import * as THREE from "three";
import { AircraftModelId, AircraftPartId } from "../data/aircraftCatalog";

export interface BuiltAircraft {
  root: THREE.Group;
  parts: Record<AircraftPartId, THREE.Group>;
  explodeOffsets: Record<AircraftPartId, THREE.Vector3>;
  spinners: THREE.Object3D[];
  afterburners: THREE.Mesh[];
  clickableMeshes: THREE.Object3D[];
  dispose: () => void;
}

function tagPart(group: THREE.Group, partId: AircraftPartId, clickables: THREE.Object3D[]) {
  group.traverse((obj) => {
    obj.userData.partId = partId;
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.layers.enable(1);
      clickables.push(obj);
    }
  });
}

function createExtrudedWing(
  points: [number, number][],
  thickness: number,
  bevel = 0.04
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

function createPropeller(
  blades: number,
  radius: number,
  bladeMat: THREE.Material,
  spinnerMat: THREE.Material
): THREE.Group {
  const propGroup = new THREE.Group();
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 20), spinnerMat);
  spinner.rotation.x = Math.PI / 2;
  spinner.position.z = 0.12;
  propGroup.add(spinner);

  const bladeGeo = new THREE.BoxGeometry(0.11, radius, 0.025);
  for (let i = 0; i < blades; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i / blades) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.y = radius * 0.5;
    blade.rotation.y = 0.28;
    holder.add(blade);
    propGroup.add(holder);
  }
  return propGroup;
}

export function buildProceduralAircraft(
  modelId: AircraftModelId,
  primaryHex: string,
  accentHex: string,
  isSoftwareGl: boolean
): BuiltAircraft {
  const root = new THREE.Group();
  const spinners: THREE.Object3D[] = [];
  const afterburners: THREE.Mesh[] = [];
  const clickableMeshes: THREE.Object3D[] = [];

  const parts: Record<AircraftPartId, THREE.Group> = {
    fuselage: new THREE.Group(),
    wings: new THREE.Group(),
    cockpit: new THREE.Group(),
    propulsion: new THREE.Group(),
    tail: new THREE.Group(),
    gear: new THREE.Group(),
  };

  Object.values(parts).forEach((g) => root.add(g));

  // Calibrated PBR Material Palette (varying roughness >= 0.25 and metalness between adjacent parts)
  const primaryPaint = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(primaryHex),
    metalness: modelId === "mustang" ? 0.85 : 0.22,
    roughness: modelId === "mustang" ? 0.22 : 0.38,
    clearcoat: 0.75,
    clearcoatRoughness: 0.15,
  });

  const accentPaint = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accentHex),
    metalness: 0.3,
    roughness: 0.42,
  });

  const brushedMetal = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    metalness: 0.9,
    roughness: 0.26,
    anisotropy: 0.7,
  });

  const darkAlloy = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.72,
    roughness: 0.52,
  });

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x92400e,
    metalness: 0.05,
    roughness: 0.58,
  });

  const tireRubber = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.05,
    roughness: 0.88,
  });

  const canopyGlass = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.45 : 0.92,
    ior: 1.5,
    thickness: 0.3,
    clearcoat: 1.0,
    depthWrite: false,
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xfb923c,
    transparent: true,
    opacity: 0.88,
  });
  const extraMaterials: THREE.Material[] = [];

  const explodeOffsets: Record<AircraftPartId, THREE.Vector3> = {
    fuselage: new THREE.Vector3(0, 0, 0),
    wings: new THREE.Vector3(0, 1.05, 0),
    cockpit: new THREE.Vector3(0, 1.55, 0.45),
    propulsion: new THREE.Vector3(0, -0.35, 1.55),
    tail: new THREE.Vector3(0, 0.7, -1.65),
    gear: new THREE.Vector3(0, -1.35, 0),
  };

  if (modelId === "biplane") {
    // Fuselage via LatheGeometry (nose +Z, tail -Z)
    const lathePts = [
      new THREE.Vector2(0.01, -2.5),
      new THREE.Vector2(0.16, -2.2),
      new THREE.Vector2(0.38, -0.6),
      new THREE.Vector2(0.46, 0.6),
      new THREE.Vector2(0.42, 1.45),
      new THREE.Vector2(0.01, 1.65),
    ];
    const fuseGeo = new THREE.LatheGeometry(lathePts, 24);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    fuse.scale.set(0.95, 1.08, 1);
    parts.fuselage.add(fuse);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.14, 2.2), accentPaint);
    stripe.position.set(0, 0.04, -0.2);
    parts.fuselage.add(stripe);

    // Stacked Twin Wings
    const wingGeo = createExtrudedWing(
      [
        [-3.4, -0.45],
        [3.4, -0.45],
        [3.2, 0.48],
        [-3.2, 0.48],
      ],
      0.08,
      0.035
    );
    const upperWing = new THREE.Mesh(wingGeo, accentPaint);
    upperWing.position.set(0, 0.85, 0.35);
    const lowerWing = new THREE.Mesh(wingGeo, accentPaint);
    lowerWing.position.set(0, -0.32, 0.25);
    lowerWing.scale.set(0.92, 1, 0.92);
    parts.wings.add(upperWing, lowerWing);

    // Interplane struts
    const strutGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.18, 10);
    [-2.1, -0.75, 0.75, 2.1].forEach((x) => {
      const strut = new THREE.Mesh(strutGeo, primaryPaint);
      strut.position.set(x, 0.26, 0.3);
      parts.wings.add(strut);
    });

    // Open Tandem Cockpits + windshields
    [-0.1, 0.55].forEach((z) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 10, 20), woodMaterial);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(0, 0.46, z);
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.22, 0.18, 16, 1, true, -Math.PI / 2, Math.PI),
        canopyGlass
      );
      glass.position.set(0, 0.52, z + 0.14);
      glass.renderOrder = 2;
      parts.cockpit.add(rim, glass);
    });

    // Radial Engine + Wooden Prop
    const cowling = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.45, 0.42, 22), darkAlloy);
    cowling.rotation.x = Math.PI / 2;
    cowling.position.z = 1.48;
    parts.propulsion.add(cowling);

    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 10), brushedMetal);
      cyl.position.set(Math.cos(angle) * 0.32, Math.sin(angle) * 0.32, 1.5);
      cyl.rotation.z = angle - Math.PI / 2;
      parts.propulsion.add(cyl);
    }

    const prop = createPropeller(2, 1.05, woodMaterial, brushedMetal);
    prop.position.z = 1.72;
    parts.propulsion.add(prop);
    spinners.push(prop);

    // Tail fin & horizontal stabilizers
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [0.95, 0],
          [0.65, 0.85],
          [0.15, 0.8],
        ],
        0.05,
        0.02
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.02, 0.12, -2.35);

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.15, -0.3],
          [1.15, -0.3],
          [0.9, 0.25],
          [-0.9, 0.25],
        ],
        0.05,
        0.02
      ),
      accentPaint
    );
    hStab.position.set(0, 0.1, -2.15);
    parts.tail.add(vFin, hStab);

    // Fixed gear with wheel fairings
    [-0.65, 0.65].forEach((x) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.9, 10), primaryPaint);
      leg.position.set(x * 0.65, -0.68, 0.65);
      leg.rotation.z = x > 0 ? -0.38 : 0.38;
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 18), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -1.05, 0.65);
      const spat = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), primaryPaint);
      spat.scale.set(0.65, 0.9, 1.65);
      spat.position.set(x, -0.96, 0.65);
      parts.gear.add(leg, wheel, spat);
    });
  } else if (modelId === "mustang") {
    const fusePts = [
      new THREE.Vector2(0.01, -2.85),
      new THREE.Vector2(0.18, -2.4),
      new THREE.Vector2(0.42, -0.7),
      new THREE.Vector2(0.48, 0.8),
      new THREE.Vector2(0.36, 1.85),
      new THREE.Vector2(0.01, 2.0),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 28);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    fuse.scale.set(0.88, 1.15, 1);
    parts.fuselage.add(fuse);

    // Belly radiator scoop
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 1.1), darkAlloy);
    scoop.position.set(0, -0.52, -0.35);
    parts.fuselage.add(scoop);

    // Tapered Laminar Wings
    const wingGeo = createExtrudedWing(
      [
        [-3.75, -0.25],
        [3.75, -0.25],
        [3.45, 0.28],
        [0.45, 0.72],
        [-0.45, 0.72],
        [-3.45, 0.28],
      ],
      0.08,
      0.03
    );
    const wings = new THREE.Mesh(wingGeo, primaryPaint);
    wings.position.set(0, -0.18, 0.35);
    parts.wings.add(wings);

    // Invasion stripes
    [-1.4, 1.4].forEach((x) => {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 0.95), accentPaint);
      stripe.position.set(x, -0.18, 0.3);
      parts.wings.add(stripe);
    });

    // Bubble Canopy
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 18), canopyGlass);
    canopy.scale.set(0.85, 0.78, 1.9);
    canopy.position.set(0, 0.48, -0.1);
    canopy.renderOrder = 2;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 1.1), darkAlloy);
    frame.position.set(0, 0.4, -0.1);
    parts.cockpit.add(frame, canopy);

    // 4-Blade Prop + Red Spinner
    const prop = createPropeller(4, 1.12, darkAlloy, accentPaint);
    prop.position.z = 1.96;
    parts.propulsion.add(prop);
    spinners.push(prop);

    // Exhaust stubs
    [-0.36, 0.36].forEach((x) => {
      const exhaust = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.65), darkAlloy);
      exhaust.position.set(x, 0.12, 1.25);
      parts.propulsion.add(exhaust);
    });

    // Red Tail Fin + Horizontal Stabilizers
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [1.05, 0],
          [0.6, 0.95],
          [0.15, 0.9],
        ],
        0.06,
        0.02
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.03, 0.15, -2.65);

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.3, -0.25],
          [1.3, -0.25],
          [1.05, 0.25],
          [-1.05, 0.25],
        ],
        0.05,
        0.02
      ),
      primaryPaint
    );
    hStab.position.set(0, 0.12, -2.4);
    parts.tail.add(vFin, hStab);

    // Landing Gear
    [-0.95, 0.95].forEach((x) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.85, 10), brushedMetal);
      strut.position.set(x, -0.62, 0.55);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.12, 18), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -1.04, 0.55);
      parts.gear.add(strut, wheel);
    });
  } else if (modelId === "fighter") {
    // Twin-Tail Stealth Fighter Jet (F-22 / F-35 style)
    const fusePts = [
      new THREE.Vector2(0.01, -3.15),
      new THREE.Vector2(0.34, -2.5),
      new THREE.Vector2(0.46, -0.5),
      new THREE.Vector2(0.42, 1.35),
      new THREE.Vector2(0.24, 2.35),
      new THREE.Vector2(0.01, 3.05),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 24);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    fuse.scale.set(1.25, 0.72, 1);
    parts.fuselage.add(fuse);

    // Side radar-deflecting chines & intakes
    [-0.52, 0.52].forEach((x) => {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 1.8), darkAlloy);
      intake.position.set(x, -0.05, 0.45);
      parts.fuselage.add(intake);
    });

    // Cropped Diamond Delta Wings
    const wingGeo = createExtrudedWing(
      [
        [0.45, 0.95],
        [3.15, -0.95],
        [3.15, -1.55],
        [0.45, -1.75],
        [-0.45, -1.75],
        [-3.15, -1.55],
        [-3.15, -0.95],
        [-0.45, 0.95],
      ],
      0.06,
      0.02
    );
    const wings = new THREE.Mesh(wingGeo, primaryPaint);
    wings.position.y = -0.08;
    parts.wings.add(wings);

    // Gold-tinted Stealth Bubble Canopy
    const stealthCanopyMat = canopyGlass.clone();
    stealthCanopyMat.color.setHex(0xfbbf24);
    extraMaterials.push(stealthCanopyMat);
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), stealthCanopyMat);
    canopy.scale.set(0.9, 0.72, 2.25);
    canopy.position.set(0, 0.34, 1.15);
    canopy.renderOrder = 2;
    parts.cockpit.add(canopy);

    // Twin Thrust-Vectoring Nozzles + Afterburners
    [-0.28, 0.28].forEach((x) => {
      const nozzle = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.65), darkAlloy);
      nozzle.position.set(x, -0.02, -2.85);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.85, 16), glowMat);
      flame.rotation.x = -Math.PI / 2;
      flame.position.set(x, -0.02, -3.45);
      afterburners.push(flame);
      parts.propulsion.add(nozzle, flame);
    });

    // Twin Canted Vertical Tails + Horizontal Stabilators
    [-0.55, 0.55].forEach((x) => {
      const vFin = new THREE.Mesh(
        createExtrudedWing(
          [
            [0, 0],
            [1.15, 0],
            [0.65, 0.95],
            [0.1, 0.9],
          ],
          0.05,
          0.015
        ),
        accentPaint
      );
      vFin.rotation.z = Math.PI / 2;
      vFin.rotation.y = Math.PI / 2;
      vFin.rotation.x = x > 0 ? -0.42 : 0.42;
      vFin.position.set(x, 0.14, -2.9);
      parts.tail.add(vFin);
    });

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.65, -0.55],
          [1.65, -0.55],
          [0.55, 0.2],
          [-0.55, 0.2],
        ],
        0.045,
        0.015
      ),
      primaryPaint
    );
    hStab.position.set(0, -0.05, -2.55);
    parts.tail.add(hStab);

    // Tricycle Gear
    const nWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 14), tireRubber);
    nWheel.rotation.z = Math.PI / 2;
    nWheel.position.set(0, -0.82, 1.75);
    parts.gear.add(nWheel);
    [-0.72, 0.72].forEach((x) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.68, 10), brushedMetal);
      strut.position.set(x, -0.48, -0.65);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 14), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -0.82, -0.65);
      parts.gear.add(strut, wheel);
    });
  } else if (modelId === "airliner") {
    // Sleek Wide-body Fuselage
    const fusePts = [
      new THREE.Vector2(0.01, -3.55),
      new THREE.Vector2(0.18, -3.1),
      new THREE.Vector2(0.48, -1.7),
      new THREE.Vector2(0.52, 1.85),
      new THREE.Vector2(0.36, 2.75),
      new THREE.Vector2(0.01, 3.15),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 32);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    parts.fuselage.add(fuse);

    const bellyBand = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 3.3, 28, 1, false, Math.PI * 0.65, Math.PI * 0.7), accentPaint);
    bellyBand.rotation.x = Math.PI / 2;
    bellyBand.position.z = 0.15;
    parts.fuselage.add(bellyBand);

    // Swept Wings + Winglets
    const leftWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [0.35, 0.85],
          [3.9, -0.95],
          [3.9, -1.35],
          [0.35, -0.35],
        ],
        0.09,
        0.03
      ),
      primaryPaint
    );
    const rightWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [-0.35, 0.85],
          [-3.9, -0.95],
          [-3.9, -1.35],
          [-0.35, -0.35],
        ],
        0.09,
        0.03
      ),
      primaryPaint
    );
    leftWing.position.y = -0.15;
    rightWing.position.y = -0.15;

    [-3.88, 3.88].forEach((x) => {
      const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.58, 0.42), accentPaint);
      winglet.position.set(x, 0.1, -1.12);
      winglet.rotation.z = x > 0 ? -0.25 : 0.25;
      parts.wings.add(winglet);
    });
    parts.wings.add(leftWing, rightWing);

    // Flight Deck Wraparound Glass
    const windshield = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.45, 0.28, 20, 1, false, -Math.PI * 0.35, Math.PI * 0.7), darkAlloy);
    windshield.position.set(0, 0.2, 2.52);
    windshield.rotation.x = 0.52;
    parts.cockpit.add(windshield);

    // Twin High-Bypass Turbofan Nacelles
    [-1.45, 1.45].forEach((x) => {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.72), brushedMetal);
      pylon.position.set(x, -0.32, 0.15);
      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 1.05, 24), accentPaint);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(x, -0.48, 0.25);

      const fan = new THREE.Group();
      fan.position.set(x, -0.48, 0.72);
      const hub = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.2, 16), brushedMetal);
      hub.rotation.x = Math.PI / 2;
      fan.add(hub);
      for (let b = 0; b < 8; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.02), brushedMetal);
        blade.rotation.z = (b / 8) * Math.PI * 2;
        blade.position.set(Math.cos((b / 8) * Math.PI * 2) * 0.14, Math.sin((b / 8) * Math.PI * 2) * 0.14, 0);
        fan.add(blade);
      }
      spinners.push(fan);

      const coreGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.14, 16), glowMat);
      coreGlow.rotation.x = Math.PI / 2;
      coreGlow.position.set(x, -0.48, -0.32);
      afterburners.push(coreGlow);

      parts.propulsion.add(pylon, nacelle, fan, coreGlow);
    });

    // Swept Tail Fin + Horizontal Tail
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [1.35, 0],
          [0.55, 1.35],
          [-0.1, 1.3],
        ],
        0.07,
        0.025
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.03, 0.3, -3.25);

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.55, -0.45],
          [1.55, -0.45],
          [0.45, 0.35],
          [-0.45, 0.35],
        ],
        0.06,
        0.02
      ),
      primaryPaint
    );
    hStab.position.set(0, 0.15, -2.95);
    parts.tail.add(vFin, hStab);

    // Tricycle Bogie Gear
    const noseStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 10), brushedMetal);
    noseStrut.position.set(0, -0.68, 2.05);
    const noseWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.14, 16), tireRubber);
    noseWheel.rotation.z = Math.PI / 2;
    noseWheel.position.set(0, -1.04, 2.05);
    parts.gear.add(noseStrut, noseWheel);

    [-0.78, 0.78].forEach((x) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.76, 10), brushedMetal);
      strut.position.set(x, -0.64, -0.2);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 16), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -1.04, -0.2);
      parts.gear.add(strut, wheel);
    });
  } else if (modelId === "jumbo") {
    // 4-Engine Double-Deck Jumbo Jet (Boeing 747 / Airbus A380 style)
    const fusePts = [
      new THREE.Vector2(0.01, -3.75),
      new THREE.Vector2(0.22, -3.25),
      new THREE.Vector2(0.56, -1.7),
      new THREE.Vector2(0.6, 1.85),
      new THREE.Vector2(0.42, 2.95),
      new THREE.Vector2(0.01, 3.35),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 32);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    parts.fuselage.add(fuse);

    // Iconic Upper-Deck Hump
    const humpPts = [
      new THREE.Vector2(0.01, 0.2),
      new THREE.Vector2(0.36, 0.65),
      new THREE.Vector2(0.42, 1.85),
      new THREE.Vector2(0.32, 2.55),
      new THREE.Vector2(0.01, 2.95),
    ];
    const humpGeo = new THREE.LatheGeometry(humpPts, 24);
    humpGeo.rotateX(Math.PI / 2);
    const hump = new THREE.Mesh(humpGeo, primaryPaint);
    hump.position.set(0, 0.36, 0);
    hump.scale.set(0.85, 0.92, 1);
    parts.fuselage.add(hump);

    const cheatline = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.1, 4.4), accentPaint);
    cheatline.position.set(0, 0.04, 0.15);
    parts.fuselage.add(cheatline);

    // Broad Swept Wings
    const leftWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [0.4, 0.95],
          [4.35, -1.2],
          [4.35, -1.6],
          [0.4, -0.45],
        ],
        0.1,
        0.03
      ),
      primaryPaint
    );
    const rightWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [-0.4, 0.95],
          [-4.35, -1.2],
          [-4.35, -1.6],
          [-0.4, -0.45],
        ],
        0.1,
        0.03
      ),
      primaryPaint
    );
    leftWing.position.y = -0.18;
    rightWing.position.y = -0.18;
    [-4.32, 4.32].forEach((x) => {
      const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.38), accentPaint);
      winglet.position.set(x, 0.05, -1.36);
      winglet.rotation.z = x > 0 ? -0.22 : 0.22;
      parts.wings.add(winglet);
    });
    parts.wings.add(leftWing, rightWing);

    // Upper Flight Deck Windows
    const windshield = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.35, 0.24, 20, 1, false, -Math.PI * 0.35, Math.PI * 0.7),
      darkAlloy
    );
    windshield.position.set(0, 0.62, 2.55);
    windshield.rotation.x = 0.5;
    parts.cockpit.add(windshield);

    // Four Underwing High-Bypass Turbofans
    [
      { x: -1.45, z: 0.28 },
      { x: 1.45, z: 0.28 },
      { x: -2.75, z: -0.42 },
      { x: 2.75, z: -0.42 },
    ].forEach(({ x, z }) => {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.28, 0.72), brushedMetal);
      pylon.position.set(x, -0.34, z - 0.1);
      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.95, 22), accentPaint);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(x, -0.5, z);

      const fan = new THREE.Group();
      fan.position.set(x, -0.5, z + 0.44);
      const hub = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 14), brushedMetal);
      hub.rotation.x = Math.PI / 2;
      fan.add(hub);
      for (let b = 0; b < 8; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.21, 0.02), brushedMetal);
        blade.rotation.z = (b / 8) * Math.PI * 2;
        blade.position.set(
          Math.cos((b / 8) * Math.PI * 2) * 0.12,
          Math.sin((b / 8) * Math.PI * 2) * 0.12,
          0
        );
        fan.add(blade);
      }
      spinners.push(fan);

      const coreGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.14, 14), glowMat);
      coreGlow.rotation.x = Math.PI / 2;
      coreGlow.position.set(x, -0.5, z - 0.5);
      afterburners.push(coreGlow);

      parts.propulsion.add(pylon, nacelle, fan, coreGlow);
    });

    // Towering Jumbo Tail
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [1.45, 0],
          [0.6, 1.55],
          [-0.1, 1.5],
        ],
        0.08,
        0.025
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.04, 0.35, -3.45);

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.75, -0.45],
          [1.75, -0.45],
          [0.5, 0.38],
          [-0.5, 0.38],
        ],
        0.06,
        0.02
      ),
      primaryPaint
    );
    hStab.position.set(0, 0.16, -3.15);
    parts.tail.add(vFin, hStab);

    // Multi-Bogie Gear
    const nWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.16, 14), tireRubber);
    nWheel.rotation.z = Math.PI / 2;
    nWheel.position.set(0, -1.04, 2.25);
    parts.gear.add(nWheel);
    [-0.78, 0.78, -0.35, 0.35].forEach((x, idx) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 14), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -1.04, idx < 2 ? -0.15 : -0.55);
      parts.gear.add(wheel);
    });
  } else if (modelId === "trijet") {
    // Classic T-Tail Trijet (Boeing 727 / 717)
    const fusePts = [
      new THREE.Vector2(0.01, -3.25),
      new THREE.Vector2(0.24, -2.75),
      new THREE.Vector2(0.42, -1.5),
      new THREE.Vector2(0.44, 1.85),
      new THREE.Vector2(0.28, 2.65),
      new THREE.Vector2(0.01, 2.95),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 28);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    parts.fuselage.add(fuse);

    const cheatline = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.09, 3.9), accentPaint);
    cheatline.position.set(0, 0.04, 0.1);
    parts.fuselage.add(cheatline);

    // Clean Swept Wings (no underwing engines)
    const leftWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [0.32, 0.55],
          [3.35, -1.05],
          [3.35, -1.42],
          [0.32, -0.5],
        ],
        0.08,
        0.025
      ),
      primaryPaint
    );
    const rightWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [-0.32, 0.55],
          [-3.35, -1.05],
          [-3.35, -1.42],
          [-0.32, -0.5],
        ],
        0.08,
        0.025
      ),
      primaryPaint
    );
    leftWing.position.y = -0.18;
    rightWing.position.y = -0.18;
    parts.wings.add(leftWing, rightWing);

    // Classic Flight Deck Windows
    const windshield = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.36, 0.24, 18, 1, false, -Math.PI * 0.35, Math.PI * 0.7),
      darkAlloy
    );
    windshield.position.set(0, 0.18, 2.45);
    windshield.rotation.x = 0.52;
    parts.cockpit.add(windshield);

    // Rear Side Twin Nacelles + Center S-Duct Engine
    [-0.62, 0.62].forEach((x) => {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.65), brushedMetal);
      pylon.position.set(x * 0.65, 0.08, -2.05);
      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 1.05, 20), accentPaint);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(x, 0.08, -2.05);
      const fan = new THREE.Group();
      fan.position.set(x, 0.08, -1.55);
      const hub = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 12), brushedMetal);
      hub.rotation.x = Math.PI / 2;
      fan.add(hub);
      spinners.push(fan);
      const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.12, 12), glowMat);
      glow.rotation.x = Math.PI / 2;
      glow.position.set(x, 0.08, -2.6);
      afterburners.push(glow);
      parts.propulsion.add(pylon, nacelle, fan, glow);
    });

    // Center S-Duct Intake + Exhaust
    const sDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.85, 18), accentPaint);
    sDuct.rotation.x = Math.PI / 2;
    sDuct.position.set(0, 0.52, -2.15);
    const centerExhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.16, 14), glowMat);
    centerExhaust.rotation.x = Math.PI / 2;
    centerExhaust.position.set(0, 0.12, -3.28);
    afterburners.push(centerExhaust);
    parts.propulsion.add(sDuct, centerExhaust);

    // High T-Tail
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [1.2, 0],
          [0.45, 1.35],
          [-0.2, 1.3],
        ],
        0.07,
        0.02
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.03, 0.35, -3.05);

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.35, -0.35],
          [1.35, -0.35],
          [0.4, 0.32],
          [-0.4, 0.32],
        ],
        0.055,
        0.02
      ),
      primaryPaint
    );
    hStab.position.set(0, 1.55, -3.35);
    parts.tail.add(vFin, hStab);

    // Short Tricycle Gear
    const nWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 14), tireRubber);
    nWheel.rotation.z = Math.PI / 2;
    nWheel.position.set(0, -0.82, 2.0);
    parts.gear.add(nWheel);
    [-0.65, 0.65].forEach((x) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.2, 14), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -0.82, -0.2);
      parts.gear.add(wheel);
    });
  } else if (modelId === "supersonic") {
    // Needle-nose Concorde Delta Jet
    const fusePts = [
      new THREE.Vector2(0.01, -3.75),
      new THREE.Vector2(0.24, -2.8),
      new THREE.Vector2(0.32, 1.55),
      new THREE.Vector2(0.22, 2.45),
      new THREE.Vector2(0.01, 3.65),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 28);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    fuse.scale.set(0.88, 1.05, 1);
    parts.fuselage.add(fuse);

    // Ogival Delta Wings
    const deltaWing = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 1.7],
          [2.75, -2.55],
          [2.75, -2.95],
          [0.3, -2.55],
          [-0.3, -2.55],
          [-2.75, -2.95],
          [-2.75, -2.55],
        ],
        0.07,
        0.025
      ),
      primaryPaint
    );
    deltaWing.position.y = -0.14;
    parts.wings.add(deltaWing);

    // Droop-snoot cockpit visor
    const visor = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.2, 20), primaryPaint);
    visor.rotation.x = Math.PI / 2 + 0.12;
    visor.position.set(0, -0.04, 3.02);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.55), darkAlloy);
    glass.position.set(0, 0.22, 2.15);
    glass.rotation.x = 0.25;
    parts.cockpit.add(visor, glass);

    // Twin-pair underwing Olympus jet pods + glowing afterburners
    [-0.95, 0.95].forEach((x) => {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 1.7), darkAlloy);
      pod.position.set(x, -0.32, -1.75);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.72, 16), glowMat);
      flame.rotation.x = -Math.PI / 2;
      flame.position.set(x, -0.32, -2.85);
      afterburners.push(flame);
      parts.propulsion.add(pod, flame);
    });

    // Swept Tall Fin
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [1.65, 0],
          [0.55, 1.25],
          [0.05, 1.2],
        ],
        0.06,
        0.02
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.03, 0.18, -3.55);
    parts.tail.add(vFin);

    // Tall Narrow Gear
    const nStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.85, 10), brushedMetal);
    nStrut.position.set(0, -0.62, 1.9);
    const nWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 14), tireRubber);
    nWheel.rotation.z = Math.PI / 2;
    nWheel.position.set(0, -1.05, 1.9);
    parts.gear.add(nStrut, nWheel);
    [-0.65, 0.65].forEach((x) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.82, 10), brushedMetal);
      strut.position.set(x, -0.62, -1.1);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 16), tireRubber);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -1.04, -1.1);
      parts.gear.add(strut, wheel);
    });
  } else {
    // Heavy Cargo Lifter (C-130 Hercules)
    const fusePts = [
      new THREE.Vector2(0.01, -3.15),
      new THREE.Vector2(0.28, -2.5),
      new THREE.Vector2(0.64, -1.0),
      new THREE.Vector2(0.68, 1.45),
      new THREE.Vector2(0.48, 2.25),
      new THREE.Vector2(0.01, 2.55),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 28);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, primaryPaint);
    fuse.scale.set(1.05, 1.0, 1);
    parts.fuselage.add(fuse);

    // Side gear sponsons
    [-0.72, 0.72].forEach((x) => {
      const sponson = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.42, 1.65), accentPaint);
      sponson.position.set(x, -0.38, -0.15);
      parts.fuselage.add(sponson);
    });

    // High-mounted Broad Wings
    const wing = new THREE.Mesh(
      createExtrudedWing(
        [
          [-4.2, -0.1],
          [4.2, -0.1],
          [3.9, 0.42],
          [0.75, 0.85],
          [-0.75, 0.85],
          [-3.9, 0.42],
        ],
        0.11,
        0.035
      ),
      primaryPaint
    );
    wing.position.set(0, 0.58, 0.35);
    parts.wings.add(wing);

    // Greenhouse Cockpit
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.44, 20, 16), canopyGlass);
    glass.scale.set(1.05, 0.65, 1.25);
    glass.position.set(0, 0.25, 1.95);
    glass.renderOrder = 2;
    parts.cockpit.add(glass);

    // Four Turboprop Engines
    [-2.5, -1.35, 1.35, 2.5].forEach((x) => {
      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 1.15, 16), accentPaint);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(x, 0.48, 0.75);
      const prop = createPropeller(4, 0.68, darkAlloy, brushedMetal);
      prop.position.set(x, 0.48, 1.35);
      spinners.push(prop);
      parts.propulsion.add(nacelle, prop);
    });

    // Towering Tail
    const vFin = new THREE.Mesh(
      createExtrudedWing(
        [
          [0, 0],
          [1.25, 0],
          [0.8, 1.65],
          [0.15, 1.6],
        ],
        0.08,
        0.025
      ),
      accentPaint
    );
    vFin.rotation.z = Math.PI / 2;
    vFin.rotation.y = Math.PI / 2;
    vFin.position.set(0.04, 0.35, -2.95);

    const hStab = new THREE.Mesh(
      createExtrudedWing(
        [
          [-1.75, -0.3],
          [1.75, -0.3],
          [1.35, 0.35],
          [-1.35, 0.35],
        ],
        0.07,
        0.02
      ),
      primaryPaint
    );
    hStab.position.set(0, 0.3, -2.65);
    parts.tail.add(vFin, hStab);

    // Rough-field Tandem Gear
    const noseWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.18, 16), tireRubber);
    noseWheel.rotation.z = Math.PI / 2;
    noseWheel.position.set(0, -0.82, 1.75);
    parts.gear.add(noseWheel);
    [-0.74, 0.74].forEach((x) => {
      [-0.4, 0.15].forEach((z) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 16), tireRubber);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(x, -0.82, z);
        parts.gear.add(wheel);
      });
    });
  }

  (Object.keys(parts) as AircraftPartId[]).forEach((partId) => {
    tagPart(parts[partId], partId, clickableMeshes);
  });

  const dispose = () => {
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
    });
    primaryPaint.dispose();
    accentPaint.dispose();
    brushedMetal.dispose();
    darkAlloy.dispose();
    woodMaterial.dispose();
    tireRubber.dispose();
    canopyGlass.dispose();
    glowMat.dispose();
    extraMaterials.forEach((mat) => mat.dispose());
  };

  return {
    root,
    parts,
    explodeOffsets,
    spinners,
    afterburners,
    clickableMeshes,
    dispose,
  };
}

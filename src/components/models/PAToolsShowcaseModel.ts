/**
 * PAToolsShowcaseModel.ts — Detailed Multi-Part PBR 3D Models for
 * Downhole P&A Tools, Surface Machinery, and California Well Types.
 * Every single item reacts mechanically in real time when actuated!
 */

import * as THREE from 'three';
import {
  getBrushedSteelMaps,
  getCementOrMudMaps,
  getGeologyStrataMaps
} from '../../utils/pbrTextures';

export interface ShowcaseItemInstance {
  group: THREE.Group;
  animate: (delta: number, elapsed: number, isActive: boolean) => void;
}

export interface PAToolsShowcaseController {
  rootGroup: THREE.Group;
  setSelectedItem: (itemId: string) => void;
  animate: (delta: number, elapsed: number, isActive: boolean) => void;
  dispose: () => void;
}

function makeSteelMat(
  variant: 'casing' | 'tubing' | 'dark_iron' | 'yellow_tool' | 'red_iron' | 'blue_rig',
  metalness = 0.78,
  roughness = 0.34
) {
  const maps = getBrushedSteelMaps(variant);
  return new THREE.MeshStandardMaterial({
    map: maps.map,
    bumpMap: maps.bumpMap,
    bumpScale: 0.025,
    metalness,
    roughness
  });
}

function makeRubberMat() {
  return new THREE.MeshStandardMaterial({
    color: 0x1e2226,
    metalness: 0.1,
    roughness: 0.85
  });
}

function makeBrassMat() {
  return new THREE.MeshStandardMaterial({
    color: 0xd4a442,
    metalness: 0.88,
    roughness: 0.28
  });
}

/** 1. Hollow-Carrier Wireline Perforating Gun */
function buildPerforatingGun(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const casingMat = makeSteelMat('casing', 0.72, 0.38);
  const gunMat = makeSteelMat('dark_iron', 0.82, 0.3);
  const brassMat = makeBrassMat();
  const wireMat = new THREE.MeshStandardMaterial({ color: 0xb8c4ce, metalness: 0.9, roughness: 0.25 });

  // Cutaway surrounding 5-1/2" casing section
  const casing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 3.8, 32, 1, true, Math.PI * 0.2, Math.PI * 1.6),
    casingMat
  );
  casing.material.side = THREE.DoubleSide;
  casing.position.y = 2.4;
  group.add(casing);

  // Wireline cable + CCL collar locator at top
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 12), wireMat);
  cable.position.y = 4.6;
  group.add(cable);

  const ccl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.55, 20), makeSteelMat('yellow_tool', 0.5, 0.4));
  ccl.position.y = 3.9;
  group.add(ccl);

  // Main hollow carrier steel body with phased charge ports
  const carrier = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.7, 24), gunMat);
  carrier.position.y = 2.3;
  group.add(carrier);

  const bullNose = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 24), gunMat);
  bullNose.rotation.x = Math.PI;
  bullNose.position.y = 0.68;
  group.add(bullNose);

  // 4 Shaped charge ports & dynamic explosive plasma jets
  const jets: THREE.Mesh[] = [];
  const holes: THREE.Mesh[] = [];
  const jetMat = new THREE.MeshStandardMaterial({
    color: 0xffa62b,
    emissive: 0xff4500,
    emissiveIntensity: 2.2,
    transparent: true,
    opacity: 0.92
  });
  const holeMat = new THREE.MeshStandardMaterial({ color: 0x0b0e11, emissive: 0xbb2031, emissiveIntensity: 0.7 });

  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI * 0.1;
    const py = 1.45 + i * 0.55;

    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 16), brassMat);
    port.rotation.z = Math.PI / 2;
    port.rotation.y = -angle;
    port.position.set(Math.cos(angle) * 0.3, py, Math.sin(angle) * 0.3);
    group.add(port);

    // Explosive plasma jet cone
    const jet = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.45, 16), jetMat);
    jet.rotation.z = -Math.PI / 2;
    jet.rotation.y = -angle;
    jet.position.set(Math.cos(angle) * 0.98, py, Math.sin(angle) * 0.98);
    jet.visible = false;
    group.add(jet);
    jets.push(jet);

    // Punched perforation tunnel through casing
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.25, 14), holeMat);
    hole.rotation.z = Math.PI / 2;
    hole.rotation.y = -angle;
    hole.position.set(Math.cos(angle) * 1.15, py, Math.sin(angle) * 1.15);
    hole.visible = false;
    group.add(hole);
    holes.push(hole);
  }

  return {
    group,
    animate: (_delta, elapsed, isActive) => {
      jets.forEach((jet, idx) => {
        jet.visible = isActive;
        if (isActive) {
          const pulse = 0.75 + Math.sin(elapsed * 22 + idx) * 0.35;
          jet.scale.set(1, pulse, 1);
        }
      });
      holes.forEach((h) => {
        h.visible = isActive;
      });
    }
  };
}

/** 2. Cast-Iron Cement Retainer / Bridge Plug */
function buildCementRetainer(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const ironMat = makeSteelMat('dark_iron', 0.78, 0.38);
  const slipMat = makeSteelMat('red_iron', 0.65, 0.35);
  const rubberMat = makeRubberMat();
  const stingerMat = makeSteelMat('tubing', 0.82, 0.28);

  // Outer cutaway casing
  const casing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.18, 3.8, 32, 1, true, Math.PI * 0.25, Math.PI * 1.5),
    makeSteelMat('casing', 0.7, 0.4)
  );
  casing.material.side = THREE.DoubleSide;
  casing.position.y = 2.3;
  group.add(casing);

  // Retainer central mandrel
  const mandrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 2.3, 24), ironMat);
  mandrel.position.y = 2.1;
  group.add(mandrel);

  // Center packing elastomer element (expands radially when set!)
  const packingElement = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.85, 28), rubberMat);
  packingElement.position.y = 2.1;
  group.add(packingElement);

  // Upper & lower cone wedges + expandable toothed slips
  const upperSlips: THREE.Mesh[] = [];
  const lowerSlips: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const uSlip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.16), slipMat);
    uSlip.position.set(Math.cos(a) * 0.62, 2.85, Math.sin(a) * 0.62);
    uSlip.rotation.y = -a + Math.PI / 2;
    uSlip.userData.angle = a;
    group.add(uSlip);
    upperSlips.push(uSlip);

    const lSlip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.16), slipMat);
    lSlip.position.set(Math.cos(a) * 0.62, 1.35, Math.sin(a) * 0.62);
    lSlip.rotation.y = -a + Math.PI / 2;
    lSlip.userData.angle = a;
    group.add(lSlip);
    lowerSlips.push(lSlip);
  }

  // Sliding check-valve stinger on tubing above
  const stinger = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.0, 18), stingerMat);
  stinger.position.y = 4.1;
  group.add(stinger);

  // Cement plume below retainer when active
  const cementMaps = getCementOrMudMaps('good');
  const slurryMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.06, 1.06, 0.85, 24),
    new THREE.MeshStandardMaterial({ map: cementMaps.map, bumpMap: cementMaps.bumpMap, bumpScale: 0.03, roughness: 0.85 })
  );
  slurryMesh.position.y = 0.75;
  slurryMesh.visible = false;
  group.add(slurryMesh);

  let setProgress = 0;
  return {
    group,
    animate: (delta, _elapsed, isActive) => {
      const target = isActive ? 1 : 0;
      setProgress += (target - setProgress) * Math.min(1, delta * 5);

      // Expand packing element to seal against casing wall (1.15)
      const radScale = 1 + setProgress * 0.48;
      packingElement.scale.set(radScale, 1 - setProgress * 0.18, radScale);

      // Push upper & lower slips outward into steel casing
      const slipR = 0.62 + setProgress * 0.42;
      upperSlips.forEach((s) => {
        const a = s.userData.angle as number;
        s.position.x = Math.cos(a) * slipR;
        s.position.z = Math.sin(a) * slipR;
      });
      lowerSlips.forEach((s) => {
        const a = s.userData.angle as number;
        s.position.x = Math.cos(a) * slipR;
        s.position.z = Math.sin(a) * slipR;
      });

      // Stab stinger down when setting, then show slurry below
      stinger.position.y = 4.1 - setProgress * 0.85;
      slurryMesh.visible = setProgress > 0.55;
      slurryMesh.scale.y = Math.max(0.05, setProgress);
    }
  };
}

/** 3. Bowen Overshot & Spiral Grapple */
function buildOvershotGrapple(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const bowlMat = makeSteelMat('yellow_tool', 0.65, 0.35);
  const grappleMat = makeSteelMat('red_iron', 0.82, 0.28);
  const fishMat = makeSteelMat('tubing', 0.76, 0.38);

  // Parted 2-3/8" tubing fish standing below
  const fishGroup = new THREE.Group();
  const fishPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.0, 22), fishMat);
  fishPipe.position.y = 1.1;
  fishGroup.add(fishPipe);
  const fishCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.36, 22), makeSteelMat('dark_iron', 0.8, 0.35));
  fishCollar.position.y = 1.95;
  fishGroup.add(fishCollar);
  group.add(fishGroup);

  // Overshot assembly (moves down to swallow fish!)
  const overshotGroup = new THREE.Group();
  const topSub = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.56, 0.7, 24), bowlMat);
  topSub.position.y = 4.4;
  overshotGroup.add(topSub);

  // Cutaway bowl showing spiral grapple inside
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.62, 1.5, 28, 1, true, Math.PI * 0.2, Math.PI * 1.6),
    bowlMat
  );
  bowl.material.side = THREE.DoubleSide;
  bowl.position.y = 3.3;
  overshotGroup.add(bowl);

  // Tapered flared bottom guide lip
  const guideLip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.78, 0.45, 28, 1, true, Math.PI * 0.2, Math.PI * 1.6),
    makeSteelMat('dark_iron', 0.8, 0.35)
  );
  guideLip.material.side = THREE.DoubleSide;
  guideLip.position.y = 2.35;
  overshotGroup.add(guideLip);

  // Spiral toothed grapple coils inside bowl
  const grappleRings: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.065, 12, 24), grappleMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 2.8 + i * 0.26;
    overshotGroup.add(ring);
    grappleRings.push(ring);
  }
  group.add(overshotGroup);

  let t = 0;
  return {
    group,
    animate: (delta, _elapsed, isActive) => {
      const target = isActive ? 1 : 0;
      t += (target - t) * Math.min(1, delta * 3.5);
      // Descend over fish neck, then lift together!
      if (t < 0.5) {
        const down = t * 2;
        overshotGroup.position.y = -down * 1.35;
        fishGroup.position.y = 0;
      } else {
        const lift = (t - 0.5) * 2;
        overshotGroup.position.y = -1.35 + lift * 1.25;
        fishGroup.position.y = lift * 1.25;
      }
      grappleRings.forEach((r) => {
        const tighten = 1 - Math.min(1, t * 1.6) * 0.16;
        r.scale.set(tighten, tighten, 1);
      });
    }
  };
}

/** 4. Permanent Fishing Magnet & Boot Junk Basket */
function buildFishingMagnet(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const bodyMat = makeSteelMat('blue_rig', 0.75, 0.35);
  const magMat = makeSteelMat('red_iron', 0.85, 0.25);
  const wrenchMat = makeSteelMat('red_iron', 0.6, 0.4);
  const jawMat = makeSteelMat('dark_iron', 0.88, 0.3);

  // Magnet assembly
  const magGroup = new THREE.Group();
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.2, 20), makeSteelMat('tubing', 0.8, 0.3));
  neck.position.y = 4.4;
  magGroup.add(neck);

  // Boot junk basket cup around neck
  const bootCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.52, 0.9, 24, 1, true),
    bodyMat
  );
  bootCup.material.side = THREE.DoubleSide;
  bootCup.position.y = 3.7;
  magGroup.add(bootCup);

  // Heavy cylindrical magnet housing & bottom brass/steel pole plate
  const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 1.35, 28), magMat);
  housing.position.y = 2.65;
  magGroup.add(housing);

  const poleRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 12, 24), makeBrassMat());
  poleRing.rotation.x = Math.PI / 2;
  poleRing.position.y = 1.98;
  magGroup.add(poleRing);

  // Magnetic field pulse rings
  const fieldRings: THREE.Mesh[] = [];
  const fieldMat = new THREE.MeshBasicMaterial({ color: 0x00b0da, transparent: true, opacity: 0.65, wireframe: true });
  for (let i = 0; i < 3; i++) {
    const fr = new THREE.Mesh(new THREE.TorusGeometry(0.45 + i * 0.16, 0.02, 8, 24), fieldMat);
    fr.rotation.x = Math.PI / 2;
    fr.position.y = 1.65 - i * 0.24;
    fr.visible = false;
    magGroup.add(fr);
    fieldRings.push(fr);
  }
  group.add(magGroup);

  // Dropped steel pipe wrench + metal slip junk sitting on floor below
  const junkGroup = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.16, 0.22), wrenchMat);
  handle.position.set(0, 0.45, 0);
  handle.rotation.z = 0.2;
  junkGroup.add(handle);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.26), jawMat);
  head.position.set(0.58, 0.56, 0);
  junkGroup.add(head);
  const bolt1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.35, 6), jawMat);
  bolt1.position.set(-0.4, 0.32, 0.28);
  bolt1.rotation.x = Math.PI / 2;
  junkGroup.add(bolt1);
  group.add(junkGroup);

  let pull = 0;
  return {
    group,
    animate: (delta, elapsed, isActive) => {
      const target = isActive ? 1 : 0;
      pull += (target - pull) * Math.min(1, delta * 4);
      fieldRings.forEach((fr, i) => {
        fr.visible = isActive;
        if (isActive) {
          fr.scale.setScalar(0.85 + Math.sin(elapsed * 8 + i) * 0.15);
        }
      });
      // Snap wrench & junk upward onto magnetic pole face!
      junkGroup.position.y = pull * 1.42;
      junkGroup.rotation.y = pull * 0.4;
      magGroup.position.y = Math.sin(elapsed * 1.5) * 0.05;
    }
  };
}

/** 5. Hydraulic Internal Casing Cutter */
function buildCasingCutter(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const casingMat = makeSteelMat('casing', 0.76, 0.36);
  const toolMat = makeSteelMat('yellow_tool', 0.72, 0.34);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0xe6eef4, metalness: 0.95, roughness: 0.18 });

  // Upper & lower split casing sections (visually separates slightly when cut!)
  const upperCasing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 1.75, 32, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    casingMat
  );
  upperCasing.material.side = THREE.DoubleSide;
  upperCasing.position.y = 3.25;
  group.add(upperCasing);

  const lowerCasing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 1.75, 32, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    casingMat
  );
  lowerCasing.material.side = THREE.DoubleSide;
  lowerCasing.position.y = 1.48;
  group.add(lowerCasing);

  // Rotating cutter body
  const cutterRotor = new THREE.Group();
  cutterRotor.position.y = 2.36;

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 3.2, 22), toolMat);
  shaft.position.y = 0.2;
  cutterRotor.add(shaft);

  // 3 Hydraulic pivoting tungsten-carbide knife blades
  const blades: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const pivot = new THREE.Group();
    pivot.rotation.y = a;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.18, 0.1), bladeMat);
    blade.position.set(0.45, 0, 0);
    pivot.add(blade);
    cutterRotor.add(pivot);
    blades.push(blade);
  }
  group.add(cutterRotor);

  // Sparks ring along cut line
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfdb515, transparent: true, opacity: 0.9 });
  const sparkRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.045, 8, 28), sparkMat);
  sparkRing.rotation.x = Math.PI / 2;
  sparkRing.position.y = 2.36;
  sparkRing.visible = false;
  group.add(sparkRing);

  let ext = 0;
  return {
    group,
    animate: (delta, elapsed, isActive) => {
      const target = isActive ? 1 : 0;
      ext += (target - ext) * Math.min(1, delta * 4);
      if (isActive) {
        cutterRotor.rotation.y += delta * 7.5;
      }
      blades.forEach((b) => {
        b.position.x = 0.22 + ext * 0.56;
      });
      sparkRing.visible = isActive && ext > 0.65;
      if (sparkRing.visible) {
        sparkRing.scale.setScalar(0.98 + Math.sin(elapsed * 30) * 0.04);
      }
      upperCasing.position.y = 3.25 + ext * 0.16;
    }
  };
}

/** 6. Wireline Glass-Disc Cement Dump Bailer */
function buildDumpBailer(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const steelMat = makeSteelMat('tubing', 0.84, 0.26);
  const cementMaps = getCementOrMudMaps('witness');
  const cementMat = new THREE.MeshStandardMaterial({
    map: cementMaps.map,
    bumpMap: cementMaps.bumpMap,
    bumpScale: 0.03,
    roughness: 0.82
  });

  // Cutaway casing
  const casing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.1, 3.8, 32, 1, true, Math.PI * 0.25, Math.PI * 1.5),
    makeSteelMat('casing', 0.72, 0.4)
  );
  casing.material.side = THREE.DoubleSide;
  casing.position.y = 2.2;
  group.add(casing);

  // Cast-iron bridge plug seated at bottom
  const cibp = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.45, 26), makeSteelMat('dark_iron', 0.8, 0.35));
  cibp.position.y = 0.75;
  group.add(cibp);

  // Deposited cement cap atop bridge plug
  const capMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.95, 24), cementMat);
  capMesh.position.y = 1.45;
  capMesh.visible = false;
  group.add(capMesh);

  // Bailer barrel on wireline
  const bailer = new THREE.Group();
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.2, 22), steelMat);
  barrel.position.y = 3.1;
  bailer.add(barrel);
  const glassDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.27, 0.27, 0.07, 18),
    new THREE.MeshStandardMaterial({ color: 0x00b0da, transparent: true, opacity: 0.75, roughness: 0.1 })
  );
  glassDisc.position.y = 1.98;
  bailer.add(glassDisc);
  group.add(bailer);

  let dump = 0;
  return {
    group,
    animate: (delta, _elapsed, isActive) => {
      const target = isActive ? 1 : 0;
      dump += (target - dump) * Math.min(1, delta * 3.5);
      bailer.position.y = -Math.sin(dump * Math.PI) * 0.9;
      glassDisc.visible = dump < 0.45;
      capMesh.visible = dump > 0.35;
      capMesh.scale.y = Math.max(0.08, dump);
      capMesh.position.y = 0.98 + dump * 0.46;
    }
  };
}

/** 7. Double-Derrick Mobile Workover Rig & 3M BOPE */
function buildWorkoverRig(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const blueMat = makeSteelMat('blue_rig', 0.65, 0.38);
  const yellowMat = makeSteelMat('yellow_tool', 0.65, 0.35);
  const darkMat = makeSteelMat('dark_iron', 0.75, 0.42);
  const redMat = makeSteelMat('red_iron', 0.68, 0.36);

  // Carrier truck bed & wheels
  const bed = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.42, 1.5), blueMat);
  bed.position.set(-0.6, 0.65, 0);
  group.add(bed);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 1.35), blueMat);
  cab.position.set(-1.9, 1.25, 0);
  group.add(cab);

  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.28, 18);
  const wheelMat = makeRubberMat();
  [-1.7, -0.5, 0.4].forEach((wx) => {
    [-0.78, 0.78].forEach((wz) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, 0.36, wz);
      group.add(w);
    });
  });

  // 96-ft lattice mast legs
  const legPositions = [
    [0.7, -0.45],
    [0.7, 0.45],
    [1.35, -0.35],
    [1.35, 0.35]
  ];
  legPositions.forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 4.6, 10), yellowMat);
    leg.position.set(x, 2.8, z);
    group.add(leg);
  });

  // Cross-bracing on derrick
  for (let y = 1.2; y <= 4.8; y += 0.75) {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.92), yellowMat);
    brace.position.set(1.02, y, 0);
    group.add(brace);
  }

  // Crown block at top
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.32, 0.95), redMat);
  crown.position.set(1.02, 5.15, 0);
  group.add(crown);

  // Moving traveling block & 2-3/8" tubing joint
  const travelingBlock = new THREE.Group();
  const blockMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.56, 0.34), yellowMat);
  travelingBlock.add(blockMesh);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 12), makeSteelMat('tubing', 0.85, 0.25));
  pipe.position.y = -1.45;
  travelingBlock.add(pipe);
  travelingBlock.position.set(1.02, 3.8, 0);
  group.add(travelingBlock);

  // Class II 3M BOPE stack over wellhead
  const bope = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.95, 20), redMat);
  bope.position.set(1.02, 0.62, 0);
  group.add(bope);
  const ramBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.34, 0.38), redMat);
  ramBox.position.set(1.02, 0.62, 0);
  group.add(ramBox);

  // Drawworks spinning drum
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 16), darkMat);
  drum.rotation.x = Math.PI / 2;
  drum.position.set(0.1, 1.15, 0);
  group.add(drum);

  return {
    group,
    animate: (delta, elapsed, isActive) => {
      if (isActive) {
        travelingBlock.position.y = 3.2 + Math.sin(elapsed * 2.1) * 1.15;
        drum.rotation.z += delta * 5.0;
      } else {
        travelingBlock.position.y += (3.85 - travelingBlock.position.y) * Math.min(1, delta * 4);
      }
    }
  };
}

/** 8. High-Pressure Cementing Pump Truck & Slurry Blender */
function buildCementPumpTruck(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const redMat = makeSteelMat('red_iron', 0.65, 0.35);
  const steelMat = makeSteelMat('tubing', 0.84, 0.26);
  const darkMat = makeSteelMat('dark_iron', 0.78, 0.38);

  // Chassis & Cab
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.45, 1.65), darkMat);
  chassis.position.set(0, 0.7, 0);
  group.add(chassis);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 1.5), redMat);
  cab.position.set(-1.55, 1.45, 0);
  group.add(cab);

  // Twin vertical displacement measuring tanks
  [-0.55, 0.15].forEach((tx) => {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.45, 22), redMat);
    tank.position.set(tx, 1.65, 0);
    group.add(tank);
  });

  // Mixing blender tub & rotating paddle
  const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.46, 0.85, 22), steelMat);
  tub.position.set(1.15, 1.32, 0);
  group.add(tub);

  const cementMaps = getCementOrMudMaps('good');
  const slurrySurface = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.08, 20),
    new THREE.MeshStandardMaterial({ map: cementMaps.map, roughness: 0.7 })
  );
  slurrySurface.position.set(1.15, 1.68, 0);
  group.add(slurrySurface);

  // Twin triplex high-pressure pump plungers & treating iron
  const plungers: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 12), steelMat);
    p.rotation.z = Math.PI / 2;
    p.position.set(1.85, 1.15, -0.35 + i * 0.35);
    group.add(p);
    plungers.push(p);
  }

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.3, 18);
  const wheelMat = makeRubberMat();
  [-1.4, 0.3, 1.35].forEach((wx) => {
    [-0.86, 0.86].forEach((wz) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(wx, 0.38, wz);
      group.add(w);
    });
  });

  return {
    group,
    animate: (delta, elapsed, isActive) => {
      if (isActive) {
        slurrySurface.rotation.y += delta * 6;
        plungers.forEach((p, idx) => {
          p.position.x = 1.85 + Math.sin(elapsed * 18 + idx * 2.1) * 0.12;
        });
      }
    }
  };
}

/** 9. E-Line Wireline Truck & 3M Pressure Lubricator */
function buildWirelineUnit(): ShowcaseItemInstance {
  const group = new THREE.Group();
  const blueMat = makeSteelMat('blue_rig', 0.62, 0.38);
  const steelMat = makeSteelMat('tubing', 0.85, 0.25);
  const yellowMat = makeSteelMat('yellow_tool', 0.65, 0.35);

  const truckBox = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.45, 1.45), blueMat);
  truckBox.position.set(-1.1, 1.25, 0);
  group.add(truckBox);

  // Spooling drum on rear of wireline truck
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.7, 22), yellowMat);
  drum.rotation.x = Math.PI / 2;
  drum.position.set(0.25, 1.2, 0);
  group.add(drum);

  // Tall 3M Pressure Lubricator riser over wellhead
  const lubricator = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.6, 20), steelMat);
  lubricator.position.set(1.55, 2.25, 0);
  group.add(lubricator);

  const sheaveTop = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.055, 10, 22), yellowMat);
  sheaveTop.position.set(1.55, 4.2, 0);
  group.add(sheaveTop);

  // Armored cable line from drum to sheave
  const cableMat = new THREE.LineBasicMaterial({ color: 0xe6eef4 });
  const cableGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0.25, 1.65, 0),
    new THREE.Vector3(1.55, 4.42, 0),
    new THREE.Vector3(1.55, 0.4, 0)
  ]);
  const cableLine = new THREE.Line(cableGeo, cableMat);
  group.add(cableLine);

  // Glowing pressure gauge ring on lubricator
  const gauge = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0x00b0da, emissive: 0x00b0da, emissiveIntensity: 0.4 })
  );
  gauge.position.set(1.55, 1.15, 0.24);
  group.add(gauge);

  return {
    group,
    animate: (delta, _elapsed, isActive) => {
      if (isActive) {
        drum.rotation.z -= delta * 5.5;
        sheaveTop.rotation.z -= delta * 7.0;
        (gauge.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.6;
      } else {
        (gauge.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.25;
      }
    }
  };
}

/** 10-13. Well Types (Vertical Gas, Deviated Slant, Orphan Leaking, Class II Injection) */
function buildWellTypeModel(type: 'well_vertical_gas' | 'well_deviated' | 'well_orphan_leaking' | 'well_class2_injection'): ShowcaseItemInstance {
  const group = new THREE.Group();
  const rockMaps = getGeologyStrataMaps('kione_sand');
  const bfwMaps = getGeologyStrataMaps('bofw_aquifer');
  const shaleMaps = getGeologyStrataMaps('forbes_shale');
  const casingMat = makeSteelMat(type === 'well_orphan_leaking' ? 'red_iron' : 'casing', 0.72, 0.4);
  const cementMaps = getCementOrMudMaps('witness');
  const plugMat = new THREE.MeshStandardMaterial({
    map: cementMaps.map,
    bumpMap: cementMaps.bumpMap,
    bumpScale: 0.03,
    roughness: 0.8
  });

  // Back cutaway geology slab
  const topSlab = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.4, 1.4),
    new THREE.MeshStandardMaterial({ map: bfwMaps.map, bumpMap: bfwMaps.bumpMap, bumpScale: 0.04, roughness: 0.88 })
  );
  topSlab.position.set(0, 3.6, -0.75);
  group.add(topSlab);

  const midSlab = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.4, 1.4),
    new THREE.MeshStandardMaterial({ map: rockMaps.map, bumpMap: rockMaps.bumpMap, bumpScale: 0.04, roughness: 0.88 })
  );
  midSlab.position.set(0, 2.2, -0.75);
  group.add(midSlab);

  const botSlab = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.4, 1.4),
    new THREE.MeshStandardMaterial({ map: shaleMaps.map, bumpMap: shaleMaps.bumpMap, bumpScale: 0.04, roughness: 0.88 })
  );
  botSlab.position.set(0, 0.8, -0.75);
  group.add(botSlab);

  const dynamicBarriers: THREE.Mesh[] = [];
  const leakBubbles: THREE.Mesh[] = [];
  let packerMesh: THREE.Mesh | null = null;

  if (type === 'well_deviated') {
    // Curved directional wellbore using TubeGeometry
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.7, 4.4, 0.1),
      new THREE.Vector3(-0.7, 3.2, 0.1),
      new THREE.Vector3(-0.1, 2.0, 0.1),
      new THREE.Vector3(1.1, 0.5, 0.1)
    ]);
    const casingTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.24, 18, false), casingMat);
    group.add(casingTube);

    const plugCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.32, 2.45, 0.15),
      new THREE.Vector3(0.35, 1.45, 0.15)
    ]);
    const devPlug = new THREE.Mesh(new THREE.TubeGeometry(plugCurve, 16, 0.2, 14, false), plugMat);
    group.add(devPlug);
    dynamicBarriers.push(devPlug);
  } else {
    // Vertical casing string
    const surf = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.5, 22), makeSteelMat('dark_iron', 0.75, 0.4));
    surf.position.set(0, 3.65, 0.1);
    group.add(surf);

    const prod = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 4.1, 22), casingMat);
    prod.position.set(0, 2.35, 0.1);
    group.add(prod);

    // 3 Barrier plugs (Surface, BOFW, Bottom Hydrocarbon)
    [0.95, 2.95, 4.15].forEach((py) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.65, 20), plugMat);
      p.position.set(0, py, 0.12);
      group.add(p);
      dynamicBarriers.push(p);
    });

    if (type === 'well_class2_injection') {
      packerMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.45, 20), makeSteelMat('yellow_tool', 0.7, 0.35));
      packerMesh.position.set(0, 1.5, 0.15);
      group.add(packerMesh);
    }

    if (type === 'well_orphan_leaking' || type === 'well_vertical_gas') {
      const bMat = new THREE.MeshStandardMaterial({
        color: type === 'well_orphan_leaking' ? 0xed4e33 : 0xfdb515,
        emissive: 0xed4e33,
        emissiveIntensity: 0.9
      });
      for (let i = 0; i < 8; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), bMat);
        b.position.set((i % 2 === 0 ? -0.34 : 0.34), 0.6 + i * 0.5, 0.22);
        group.add(b);
        leakBubbles.push(b);
      }
    }
  }

  return {
    group,
    animate: (delta, elapsed, isActive) => {
      dynamicBarriers.forEach((p) => {
        p.visible = isActive || type === 'well_deviated';
      });
      if (packerMesh) {
        const targetY = isActive ? 3.9 : 1.5;
        packerMesh.position.y += (targetY - packerMesh.position.y) * Math.min(1, delta * 3);
      }
      leakBubbles.forEach((b, i) => {
        if (isActive) {
          // Barriers block upward gas migration!
          b.visible = false;
        } else {
          b.visible = true;
          b.position.y = 0.6 + ((elapsed * 1.1 + i * 0.55) % 3.9);
        }
      });
    }
  };
}

export function createPAToolsShowcaseModel(): PAToolsShowcaseController {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'PA_TOOLS_SHOWCASE';

  // Inspection pedestal turntable
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(2.35, 2.55, 0.22, 40),
    new THREE.MeshStandardMaterial({ color: 0x243340, metalness: 0.65, roughness: 0.38 })
  );
  pedestal.position.y = 0.11;
  pedestal.receiveShadow = true;
  rootGroup.add(pedestal);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(2.42, 0.035, 10, 48),
    new THREE.MeshStandardMaterial({ color: 0x00b0da, emissive: 0x00b0da, emissiveIntensity: 0.6 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.22;
  rootGroup.add(rim);

  const itemHolder = new THREE.Group();
  itemHolder.position.y = 0.22;
  rootGroup.add(itemHolder);

  let currentId = '';
  let currentInstance: ShowcaseItemInstance | null = null;

  const builders: Record<string, () => ShowcaseItemInstance> = {
    perforating_gun: buildPerforatingGun,
    cement_retainer: buildCementRetainer,
    overshot_grapple: buildOvershotGrapple,
    fishing_magnet: buildFishingMagnet,
    casing_cutter: buildCasingCutter,
    dump_bailer: buildDumpBailer,
    workover_rig: buildWorkoverRig,
    cement_pump_truck: buildCementPumpTruck,
    wireline_unit: buildWirelineUnit,
    well_vertical_gas: () => buildWellTypeModel('well_vertical_gas'),
    well_deviated: () => buildWellTypeModel('well_deviated'),
    well_orphan_leaking: () => buildWellTypeModel('well_orphan_leaking'),
    well_class2_injection: () => buildWellTypeModel('well_class2_injection')
  };

  const setSelectedItem = (itemId: string) => {
    if (itemId === currentId && currentInstance) return;
    currentId = itemId;
    while (itemHolder.children.length > 0) {
      itemHolder.remove(itemHolder.children[0]);
    }
    const builder = builders[itemId] || builders.perforating_gun;
    currentInstance = builder();
    itemHolder.add(currentInstance.group);
  };

  setSelectedItem('perforating_gun');

  return {
    rootGroup,
    setSelectedItem,
    animate: (delta, elapsed, isActive) => {
      if (currentInstance) {
        currentInstance.animate(delta, elapsed, isActive);
      }
      // Subtle showcase rotation when inspecting tools
      itemHolder.rotation.y = Math.sin(elapsed * 0.35) * 0.25;
    },
    dispose: () => {
      rootGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) {
            m.material.forEach((mat) => mat.dispose());
          } else {
            m.material.dispose();
          }
        }
      });
    }
  };
}

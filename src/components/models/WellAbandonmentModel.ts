/**
 * WellAbandonmentModel.ts — Photorealistic Interactive 3D Terminator 3 Subsurface P&A Twin
 *
 * Models the exact well from the uploaded Terminator 3 documents:
 * - Section 39 Unit 3, API 04-021-00197, Willows Beehive Bend, CA (TD 6,792')
 * - Quarter-cutaway layered California earth block (Topsoil, Alluvium, BOFW 1,665',
 *   Kione 2,936', Forbes 4,694', Dobbins 6,712') inspired by the user's reference cutaway
 * - Reactive underground fluid displacement (water rises as cement pumps in!),
 *   underfill / water channeling / formation fracture failure physics,
 *   1,715' & 50' perforations, backside cement returns, 6' casing cutoff with welded "00197" plate,
 *   and restored clean California field.
 * - Also hosts the interactive 3D Fishing Lab ("Anything Can Be a Fish") and
 *   3D Tools, Machinery & Well Types Showcase.
 */

import * as THREE from 'three';
import { WellboreState, FishTypeId, FishingToolId } from '../../types/cartt';
import {
  getGeologyStrataMaps,
  getBrushedSteelMaps,
  getCementOrMudMaps,
  getWeldedPlateTexture,
  createCalloutPlaqueTexture,
  createDepthRulerTexture
} from '../../utils/pbrTextures';
import {
  createPAToolsShowcaseModel,
  PAToolsShowcaseController
} from './PAToolsShowcaseModel';
import { computeBfwOutsideTopFt } from '../../data/wellAbandonmentData';

export interface WellboreMeshReferences {
  rootGroup: THREE.Group;
  updateKinematics: (state: WellboreState) => void;
  animate: (delta: number, elapsed: number) => void;
  dispose: () => void;
}

const MAX_DEPTH_FT = 6792;
const BLOCK_HEIGHT = 5.4; // Ground level y = 5.4 down to TD y = 0.0
const BLOCK_HALF = 2.05; // 4.1 x 4.1 earth cube

/** Map Terminator 3 depth in feet (0..6792) to Three.js Y coordinate (5.4..0.0) */
function depthToY(depthFt: number): number {
  const clamped = Math.max(0, Math.min(MAX_DEPTH_FT, depthFt));
  return BLOCK_HEIGHT * (1 - clamped / MAX_DEPTH_FT);
}

/** Build a quarter-cutaway geological layer (3 quadrants present, front-right +X/+Z cut open!) */
function createCutawayStrataLayer(
  topFt: number,
  bottomFt: number,
  layerType: 'topsoil' | 'alluvium' | 'bofw_aquifer' | 'kione_sand' | 'forbes_shale' | 'dobbins_deep',
  partId: string
): THREE.Group {
  const grp = new THREE.Group();
  grp.userData = { partId };

  const yTop = depthToY(topFt);
  const yBot = depthToY(bottomFt);
  const h = Math.max(0.05, yTop - yBot);
  const yMid = (yTop + yBot) / 2;

  const maps = getGeologyStrataMaps(layerType);
  const mat = new THREE.MeshStandardMaterial({
    map: maps.map,
    bumpMap: maps.bumpMap,
    bumpScale: 0.045,
    roughness: layerType === 'bofw_aquifer' ? 0.72 : 0.9,
    metalness: 0.04
  });

  // Back half slab (Z from -BLOCK_HALF to 0, X from -BLOCK_HALF to +BLOCK_HALF)
  const backSlab = new THREE.Mesh(new THREE.BoxGeometry(BLOCK_HALF * 2, h, BLOCK_HALF), mat);
  backSlab.position.set(0, yMid, -BLOCK_HALF / 2);
  backSlab.receiveShadow = true;
  backSlab.castShadow = true;
  grp.add(backSlab);

  // Front-left quadrant slab (X from -BLOCK_HALF to 0, Z from 0 to +BLOCK_HALF)
  const frontLeftSlab = new THREE.Mesh(new THREE.BoxGeometry(BLOCK_HALF, h, BLOCK_HALF), mat);
  frontLeftSlab.position.set(-BLOCK_HALF / 2, yMid, BLOCK_HALF / 2);
  frontLeftSlab.receiveShadow = true;
  frontLeftSlab.castShadow = true;
  grp.add(frontLeftSlab);

  return grp;
}

/** Build a 3D floating callout plaque facing the front-right cutaway camera */
function createPlaque(title: string, subtitle: string, accent: string, pos: [number, number, number]): THREE.Mesh {
  const tex = createCalloutPlaqueTexture(title, subtitle, accent);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.44),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
  );
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.y = Math.PI * 0.16;
  return mesh;
}

export function createWellAbandonmentModel(): WellboreMeshReferences {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'TERMINATOR_3_WELLBORE_ROOT';

  // =========================================================================
  // SUB-SCENE A: TERMINATOR 3 SUBSURFACE CUTAWAY + FISHING LAB
  // =========================================================================
  const subsurfaceGroup = new THREE.Group();
  rootGroup.add(subsurfaceGroup);

  // 1. Layered California Geology Quarter-Cutaway Block (Terminator 3 Formations)
  const strataGroup = new THREE.Group();
  strataGroup.add(createCutawayStrataLayer(0, 140, 'topsoil', 'surface_restoration'));
  strataGroup.add(createCutawayStrataLayer(140, 1380, 'alluvium', 'surface_casing_shoe'));
  strataGroup.add(createCutawayStrataLayer(1380, 1950, 'bofw_aquifer', 'bofw_aquifer')); // BOFW @ 1,665'
  strataGroup.add(createCutawayStrataLayer(1950, 3800, 'kione_sand', 'kione_formation')); // Kione @ 2,936'
  strataGroup.add(createCutawayStrataLayer(3800, 6152, 'forbes_shale', 'forbes_gas_zone')); // Forbes @ 4,694' & Perfs 5,510'-6,000'
  strataGroup.add(createCutawayStrataLayer(6152, 6792, 'dobbins_deep', 'dobbins_td')); // Dobbins @ 6,712' & TD 6,792'
  subsurfaceGroup.add(strataGroup);

  // Vertical depth scale ruler on left front edge
  const rulerMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.05, BLOCK_HEIGHT),
    new THREE.MeshBasicMaterial({ map: createDepthRulerTexture(), transparent: true, side: THREE.DoubleSide })
  );
  rulerMesh.position.set(-BLOCK_HALF - 0.58, BLOCK_HEIGHT / 2, BLOCK_HALF - 0.05);
  subsurfaceGroup.add(rulerMesh);

  // Crisp 3D Formation & Casing Callout Plaques on cutaway edges
  const plaquesGroup = new THREE.Group();
  plaquesGroup.add(createPlaque('SURFACE CASING 9-5/8"', "Shoe @ 1,620' · Cemented", '#FDB515', [1.55, depthToY(980), 0.15]));
  plaquesGroup.add(createPlaque('BOFW FRESHWATER', "Base @ 1,665' · Perf 1,715'", '#00B0DA', [1.6, depthToY(1665), 0.18]));
  plaquesGroup.add(createPlaque('KIONE SANDSTONE', "Top @ 2,936' · Annulus TOC 2,696'", '#FDB515', [1.55, depthToY(2936), 0.15]));
  plaquesGroup.add(createPlaque('FORBES GAS PERFS', "5,510'–6,000' · Tag ≤ 5,410'", '#ED4E33', [1.55, depthToY(5510), 0.15]));
  subsurfaceGroup.add(plaquesGroup);

  // 2. Surface Rig, Class II 3M BOPE, 6' Excavated Trench + Welded "00197" Plate, & Restored Field
  const surfaceRigGroup = new THREE.Group();
  surfaceRigGroup.position.y = BLOCK_HEIGHT;

  const blueRigMat = new THREE.MeshStandardMaterial({
    ...getBrushedSteelMaps('blue_rig'),
    bumpScale: 0.02,
    metalness: 0.65,
    roughness: 0.36
  });
  const yellowRigMat = new THREE.MeshStandardMaterial({
    ...getBrushedSteelMaps('yellow_tool'),
    bumpScale: 0.02,
    metalness: 0.6,
    roughness: 0.35
  });
  const redBopMat = new THREE.MeshStandardMaterial({
    ...getBrushedSteelMaps('red_iron'),
    bumpScale: 0.02,
    metalness: 0.72,
    roughness: 0.34
  });

  // Compact Workover Rig Mast & Substructure above wellbore
  const subDeck = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 1.4), blueRigMat);
  subDeck.position.set(0, 0.06, 0);
  surfaceRigGroup.add(subDeck);

  // Class II 3M BOPE stack directly over 9-5/8" casinghead
  const bopBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.62, 20), redBopMat);
  bopBody.position.set(0, 0.42, 0);
  surfaceRigGroup.add(bopBody);
  const bopRams = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.22, 0.26), redBopMat);
  bopRams.position.set(0, 0.42, 0);
  surfaceRigGroup.add(bopRams);

  // 4-leg mast derrick
  [
    [-0.38, -0.38],
    [0.38, -0.38],
    [-0.32, 0.32],
    [0.32, 0.32]
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.3, 8), yellowRigMat);
    leg.position.set(lx, 1.25, lz);
    surfaceRigGroup.add(leg);
  });
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.18, 0.78), redBopMat);
  crown.position.set(0, 2.42, 0);
  surfaceRigGroup.add(crown);

  // Traveling block inside mast (animates with tubing depth!)
  const rigTravelingBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), yellowRigMat);
  rigTravelingBlock.position.set(0, 1.65, 0);
  surfaceRigGroup.add(rigTravelingBlock);

  subsurfaceGroup.add(surfaceRigGroup);

  // Excavated 6' cutoff & tack-welded "00197" steel cap plate assembly
  const cutoffPlateGroup = new THREE.Group();
  cutoffPlateGroup.position.set(0, BLOCK_HEIGHT - 0.04, 0);
  cutoffPlateGroup.visible = false;

  const weldedPlateMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 0.08, 32),
    new THREE.MeshStandardMaterial({
      map: getWeldedPlateTexture('00197'),
      metalness: 0.68,
      roughness: 0.42
    })
  );
  weldedPlateMesh.position.y = 0.05;
  weldedPlateMesh.userData = { partId: 'welded_plate_00197' };
  cutoffPlateGroup.add(weldedPlateMesh);

  // Glowing weld bead highlight ring
  const weldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.025, 10, 32),
    new THREE.MeshStandardMaterial({ color: 0xfdb515, emissive: 0xfdb515, emissiveIntensity: 0.45 })
  );
  weldRing.rotation.x = Math.PI / 2;
  weldRing.position.y = 0.09;
  cutoffPlateGroup.add(weldRing);
  subsurfaceGroup.add(cutoffPlateGroup);

  // Clean Restored California Meadow Pad (Step 14 OG159 Pass!)
  const restoredMeadowGroup = new THREE.Group();
  restoredMeadowGroup.position.set(0, BLOCK_HEIGHT + 0.01, 0);
  restoredMeadowGroup.visible = false;
  const grassMaps = getGeologyStrataMaps('topsoil');
  const meadowPatch = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.25, 0.08, 28),
    new THREE.MeshStandardMaterial({ map: grassMaps.map, roughness: 0.95 })
  );
  restoredMeadowGroup.add(meadowPatch);
  subsurfaceGroup.add(restoredMeadowGroup);

  // 3. Concentric Cutaway Casing Strings (Exact Terminator 3 Specs)
  const casingMaps = getBrushedSteelMaps('casing');
  const casingMat = new THREE.MeshStandardMaterial({
    map: casingMaps.map,
    bumpMap: casingMaps.bumpMap,
    bumpScale: 0.025,
    metalness: 0.78,
    roughness: 0.34,
    side: THREE.DoubleSide
  });

  const darkIronMaps = getBrushedSteelMaps('dark_iron');
  const darkCasingMat = new THREE.MeshStandardMaterial({
    map: darkIronMaps.map,
    bumpMap: darkIronMaps.bumpMap,
    bumpScale: 0.025,
    metalness: 0.76,
    roughness: 0.38,
    side: THREE.DoubleSide
  });

  // Open hole recess behind casings
  const wellboreRecess = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, BLOCK_HEIGHT, 28, 1, true, Math.PI * 0.5, Math.PI * 1.5),
    new THREE.MeshStandardMaterial({ color: 0x161c22, roughness: 0.95, side: THREE.DoubleSide })
  );
  wellboreRecess.position.y = BLOCK_HEIGHT / 2;
  subsurfaceGroup.add(wellboreRecess);

  // Surface Casing: 9-5/8" (0' to 1,620') — 270 deg cutaway open toward +X/+Z
  const surfH = depthToY(0) - depthToY(1620);
  const surfaceCasing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, surfH, 32, 1, true, Math.PI * 0.5, Math.PI * 1.5),
    darkCasingMat
  );
  surfaceCasing.position.y = (depthToY(0) + depthToY(1620)) / 2;
  surfaceCasing.userData = { partId: 'surface_casing_shoe' };
  subsurfaceGroup.add(surfaceCasing);

  // Existing Surface Casing Cement Sheath (0' to 1,620' outside 9-5/8")
  const goodCementMaps = getCementOrMudMaps('good');
  const witnessCementMaps = getCementOrMudMaps('witness');
  const channeledCementMaps = getCementOrMudMaps('channeled');
  const mudMaps = getCementOrMudMaps('mud');

  const existingCementMat = new THREE.MeshStandardMaterial({
    map: goodCementMaps.map,
    bumpMap: goodCementMaps.bumpMap,
    bumpScale: 0.03,
    roughness: 0.86,
    side: THREE.DoubleSide
  });

  const surfAnnulusCement = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, surfH, 28, 1, true, Math.PI * 0.52, Math.PI * 1.46),
    existingCementMat
  );
  surfAnnulusCement.position.y = surfaceCasing.position.y;
  subsurfaceGroup.add(surfAnnulusCement);

  // Production Casing: 5-1/2" 17# J-55 (0' to 6,152') — 270 deg cutaway
  const prodH = depthToY(0) - depthToY(6152);
  const productionCasing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, prodH, 32, 1, true, Math.PI * 0.5, Math.PI * 1.5),
    casingMat
  );
  productionCasing.position.y = (depthToY(0) + depthToY(6152)) / 2;
  productionCasing.userData = { partId: 'production_casing' };
  subsurfaceGroup.add(productionCasing);

  // Existing Production Annulus Cement (2,696' TOC down to 6,152' shoe)
  const existProdCemH = depthToY(2696) - depthToY(6152);
  const existProdAnnulusCem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.43, 0.43, existProdCemH, 26, 1, true, Math.PI * 0.52, Math.PI * 1.46),
    existingCementMat
  );
  existProdAnnulusCem.position.y = (depthToY(2696) + depthToY(6152)) / 2;
  subsurfaceGroup.add(existProdAnnulusCem);

  // Existing Bottom Plugs (6,094' to 6,792') & Sand Fill (6,024' to 6,094')
  const existBotPlugH = depthToY(6094) - depthToY(6792);
  const existBotPlug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, existBotPlugH, 24),
    existingCementMat
  );
  existBotPlug.position.y = (depthToY(6094) + depthToY(6792)) / 2;
  subsurfaceGroup.add(existBotPlug);

  const fillH = depthToY(6024) - depthToY(6094);
  const existingFill = new THREE.Mesh(
    new THREE.CylinderGeometry(0.27, 0.27, Math.max(0.06, fillH), 20),
    new THREE.MeshStandardMaterial({ color: 0x9b8259, roughness: 0.95 })
  );
  existingFill.position.y = (depthToY(6024) + depthToY(6094)) / 2;
  subsurfaceGroup.add(existingFill);

  // Produced Perforations Marker Band (5,510' - 6,000')
  const prodPerfGroup = new THREE.Group();
  const perfDotMat = new THREE.MeshStandardMaterial({ color: 0xed4e33, emissive: 0xed4e33, emissiveIntensity: 0.65 });
  for (let d = 5520; d <= 5990; d += 95) {
    [-0.31, 0.31].forEach((px) => {
      const dot = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 8), perfDotMat);
      dot.rotation.z = px > 0 ? -Math.PI / 2 : Math.PI / 2;
      dot.position.set(px, depthToY(d), 0.14);
      prodPerfGroup.add(dot);
    });
  }
  subsurfaceGroup.add(prodPerfGroup);

  // 4. REACTIVE UNDERGROUND FLUIDS & CEMENT PLUGS (Animated & Physics-Driven!)

  // Dynamic Water Column (rises smoothly as cement displaces fluid upward!)
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x00b0da,
    emissive: 0x004e68,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.42,
    roughness: 0.15,
    metalness: 0.1
  });
  const waterColumn = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 1, 22), waterMat);
  subsurfaceGroup.add(waterColumn);

  // Animated Fluid Displacement Bubbles (rise visibly whenever cement is pumped!)
  const displacementBubbles: THREE.Mesh[] = [];
  const bubbleGeo = new THREE.SphereGeometry(0.045, 8, 8);
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: 0x8be9ff,
    emissive: 0x00b0da,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.85
  });
  for (let i = 0; i < 20; i++) {
    const b = new THREE.Mesh(bubbleGeo, bubbleMat);
    const angle = (i * 1.7) % (Math.PI * 2);
    b.position.set(Math.cos(angle) * 0.16, depthToY(5500 - i * 240), Math.sin(angle) * 0.16);
    b.visible = false;
    subsurfaceGroup.add(b);
    displacementBubbles.push(b);
  }

  // Exposed Gas Migration Leak Bubbles (rise from 5,510'-6,000' perfs whenever plug is short/missing/channeled!)
  const gasLeakBubbles: THREE.Mesh[] = [];
  const gasBubbleMat = new THREE.MeshStandardMaterial({
    color: 0xfdb515,
    emissive: 0xed4e33,
    emissiveIntensity: 1.1,
    transparent: true,
    opacity: 0.9
  });
  for (let i = 0; i < 14; i++) {
    const gb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), gasBubbleMat);
    const angle = (i * 2.1) % (Math.PI * 2);
    gb.position.set(Math.cos(angle) * 0.14, depthToY(5800), Math.sin(angle) * 0.14);
    gb.visible = false;
    subsurfaceGroup.add(gb);
    gasLeakBubbles.push(gb);
  }

  // Surface Cellar Water / Slurry Overflow Ring (appears when over-pumping spills displaced water out surface!)
  const surfaceOverflowMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.32, 0.07, 32),
    new THREE.MeshStandardMaterial({
      color: 0x00b0da,
      emissive: 0x0080a8,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.72,
      roughness: 0.15
    })
  );
  surfaceOverflowMesh.position.set(0, BLOCK_HEIGHT + 0.04, 0);
  surfaceOverflowMesh.visible = false;
  subsurfaceGroup.add(surfaceOverflowMesh);

  // H2S Sour Gas Vapor Plume Spheres (rise out of surface cellar during H2S emergency until ESD + Rams + Flare!)
  const h2sCloudPuffs: THREE.Mesh[] = [];
  const h2sMat = new THREE.MeshStandardMaterial({
    color: 0xd9e021,
    emissive: 0x9fa800,
    emissiveIntensity: 0.7,
    transparent: true,
    opacity: 0.52,
    roughness: 0.9
  });
  for (let i = 0; i < 12; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.18 + (i % 3) * 0.07, 10, 10), h2sMat);
    const a = (i * 1.1) % (Math.PI * 2);
    puff.position.set(Math.cos(a) * 0.35, BLOCK_HEIGHT + 0.15, Math.sin(a) * 0.35);
    puff.visible = false;
    subsurfaceGroup.add(puff);
    h2sCloudPuffs.push(puff);
  }

  // Materials for Good Class G Cement vs. Water-Channeled Bad Cement vs. Mud
  const goodPlugMat = new THREE.MeshStandardMaterial({
    map: witnessCementMaps.map,
    bumpMap: witnessCementMaps.bumpMap,
    bumpScale: 0.035,
    roughness: 0.82
  });
  const badChanneledPlugMat = new THREE.MeshStandardMaterial({
    map: channeledCementMaps.map,
    bumpMap: channeledCementMaps.bumpMap,
    bumpScale: 0.055,
    roughness: 0.65,
    emissive: 0x164a66,
    emissiveIntensity: 0.25
  });
  const underfillWarnMat = new THREE.MeshStandardMaterial({
    map: goodCementMaps.map,
    bumpMap: goodCementMaps.bumpMap,
    bumpScale: 0.035,
    roughness: 0.82,
    emissive: 0xbb2031,
    emissiveIntensity: 0.3
  });
  const mud72Mat = new THREE.MeshStandardMaterial({
    map: mudMaps.map,
    bumpMap: mudMaps.bumpMap,
    bumpScale: 0.025,
    roughness: 0.88,
    transparent: true,
    opacity: 0.78
  });

  // Bottom Hydrocarbon Cement Plug (6,024' rising dynamically to bottomPlugTopFt!)
  const bottomPlugMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 1, 24), goodPlugMat);
  bottomPlugMesh.userData = { partId: 'cement_plug_bottom' };
  bottomPlugMesh.visible = false;
  subsurfaceGroup.add(bottomPlugMesh);

  // Lower 72 pcf Abandonment Mud Column (bottomPlugTopFt -> 1,715')
  const lowerMudMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1, 20), mud72Mat);
  lowerMudMesh.visible = false;
  subsurfaceGroup.add(lowerMudMesh);

  // 1,715' Squeeze Perforations (4 radial ports + explosive flash jets)
  const perfs1715Group = new THREE.Group();
  perfs1715Group.position.y = depthToY(1715);
  perfs1715Group.visible = false;
  const flashMat = new THREE.MeshStandardMaterial({
    color: 0xffc13b,
    emissive: 0xff4500,
    emissiveIntensity: 2.0
  });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.35;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.36, 10), flashMat);
    cone.rotation.z = -Math.PI / 2;
    cone.rotation.y = -a;
    cone.position.set(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34);
    perfs1715Group.add(cone);
  }
  subsurfaceGroup.add(perfs1715Group);

  // BOFW Balanced Inside Cement Plug (1,715' -> bfwPlugTopFt)
  const bfwInsidePlugMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 1, 24), goodPlugMat);
  bfwInsidePlugMesh.userData = { partId: 'bfw_cement_plug' };
  bfwInsidePlugMesh.visible = false;
  subsurfaceGroup.add(bfwInsidePlugMesh);

  // BOFW Squeezed Outside Annular Cement Sheath (outside 5-1/2" across 1,665' BOFW & 1,620' shoe!)
  const bfwOutsideSheathMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.44, 1, 26, 1, false, Math.PI * 0.48, Math.PI * 1.54),
    goodPlugMat
  );
  bfwOutsideSheathMesh.visible = false;
  subsurfaceGroup.add(bfwOutsideSheathMesh);

  // Formation Fracture Veins (visible when squeezePressurePsi > 1,850 psi — frac failure!)
  const fracGroup = new THREE.Group();
  fracGroup.position.y = depthToY(1715);
  fracGroup.visible = false;
  const fracMat = new THREE.MeshStandardMaterial({
    color: 0xed4e33,
    emissive: 0xbb2031,
    emissiveIntensity: 1.4,
    roughness: 0.4
  });
  for (let i = 0; i < 6; i++) {
    const vein = new THREE.Mesh(new THREE.BoxGeometry(0.95 + (i % 2) * 0.4, 0.055, 0.08), fracMat);
    const angle = (i * Math.PI) / 3;
    vein.rotation.y = angle;
    vein.rotation.z = (i % 2 === 0 ? 0.14 : -0.18);
    vein.position.set(Math.cos(angle) * 0.85, (i - 2.5) * 0.07, Math.sin(angle) * 0.85);
    fracGroup.add(vein);
  }
  subsurfaceGroup.add(fracGroup);

  // Upper 72 pcf Abandonment Mud Column (bfwPlugTopFt -> 50')
  const upperMudMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1, 20), mud72Mat);
  upperMudMesh.visible = false;
  subsurfaceGroup.add(upperMudMesh);

  // 50' Surface Perforations + Inside Surface Plug + Backside 5-1/2" x 9-5/8" Annulus Returns!
  const perfs50Group = new THREE.Group();
  perfs50Group.position.y = depthToY(50);
  perfs50Group.visible = false;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 8), flashMat);
    c.rotation.z = -Math.PI / 2;
    c.rotation.y = -a;
    c.position.set(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34);
    perfs50Group.add(c);
  }
  subsurfaceGroup.add(perfs50Group);

  const surfInsidePlugH = Math.max(0.18, depthToY(0) - depthToY(240));
  const surfInsidePlug = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, surfInsidePlugH, 24), goodPlugMat);
  surfInsidePlug.position.y = BLOCK_HEIGHT - surfInsidePlugH / 2;
  surfInsidePlug.visible = false;
  subsurfaceGroup.add(surfInsidePlug);

  const surfBacksidePlug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, surfInsidePlugH, 26, 1, false, Math.PI * 0.48, Math.PI * 1.54),
    goodPlugMat
  );
  surfBacksidePlug.position.y = BLOCK_HEIGHT - surfInsidePlugH / 2;
  surfBacksidePlug.visible = false;
  subsurfaceGroup.add(surfBacksidePlug);

  // 5. Movable 2-3/8" J-55 Tubing String (with Tag Caliper Indicator)
  const tubingMaps = getBrushedSteelMaps('tubing');
  const tubingMat = new THREE.MeshStandardMaterial({
    map: tubingMaps.map,
    bumpMap: tubingMaps.bumpMap,
    bumpScale: 0.02,
    metalness: 0.85,
    roughness: 0.25
  });
  const tubingStringMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1, 16), tubingMat);
  tubingStringMesh.userData = { partId: 'tubing_string' };
  subsurfaceGroup.add(tubingStringMesh);

  // Caliper Tag Weight Glow Ring at bottom of tubing
  const tagIndicatorRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.032, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xfdb515, emissive: 0xfdb515, emissiveIntensity: 0.9 })
  );
  tagIndicatorRing.rotation.x = Math.PI / 2;
  tagIndicatorRing.visible = false;
  subsurfaceGroup.add(tagIndicatorRing);

  // =========================================================================
  // SUB-SCENE B: INTERACTIVE 3D FISHING LAB OVERLAY INSIDE WELLBORE
  // =========================================================================
  const fishingLabGroup = new THREE.Group();
  fishingLabGroup.visible = false;
  subsurfaceGroup.add(fishingLabGroup);

  const fishMeshHolder = new THREE.Group();
  fishingLabGroup.add(fishMeshHolder);

  const fishingToolHolder = new THREE.Group();
  fishingLabGroup.add(fishingToolHolder);

  const fishingWorkstring = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1, 14), tubingMat);
  fishingLabGroup.add(fishingWorkstring);

  // Luminous cross-section focus ring around fish depth inside the cutaway casing
  const fishingDepthRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.024, 10, 28, Math.PI * 1.5),
    new THREE.MeshStandardMaterial({ color: 0xfdb515, emissive: 0xfdb515, emissiveIntensity: 0.85 })
  );
  fishingDepthRing.rotation.x = Math.PI / 2;
  fishingDepthRing.rotation.z = Math.PI * 0.5;
  fishingLabGroup.add(fishingDepthRing);

  let builtFishType: FishTypeId = 'none';
  let builtToolType: FishingToolId | '' = '';

  function tagInteractive(obj: THREE.Object3D, key: 'interactiveFishing' | 'interactiveTool') {
    obj.traverse((child) => {
      child.userData[key] = true;
    });
  }

  function rebuildFishMesh(fishType: FishTypeId) {
    if (builtFishType === fishType) return;
    builtFishType = fishType;
    while (fishMeshHolder.children.length > 0) fishMeshHolder.remove(fishMeshHolder.children[0]);
    if (fishType === 'none') return;

    if (fishType === 'parted_tubing') {
      // Hollow 2-3/8" J-55 parted tubing with upset coupling collar & sheared bottom edge
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.92, 20, 1, true), tubingMat);
      pipe.rotation.z = 0.06;
      fishMeshHolder.add(pipe);
      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.175, 0.175, 0.22, 20),
        new THREE.MeshStandardMaterial({ color: 0xfdb515, metalness: 0.78, roughness: 0.3 })
      );
      collar.position.y = 0.42;
      fishMeshHolder.add(collar);
      const threadBand = new THREE.Mesh(
        new THREE.TorusGeometry(0.142, 0.018, 8, 20),
        new THREE.MeshStandardMaterial({ color: 0x39444d, metalness: 0.85, roughness: 0.3 })
      );
      threadBand.rotation.x = Math.PI / 2;
      threadBand.position.y = 0.53;
      fishMeshHolder.add(threadBand);
    } else if (fishType === 'dropped_wrench') {
      // Authentic red cast-iron 24" pipe wrench wedged diagonally inside casing!
      const redIron = new THREE.MeshStandardMaterial({ color: 0xbb2031, metalness: 0.55, roughness: 0.42 });
      const forgedSteel = new THREE.MeshStandardMaterial({ color: 0x45525e, metalness: 0.86, roughness: 0.28 });
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.09, 0.09), redIron);
      handle.rotation.z = 0.62;
      fishMeshHolder.add(handle);
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.18, 0.12), redIron);
      housing.position.set(0.16, 0.16, 0);
      housing.rotation.z = 0.62;
      fishMeshHolder.add(housing);
      const hookJaw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.1), forgedSteel);
      hookJaw.position.set(0.24, 0.27, 0);
      hookJaw.rotation.z = 0.15;
      fishMeshHolder.add(hookJaw);
      const heelJaw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.1), forgedSteel);
      heelJaw.position.set(0.22, 0.14, 0);
      heelJaw.rotation.z = 0.62;
      fishMeshHolder.add(heelJaw);
      const knurlNut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.09, 14), forgedSteel);
      knurlNut.position.set(0.13, 0.22, 0);
      fishMeshHolder.add(knurlNut);
    } else if (fishType === 'wireline_ball') {
      // Dense tangled steel birdsnest of 10 wireline loops
      const wireMat = new THREE.MeshStandardMaterial({ color: 0xdce6ee, metalness: 0.92, roughness: 0.22 });
      for (let i = 0; i < 10; i++) {
        const knot = new THREE.Mesh(new THREE.TorusGeometry(0.16 + (i % 3) * 0.03, 0.018, 8, 22), wireMat);
        knot.rotation.set(i * 0.65, i * 1.15, i * 0.48);
        knot.position.set(((i % 3) - 1) * 0.04, (i - 4.5) * 0.045, (((i + 1) % 3) - 1) * 0.03);
        fishMeshHolder.add(knot);
      }
    } else if (fishType === 'stuck_packer') {
      // Cast-iron production packer with dual nitrile packing elements & opposing serrated slip rings
      const castIron = new THREE.MeshStandardMaterial({ color: 0x454f59, metalness: 0.82, roughness: 0.36 });
      const rubber = new THREE.MeshStandardMaterial({ color: 0x161a1e, roughness: 0.92 });
      const slipSteel = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.25 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.78, 22), castIron);
      fishMeshHolder.add(body);
      [-0.1, 0.1].forEach((ey) => {
        const elem = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.14, 24), rubber);
        elem.position.y = ey;
        fishMeshHolder.add(elem);
      });
      [-0.27, 0.27].forEach((sy) => {
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const slip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.08), slipSteel);
          slip.position.set(Math.cos(a) * 0.23, sy, Math.sin(a) * 0.23);
          slip.rotation.y = -a;
          fishMeshHolder.add(slip);
        }
      });
    }
    tagInteractive(fishMeshHolder, 'interactiveFishing');
  }

  function rebuildFishingToolMesh(toolId: FishingToolId) {
    if (builtToolType === toolId) return;
    builtToolType = toolId;
    while (fishingToolHolder.children.length > 0) fishingToolHolder.remove(fishingToolHolder.children[0]);

    const yellow = new THREE.MeshStandardMaterial({ color: 0xfdb515, metalness: 0.72, roughness: 0.3, side: THREE.DoubleSide });
    const red = new THREE.MeshStandardMaterial({ color: 0xed4e33, metalness: 0.75, roughness: 0.3, side: THREE.DoubleSide });
    const cyan = new THREE.MeshStandardMaterial({ color: 0x00b0da, emissive: 0x007b9a, emissiveIntensity: 0.6, metalness: 0.7, roughness: 0.25 });
    const steel = new THREE.MeshStandardMaterial({ color: 0xd0dce6, metalness: 0.88, roughness: 0.24 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xd9a738, metalness: 0.85, roughness: 0.28 });
    const blackRub = new THREE.MeshStandardMaterial({ color: 0x1a1e22, roughness: 0.9 });

    if (toolId === 'overshot') {
      // Cutaway Bowen Series 150 Overshot revealing internal helical toothed spiral grapple & packoff ring!
      const topSub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.16, 22), steel);
      topSub.position.y = 0.28;
      fishingToolHolder.add(topSub);
      const cutawayBowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.24, 0.56, 26, 1, true, Math.PI * 0.55, Math.PI * 1.45),
        yellow
      );
      fishingToolHolder.add(cutawayBowl);
      // Internal black elastomer packoff ring
      const packoff = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 10, 22), blackRub);
      packoff.rotation.x = Math.PI / 2;
      packoff.position.y = 0.16;
      fishingToolHolder.add(packoff);
      // Internal helical toothed steel spiral grapple coils visible right inside cutaway bowl!
      for (let i = 0; i < 4; i++) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.022, 8, 22), steel);
        coil.rotation.x = Math.PI / 2 + 0.14;
        coil.position.y = 0.06 - i * 0.085;
        fishingToolHolder.add(coil);
      }
      const lipGuide = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.26, 0.1, 24, 1, true, Math.PI * 0.55, Math.PI * 1.45),
        steel
      );
      lipGuide.position.y = -0.32;
      fishingToolHolder.add(lipGuide);
    } else if (toolId === 'spear') {
      // Internal releasing fishing spear with tapered mandrel & 4 wickered slips
      const sub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.18, 18), steel);
      sub.position.y = 0.28;
      fishingToolHolder.add(sub);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.06, 0.58, 18), red);
      pin.position.y = -0.05;
      fishingToolHolder.add(pin);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const slip = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 0.05), yellow);
        slip.position.set(Math.cos(a) * 0.11, -0.04, Math.sin(a) * 0.11);
        slip.rotation.y = -a;
        fishingToolHolder.add(slip);
      }
    } else if (toolId === 'magnet_basket') {
      // Permanent downhole fishing magnet with cut-lip circulating skirt, brass pole ring & magnetic field rings
      const topPin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.16, 18), steel);
      topPin.position.y = 0.28;
      fishingToolHolder.add(topPin);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.42, 24), red);
      fishingToolHolder.add(body);
      const brassPole = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 10, 24), brass);
      brassPole.rotation.x = Math.PI / 2;
      brassPole.position.y = -0.21;
      fishingToolHolder.add(brassPole);
      const magFace = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 20), steel);
      magFace.position.y = -0.22;
      fishingToolHolder.add(magFace);
      const fluxRing = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.018, 8, 24), cyan);
      fluxRing.rotation.x = Math.PI / 2;
      fluxRing.position.y = -0.32;
      fishingToolHolder.add(fluxRing);
    } else if (toolId === 'wireline_grab') {
      // 2-prong barbed wireline grab with 6 upward-angled barbs
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 16), yellow);
      hub.position.y = 0.24;
      fishingToolHolder.add(hub);
      [-0.1, 0.1].forEach((px) => {
        const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.014, 0.58, 10), steel);
        prong.position.set(px, -0.1, 0);
        fishingToolHolder.add(prong);
        [-0.22, -0.06, 0.08].forEach((by) => {
          const barb = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.085, 6), cyan);
          barb.position.set(px > 0 ? px - 0.035 : px + 0.035, by, 0);
          barb.rotation.z = px > 0 ? 0.65 : -0.65;
          fishingToolHolder.add(barb);
        });
      });
    } else {
      // Rotary Tungsten-Carbide Junk / Packer Mill with 6 protruding carbide blades
      const mill = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.4, 18), red);
      fishingToolHolder.add(mill);
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.045), yellow);
        blade.position.set(Math.cos(a) * 0.18, -0.16, Math.sin(a) * 0.18);
        blade.rotation.y = -a;
        fishingToolHolder.add(blade);
      }
      const bottomRing = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.035, 8, 18), brass);
      bottomRing.rotation.x = Math.PI / 2;
      bottomRing.position.y = -0.22;
      fishingToolHolder.add(bottomRing);
    }
    tagInteractive(fishingToolHolder, 'interactiveFishing');
  }

  // =========================================================================
  // SUB-SCENE C: 3D TOOLS, MACHINERY & WELL TYPES WORKSHOP
  // =========================================================================
  const toolsShowcase: PAToolsShowcaseController = createPAToolsShowcaseModel();
  toolsShowcase.rootGroup.visible = false;
  tagInteractive(toolsShowcase.rootGroup, 'interactiveTool');
  rootGroup.add(toolsShowcase.rootGroup);

  // Smooth animation targets updated by updateKinematics()
  let currentState: WellboreState | null = null;
  let animBottomPlugTopFt = 6024;
  let animWaterLevelFt = 420;
  let animTubingDepthFt = 5989;
  let animBfwTopFt = 1715;
  let pumpBurstTimer = 0;
  let lastSeenPumpTs = 0;
  let animFishToolY = depthToY(400);
  let animFishY = depthToY(3200);

  const updateKinematics = (state: WellboreState) => {
    currentState = state;

    const isToolsView = state.subView === 'tools_encyclopedia';
    const isFishingView = state.subView === 'fishing';

    subsurfaceGroup.visible = !isToolsView;
    toolsShowcase.rootGroup.visible = isToolsView;
    fishingLabGroup.visible = isFishingView;

    if (isToolsView) {
      toolsShowcase.setSelectedItem(state.selectedEncyclopediaItem);
      return;
    }

    // Trigger fluid surge bubbles when a pump event happens
    if (state.lastPumpEventTs && state.lastPumpEventTs !== lastSeenPumpTs) {
      lastSeenPumpTs = state.lastPumpEventTs;
      pumpBurstTimer = 3.2;
    }

    // Surface Rig vs. 6' Cutoff Plate vs. Restored Field visibility
    surfaceRigGroup.visible = !state.casingCutAt6Ft && !state.siteRestored;
    cutoffPlateGroup.visible = state.casingCutAt6Ft && !state.siteRestored;
    restoredMeadowGroup.visible = state.siteRestored;
    plaquesGroup.visible = !isFishingView;

    // Select bottom plug material based on reactive cementing quality!
    if (state.cementErrorMode === 'water_channel' || state.bottomPlugHardness === 'contaminated') {
      bottomPlugMesh.material = badChanneledPlugMat;
    } else if (
      state.cementErrorMode === 'fish_bridged' ||
      state.cementErrorMode === 'underfilled' ||
      (state.bottomPlugPumpedCf > 0 && state.bottomPlugTopFt > 5410)
    ) {
      bottomPlugMesh.material = underfillWarnMat;
    } else {
      bottomPlugMesh.material = goodPlugMat;
    }

    // Perforations & fracture veins visibility
    const activeEm = state.emergencyState;
    const isBofwFracEm =
      activeEm?.activeScenario === 'bofw_frac_lost_circ' && activeEm.status === 'active';
    perfs1715Group.visible = state.perfs1715Shot || isBofwFracEm;
    fracGroup.visible =
      state.cementErrorMode === 'formation_frac' || state.squeezePressurePsi > 1850 || isBofwFracEm;
    perfs50Group.visible = state.perfs50Shot;

    // Surface plug & backside returns
    surfInsidePlug.visible = state.surfacePlugPumpedCf > 0;
    surfBacksidePlug.visible = state.backsideReturns;

    // Fishing Lab OR cemented-in fish setup
    const showFishBridged =
      state.cementErrorMode === 'fish_bridged' && state.activeFishType !== 'none';
    if (isFishingView || showFishBridged) {
      rebuildFishMesh(state.activeFishType);
      rebuildFishingToolMesh(state.selectedFishingTool);
      fishingLabGroup.visible = true;
      fishMeshHolder.visible = state.activeFishType !== 'none';
      fishingToolHolder.visible = isFishingView && state.activeFishType !== 'none';
      fishingWorkstring.visible = isFishingView && state.activeFishType !== 'none';
      tubingStringMesh.visible = !isFishingView && state.tubingDepthFt > 25 && !state.casingCutAt6Ft;
      tagIndicatorRing.visible = !isFishingView && tagIndicatorRing.visible;
    } else {
      tubingStringMesh.visible = state.tubingDepthFt > 25 && !state.casingCutAt6Ft;
    }
  };

  const animate = (delta: number, elapsed: number) => {
    const dt = Math.min(0.05, delta);
    if (!currentState) return;

    if (currentState.subView === 'tools_encyclopedia') {
      toolsShowcase.animate(dt, elapsed, currentState.encyclopediaActionActive);
      return;
    }

    // 1. Smoothly interpolate bottom plug height (or bridged cement atop unretrieved fish!)
    const isFishBridged = currentState.cementErrorMode === 'fish_bridged';
    const plugBaseDepthFt = isFishBridged ? currentState.fishDepthFt : 6024;
    const targetBottomToc = currentState.bottomPlugPumpedCf > 0 ? currentState.bottomPlugTopFt : plugBaseDepthFt;
    animBottomPlugTopFt += (targetBottomToc - animBottomPlugTopFt) * Math.min(1, dt * 4.5);

    const botPlugH = depthToY(animBottomPlugTopFt) - depthToY(plugBaseDepthFt);
    if (botPlugH > 0.015) {
      bottomPlugMesh.visible = true;
      bottomPlugMesh.scale.y = botPlugH;
      bottomPlugMesh.position.y = (depthToY(animBottomPlugTopFt) + depthToY(plugBaseDepthFt)) / 2;
    } else {
      bottomPlugMesh.visible = false;
    }

    // 2. Smoothly interpolate water displacement level (water rises as cement enters!)
    animWaterLevelFt += (currentState.waterFluidLevelFt - animWaterLevelFt) * Math.min(1, dt * 3.5);
    const waterTopY = depthToY(animWaterLevelFt);
    const waterBotY = depthToY(animBottomPlugTopFt);
    const waterH = Math.max(0.02, waterTopY - waterBotY);
    waterColumn.visible = !currentState.mudSpottedUpper && !currentState.siteRestored && waterH > 0.05;
    waterColumn.scale.y = waterH;
    waterColumn.position.y = (waterTopY + waterBotY) / 2;

    // Animated rising fluid displacement bubbles during pumping or circulation
    if (pumpBurstTimer > 0) {
      pumpBurstTimer = Math.max(0, pumpBurstTimer - dt);
    }
    const showBubbles = pumpBurstTimer > 0 && waterColumn.visible;
    displacementBubbles.forEach((b, i) => {
      b.visible = showBubbles;
      if (showBubbles) {
        const span = Math.max(0.4, waterTopY - waterBotY);
        const phase = (elapsed * 1.45 + i * 0.27) % 1;
        b.position.y = waterBotY + phase * span;
      }
    });

    // Exposed Gas Migration Leak Bubbles & Live Emergency Gas Kick / SCP Plume!
    const em = currentState.emergencyState;
    const kickFlowing =
      em?.activeScenario === 'gas_kick_swab' &&
      em.status === 'active' &&
      (em.controls.bopRamLever !== 'closed' || em.controls.tiwValve !== 'closed' || em.controls.chokeTurns < 90);
    const scpLeaking =
      em?.activeScenario === 'trapped_pressure_scp' &&
      em.status === 'active' &&
      em.controls.bopRamLever !== 'closed';
    const perfsExposed =
      !currentState.siteRestored &&
      (currentState.subView === 'terminator3' || currentState.subView === 'emergency_drills') &&
      (kickFlowing ||
        scpLeaking ||
        currentState.bottomPlugPumpedCf <= 0 ||
        currentState.bottomPlugTopFt > 5510 ||
        currentState.cementErrorMode === 'water_channel' ||
        currentState.cementErrorMode === 'fish_bridged');
    const waterLevelForLeak = kickFlowing || scpLeaking ? 0 : currentState.waterFluidLevelFt;
    const leakSpeed = kickFlowing ? 1.55 : scpLeaking ? 1.05 : 0.65;
    gasLeakBubbles.forEach((gb, i) => {
      gb.visible = perfsExposed;
      if (perfsExposed) {
        const perfBotY = scpLeaking ? depthToY(1800) : depthToY(5950);
        const topEscapeY = depthToY(kickFlowing || scpLeaking ? 0 : Math.max(1715, waterLevelForLeak));
        const span = Math.max(0.5, topEscapeY - perfBotY);
        const phase = (elapsed * leakSpeed + i * 0.19) % 1;
        gb.position.y = perfBotY + phase * span;
        if (scpLeaking) {
          const angle = (i * 2.1) % (Math.PI * 2);
          gb.position.x = Math.cos(angle) * 0.36;
          gb.position.z = Math.sin(angle) * 0.36;
        }
      }
    });

    // H2S Sour Gas Vapor Cloud at Surface Cellar during active H2S Emergency!
    const h2sVenting =
      em?.activeScenario === 'h2s_sour_release' &&
      em.status === 'active' &&
      (!em.controls.esdPressed ||
        em.controls.bopRamLever !== 'closed' ||
        em.controls.ventDiverter !== 'flare_contain');
    h2sCloudPuffs.forEach((puff, i) => {
      puff.visible = h2sVenting;
      if (h2sVenting) {
        const phase = (elapsed * 0.55 + i * 0.16) % 1;
        const a = i * 1.1 + elapsed * 0.5;
        const rad = 0.25 + phase * 1.15;
        puff.position.set(Math.cos(a) * rad, BLOCK_HEIGHT + 0.1 + phase * 0.9, Math.sin(a) * rad);
        const sc = 0.7 + phase * 1.1;
        puff.scale.set(sc, sc * 0.75, sc);
      }
    });

    // Surface cellar water/slurry overflow pool when over-pumping exceeds wellbore volume!
    const hasOverflow =
      ((currentState.waterOverflowBbls || 0) > 0 ||
        (em?.activeScenario === 'cement_overfill_stuck' && em.status === 'active')) &&
      !currentState.siteRestored;
    surfaceOverflowMesh.visible = hasOverflow;
    if (hasOverflow) {
      const pulse = 1 + Math.sin(elapsed * 5) * 0.08;
      surfaceOverflowMesh.scale.set(pulse, 1, pulse);
    }

    // 3. Lower 72 pcf Mud Column (bottom TOC -> 1,715')
    if (currentState.mudSpottedLower) {
      const mTop = depthToY(1715);
      const mBot = depthToY(animBottomPlugTopFt);
      const mH = Math.max(0.05, mTop - mBot);
      lowerMudMesh.visible = true;
      lowerMudMesh.scale.y = mH;
      lowerMudMesh.position.y = (mTop + mBot) / 2;
    } else {
      lowerMudMesh.visible = false;
    }

    // 4. BOFW Balanced Inside & Squeezed Outside Plug (across 1,665' BOFW)
    const targetBfwToc = currentState.bfwPlugBalancedCf > 0 ? currentState.bfwPlugTopFt : 1715;
    animBfwTopFt += (targetBfwToc - animBfwTopFt) * Math.min(1, dt * 4.5);
    const bfwInH = depthToY(animBfwTopFt) - depthToY(1715);
    if (bfwInH > 0.015) {
      bfwInsidePlugMesh.visible = true;
      bfwInsidePlugMesh.scale.y = bfwInH;
      bfwInsidePlugMesh.position.y = (depthToY(animBfwTopFt) + depthToY(1715)) / 2;
      bfwInsidePlugMesh.material =
        currentState.cementErrorMode === 'water_channel' ? badChanneledPlugMat : goodPlugMat;
    } else {
      bfwInsidePlugMesh.visible = false;
    }

    if (currentState.bfwSqueezeCf > 0) {
      const sqTop = depthToY(computeBfwOutsideTopFt(currentState.bfwSqueezeCf));
      const sqBot = depthToY(1735);
      const sqH = Math.max(0.06, sqTop - sqBot);
      bfwOutsideSheathMesh.visible = true;
      bfwOutsideSheathMesh.scale.y = sqH;
      bfwOutsideSheathMesh.position.y = (sqTop + sqBot) / 2;
      bfwOutsideSheathMesh.material =
        currentState.cementErrorMode === 'formation_frac' ? underfillWarnMat : goodPlugMat;
    } else {
      bfwOutsideSheathMesh.visible = false;
    }

    // Pulse formation fracture veins if over-pressured!
    if (fracGroup.visible) {
      const s = 0.92 + Math.sin(elapsed * 9) * 0.1;
      fracGroup.scale.set(s, 1, s);
    }

    // 5. Upper 72 pcf Mud Column (BFW TOC -> 50')
    if (currentState.mudSpottedUpper) {
      const uTop = depthToY(50);
      const uBot = depthToY(animBfwTopFt);
      const uH = Math.max(0.05, uTop - uBot);
      upperMudMesh.visible = true;
      upperMudMesh.scale.y = uH;
      upperMudMesh.position.y = (uTop + uBot) / 2;
    } else {
      upperMudMesh.visible = false;
    }

    // 6. Movable 2-3/8" Tubing String (sinks through soft channeled cement on tag!)
    if (currentState.subView !== 'fishing' && tubingStringMesh.visible) {
      let targetTubingDepth = currentState.tubingDepthFt;
      if (
        currentState.bottomPlugTagged &&
        (currentState.cementErrorMode === 'water_channel' || currentState.bottomPlugHardness === 'contaminated')
      ) {
        targetTubingDepth = Math.min(6010, currentState.bottomPlugTopFt + 360);
      }
      animTubingDepthFt += (targetTubingDepth - animTubingDepthFt) * Math.min(1, dt * 4.5);

      const tTopY = BLOCK_HEIGHT + 1.4;
      const tBotY = depthToY(animTubingDepthFt);
      const tLen = Math.max(0.1, tTopY - tBotY);
      tubingStringMesh.scale.y = tLen;
      tubingStringMesh.position.y = (tTopY + tBotY) / 2;

      // Sync rig traveling block slightly with tubing depth
      rigTravelingBlock.position.y = 1.15 + (1 - animTubingDepthFt / MAX_DEPTH_FT) * 0.85;

      // Show glowing tag caliper ring when tagging fill or plug (or stuck in cement!)
      const isTagging =
        currentState.bottomPlugTagged ||
        currentState.bfwTagged ||
        currentState.programStep === 3 ||
        currentState.tubingStuckInCement;
      tagIndicatorRing.visible = isTagging;
      tagIndicatorRing.position.y = tBotY;
      if (isTagging) {
        const pass =
          !currentState.tubingStuckInCement &&
          currentState.tagTestPassed &&
          currentState.tagWeightLbs >= 3000 &&
          currentState.cementErrorMode === 'none';
        const mat = tagIndicatorRing.material as THREE.MeshStandardMaterial;
        mat.color.setHex(pass ? 0x779a3e : 0xbb2031);
        mat.emissive.setHex(pass ? 0x779a3e : 0xbb2031);
        tagIndicatorRing.scale.setScalar(1 + Math.sin(elapsed * 6) * 0.08);
      }
    }

    // 7. Interactive 3D Cross-Section Fishing Lab Animation (supports step-by-step lowering!)
    const fishBridgedVisible =
      currentState.cementErrorMode === 'fish_bridged' && currentState.activeFishType !== 'none';
    if (fishBridgedVisible && currentState.subView !== 'fishing') {
      const fishBaseY = depthToY(currentState.fishDepthFt);
      fishMeshHolder.position.y = fishBaseY;
      fishingDepthRing.visible = true;
      fishingDepthRing.position.y = fishBaseY;
    } else if (currentState.subView === 'fishing' && currentState.activeFishType !== 'none') {
      const fishBaseY = depthToY(currentState.fishDepthFt);
      fishingDepthRing.visible = true;
      fishingDepthRing.position.y = fishBaseY;

      let targetToolY = depthToY(Math.max(150, Math.min(currentState.fishDepthFt - 120, currentState.fishingToolDepthFt || 400)));
      let targetFishY = fishBaseY;

      if (currentState.fishStatus === 'retrieved') {
        targetToolY = BLOCK_HEIGHT - 0.15;
        targetFishY = BLOCK_HEIGHT - 0.58;
      } else if (currentState.fishStatus === 'engaged') {
        targetToolY = fishBaseY + 0.24;
        targetFishY = fishBaseY;
      } else if (currentState.fishStatus === 'running') {
        targetToolY = depthToY(currentState.fishingToolDepthFt || currentState.fishDepthFt - 150);
        targetFishY = fishBaseY;
      } else if (currentState.fishStatus === 'missed') {
        // Bounce off fish top visibly!
        targetToolY = fishBaseY + 0.45 + Math.abs(Math.sin(elapsed * 10)) * 0.24;
        targetFishY = fishBaseY;
      }

      animFishToolY += (targetToolY - animFishToolY) * Math.min(1, dt * 4.2);
      animFishY += (targetFishY - animFishY) * Math.min(1, dt * 3.8);

      fishingToolHolder.position.y = animFishToolY;
      fishMeshHolder.position.y = animFishY;

      if (currentState.selectedFishingTool === 'junk_mill' && (currentState.fishStatus === 'engaged' || currentState.fishStatus === 'retrieved')) {
        fishingToolHolder.rotation.y += dt * 9.5;
      } else {
        fishingToolHolder.rotation.y += dt * 0.75;
      }

      const wsTop = BLOCK_HEIGHT + 1.2;
      const wsLen = Math.max(0.1, wsTop - animFishToolY);
      fishingWorkstring.scale.y = wsLen;
      fishingWorkstring.position.y = (wsTop + animFishToolY) / 2;
    } else {
      fishingDepthRing.visible = false;
    }
  };

  const dispose = () => {
    toolsShowcase.dispose();
    rootGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material.dispose();
        }
      }
    });
  };

  return {
    rootGroup,
    updateKinematics,
    animate,
    dispose
  };
}

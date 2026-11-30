/**
 * EnvironmentalFacilityModel.ts — Procedural 3D Oilfield Lease Tank Battery & Containment Berm
 * Compliant with CalGEM Title 14 CCR § 1775–1777 (Environmental Protection & Methane Emissions).
 * Procedural PBR materials with zero external asset dependencies.
 */

import * as THREE from 'three';
import { EnvironmentalState } from '../../types/cartt';

export interface EnvironmentalMeshReferences {
  rootGroup: THREE.Group;
  tankBody: THREE.Mesh;
  thiefHatchLid: THREE.Mesh;
  ogiPlumeGroup: THREE.Group;
  bermFloor: THREE.Mesh;
  bermWalls: THREE.Group;
  updateKinematics: (state: EnvironmentalState) => void;
  animate: (delta: number, elapsed: number) => void;
  dispose: () => void;
}

export function createEnvironmentalFacilityModel(): EnvironmentalMeshReferences {
  const root = new THREE.Group();
  root.name = 'ENVIRONMENTAL_FACILITY_ROOT';

  // Materials
  const tankSteelMat = new THREE.MeshStandardMaterial({
    color: 0x526370, // Slate Steel Tank
    metalness: 0.6,
    roughness: 0.45
  });

  const tankRoofMat = new THREE.MeshStandardMaterial({
    color: 0x3b7ea1, // CalGEM Blue Top
    metalness: 0.5,
    roughness: 0.4
  });

  const bermWallMat = new THREE.MeshStandardMaterial({
    color: 0xddd5c7, // Concrete / Compacted Earth
    roughness: 0.85,
    metalness: 0.1
  });

  const bermFloorMat = new THREE.MeshStandardMaterial({
    color: 0x243340, // Impermeable Liner
    roughness: 0.7,
    metalness: 0.2
  });

  const yellowSafetyMat = new THREE.MeshStandardMaterial({
    color: 0xfdb515, // California Gold Ladder & Railing
    roughness: 0.35,
    metalness: 0.6
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc8963e,
    metalness: 0.85,
    roughness: 0.3
  });

  const thermalInfraredMat = new THREE.MeshBasicMaterial({
    color: 0xed4e33, // Glowing thermal infrared plume
    transparent: true,
    opacity: 0.65,
    wireframe: true
  });

  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [
    tankSteelMat,
    tankRoofMat,
    bermWallMat,
    bermFloorMat,
    yellowSafetyMat,
    brassMat,
    thermalInfraredMat
  ];

  const trackMesh = (mesh: THREE.Mesh) => {
    disposables.push(mesh.geometry);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // 1. Secondary Containment Berm Basin & Retaining Walls (14 CCR § 1775)
  const bermFloorGeo = new THREE.PlaneGeometry(8, 7);
  const bermFloor = trackMesh(new THREE.Mesh(bermFloorGeo, bermFloorMat));
  bermFloor.rotation.x = -Math.PI / 2;
  bermFloor.position.y = 0.02;
  root.add(bermFloor);

  const bermWalls = new THREE.Group();
  // North Wall
  const wallNGeo = new THREE.BoxGeometry(8, 0.4, 0.25);
  const wallN = trackMesh(new THREE.Mesh(wallNGeo, bermWallMat));
  wallN.position.set(0, 0.2, -3.5);
  bermWalls.add(wallN);

  // South Wall
  const wallS = trackMesh(new THREE.Mesh(wallNGeo, bermWallMat));
  wallS.position.set(0, 0.2, 3.5);
  bermWalls.add(wallS);

  // East Wall
  const wallEGeo = new THREE.BoxGeometry(0.25, 0.4, 7);
  const wallE = trackMesh(new THREE.Mesh(wallEGeo, bermWallMat));
  wallE.position.set(4, 0.2, 0);
  bermWalls.add(wallE);

  // West Wall
  const wallW = trackMesh(new THREE.Mesh(wallEGeo, bermWallMat));
  wallW.position.set(-4, 0.2, 0);
  bermWalls.add(wallW);
  root.add(bermWalls);

  // 2. 500 bbl Production Stock Tank
  const tankRadius = 1.6;
  const tankHeight = 3.6;
  const tankGeo = new THREE.CylinderGeometry(tankRadius, tankRadius, tankHeight, 32);
  const tankBody = trackMesh(new THREE.Mesh(tankGeo, tankSteelMat));
  tankBody.position.set(-1.2, tankHeight / 2 + 0.05, -0.6);
  tankBody.userData = { directAction: 'env_flir', partId: 'stock_tank' };
  root.add(tankBody);

  // Conical Roof
  const roofGeo = new THREE.ConeGeometry(tankRadius + 0.08, 0.5, 32);
  const tankRoof = trackMesh(new THREE.Mesh(roofGeo, tankRoofMat));
  tankRoof.position.set(-1.2, tankHeight + 0.3, -0.6);
  tankRoof.userData = { directAction: 'env_flir', partId: 'stock_tank' };
  root.add(tankRoof);

  // Thief Hatch (on roof — click directly in 3D/AR/VR to open or latch closed!)
  const hatchBaseGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.14, 16);
  const hatchBase = trackMesh(new THREE.Mesh(hatchBaseGeo, brassMat));
  hatchBase.position.set(-1.2, tankHeight + 0.55, 0.2);
  hatchBase.userData = { directAction: 'env_thief_hatch', partId: 'thief_hatch' };
  root.add(hatchBase);

  // Hinged Thief Hatch Lid
  const hatchLidGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.07, 16);
  const thiefHatchLid = trackMesh(new THREE.Mesh(hatchLidGeo, yellowSafetyMat));
  thiefHatchLid.position.set(-1.2, tankHeight + 0.62, 0.2);
  thiefHatchLid.userData = { directAction: 'env_thief_hatch', partId: 'thief_hatch' };
  root.add(thiefHatchLid);

  // Pressure-Vacuum Relief Valve (PVRV)
  const pvrvGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.35, 16);
  const pvrv = trackMesh(new THREE.Mesh(pvrvGeo, brassMat));
  pvrv.position.set(-1.8, tankHeight + 0.6, -0.6);
  root.add(pvrv);

  // Tank Ladder & Safety Cage
  const ladderGeo = new THREE.BoxGeometry(0.3, tankHeight, 0.08);
  const ladder = trackMesh(new THREE.Mesh(ladderGeo, yellowSafetyMat));
  ladder.position.set(-1.2 + tankRadius + 0.05, tankHeight / 2, -0.6);
  root.add(ladder);

  // Top Walkway Railing
  const railRingGeo = new THREE.TorusGeometry(0.8, 0.03, 8, 24);
  const railRing = trackMesh(new THREE.Mesh(railRingGeo, yellowSafetyMat));
  railRing.rotation.x = Math.PI / 2;
  railRing.position.set(-1.2, tankHeight + 0.9, -0.6);
  root.add(railRing);

  // 3. Two-Phase Separator Vessel (Horizontal)
  const sepGeo = new THREE.CylinderGeometry(0.65, 0.65, 2.4, 24);
  const sep = trackMesh(new THREE.Mesh(sepGeo, tankSteelMat));
  sep.rotation.z = Math.PI / 2;
  sep.position.set(2.0, 1.2, 0.6);
  root.add(sep);

  // Separator Saddle Supports
  const saddleGeo = new THREE.BoxGeometry(0.3, 0.6, 1.4);
  const saddleL = trackMesh(new THREE.Mesh(saddleGeo, bermWallMat));
  saddleL.position.set(1.3, 0.3, 0.6);
  root.add(saddleL);

  const saddleR = trackMesh(new THREE.Mesh(saddleGeo, bermWallMat));
  saddleR.position.set(2.7, 0.3, 0.6);
  root.add(saddleR);

  // 4. Interconnecting Flowline Piping
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x00b0da, metalness: 0.8, roughness: 0.3 });
  disposables.push(pipeMat);
  const pipeGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.8, 12);
  const pipe = trackMesh(new THREE.Mesh(pipeGeo, pipeMat));
  pipe.rotation.y = Math.PI / 4;
  pipe.position.set(0.4, 0.4, 0);
  root.add(pipe);

  // 5. Simulated FLIR GF320 Optical Gas Imaging (OGI) Thermal Plume
  const ogiPlumeGroup = new THREE.Group();
  ogiPlumeGroup.name = 'THERMAL_OGI_METHANE_PLUME';

  // Iridescent cloud spheres representing escaping hydrocarbon gas
  for (let i = 0; i < 6; i++) {
    const puffRadius = 0.2 + i * 0.12;
    const puffGeo = new THREE.SphereGeometry(puffRadius, 12, 12);
    const puff = new THREE.Mesh(puffGeo, thermalInfraredMat);
    puff.position.set(
      -1.2 + (Math.random() - 0.5) * 0.2,
      tankHeight + 0.7 + i * 0.35,
      0.2 + (Math.random() - 0.5) * 0.2
    );
    disposables.push(puffGeo);
    ogiPlumeGroup.add(puff);
  }
  root.add(ogiPlumeGroup);

  let currentEnvState: EnvironmentalState | null = null;
  let lidOpenLerp = 0;

  // Kinematics updater
  const updateKinematics = (state: EnvironmentalState) => {
    currentEnvState = state;

    // Berm wall height scaling & liner compliance indicator
    const hScale = Math.max(0.5, Math.min(2.2, (state.bermHeightFt || 3) / 3));
    bermWalls.scale.y = hScale;
    bermFloorMat.color.setHex(state.bermCapacityCompliant ? 0x243340 : 0x5c1d24);

    // Thermal OGI Plume visibility & FLIR infrared coloration
    if (state.thiefHatchOpen && (state.thermalOgiActive || state.methaneLeakRateScfH > 0)) {
      ogiPlumeGroup.visible = true;
      thermalInfraredMat.opacity = Math.min(0.92, 0.35 + (state.methaneLeakRateScfH / 30) * 0.55);
      thermalInfraredMat.wireframe = !state.thermalOgiActive;
      thermalInfraredMat.color.setHex(state.thermalOgiActive ? 0xed4e33 : 0x00b0da);
    } else {
      ogiPlumeGroup.visible = false;
    }

    // Shift tank material tint slightly in FLIR thermal view
    tankSteelMat.color.setHex(state.thermalOgiActive ? 0x283655 : 0x526370);
    tankRoofMat.color.setHex(state.thermalOgiActive ? 0x4d3a7a : 0x3b7ea1);
  };

  const animate = (delta: number, elapsed: number) => {
    const dt = Math.min(0.05, delta);
    if (!currentEnvState) return;

    // Smoothly hinge thief hatch lid open/shut
    const targetLid = currentEnvState.thiefHatchOpen ? 1 : 0;
    lidOpenLerp += (targetLid - lidOpenLerp) * Math.min(1, dt * 8);
    thiefHatchLid.position.y = tankHeight + 0.62 + lidOpenLerp * 0.18;
    thiefHatchLid.rotation.x = lidOpenLerp * (Math.PI / 2.6);

    // Continuously billow escaping methane plume upward in wind drift!
    if (ogiPlumeGroup.visible) {
      const rateFactor = Math.max(0.4, (currentEnvState.methaneLeakRateScfH || 10) / 14);
      ogiPlumeGroup.children.forEach((child, i) => {
        const phase = (elapsed * 0.55 * rateFactor + i / ogiPlumeGroup.children.length) % 1;
        child.position.set(
          -1.2 + phase * 0.95 + Math.sin(elapsed * 2.2 + i) * 0.14,
          tankHeight + 0.72 + phase * 2.4,
          0.2 + Math.cos(elapsed * 1.8 + i) * 0.15
        );
        const sc = 0.6 + phase * 1.55;
        child.scale.setScalar(sc);
      });
    }
  };

  const dispose = () => {
    disposables.forEach((item) => {
      item.dispose();
    });
  };

  return {
    rootGroup: root,
    tankBody,
    thiefHatchLid,
    ogiPlumeGroup,
    bermFloor,
    bermWalls,
    updateKinematics,
    animate,
    dispose
  };
}

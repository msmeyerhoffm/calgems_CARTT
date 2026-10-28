/**
 * WellControl AR Training Simulator (WCART) — BOPE Nipple-Up 3D Model
 * Procedural 3D model of the BOPE installation onto the casinghead wellhead flange.
 * Features traveling block hoist rigging, API BX-154 ring gasket seating,
 * 12-bolt star pattern torquing, BOPE test plug, and laser alignment guides.
 */

import * as THREE from 'three';
import { NippleUpState } from '../../types/cartt';

export interface BOPNippleUpMeshReferences {
  rootGroup: THREE.Group;
  hoistRiggingGroup: THREE.Group;
  suspendedStackGroup: THREE.Group;
  casingheadGroup: THREE.Group;
  gasketMesh: THREE.Mesh;
  testPlugGroup: THREE.Group;
  studNutMeshes: THREE.Mesh[];
  guidePinMeshes: THREE.Mesh[];
  laserGuides: THREE.LineSegments;
  pressureGaugeNeedle: THREE.Mesh;
  updateKinematics: (state: NippleUpState) => void;
  dispose: () => void;
}

export function createBOPNippleUpModel(): BOPNippleUpMeshReferences {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'BOP_NIPPLE_UP_ROOT';

  // PBR Industrial Materials
  const redBopMaterial = new THREE.MeshStandardMaterial({
    color: 0xbb2031, // Industrial Red
    metalness: 0.65,
    roughness: 0.28,
  });

  const steelMaterial = new THREE.MeshStandardMaterial({
    color: 0x526370, // Slate Steel
    metalness: 0.85,
    roughness: 0.2,
  });

  const chromeMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8e2dc, // Bright Chrome / Zinc
    metalness: 0.95,
    roughness: 0.12,
  });

  const goldTorquedMaterial = new THREE.MeshStandardMaterial({
    color: 0x779a3e, // Flora Green (Torqued to Spec)
    metalness: 0.8,
    roughness: 0.25,
    emissive: 0x243e10,
    emissiveIntensity: 0.4,
  });

  const darkCastMaterial = new THREE.MeshStandardMaterial({
    color: 0x1d2731, // Dark Slate
    metalness: 0.7,
    roughness: 0.45,
  });

  const concreteMaterial = new THREE.MeshStandardMaterial({
    color: 0x3a444c,
    roughness: 0.85,
    metalness: 0.1,
  });

  const yellowCraneMaterial = new THREE.MeshStandardMaterial({
    color: 0xfdb515, // California Gold Rig Crane
    metalness: 0.5,
    roughness: 0.35,
  });

  const wireRopeMaterial = new THREE.MeshStandardMaterial({
    color: 0x2b3339,
    metalness: 0.9,
    roughness: 0.4,
  });

  // Gasket Materials
  const cleanGasketMat = new THREE.MeshStandardMaterial({
    color: 0xe0e6ed,
    metalness: 0.95,
    roughness: 0.15,
  });

  const corrodedGasketMat = new THREE.MeshStandardMaterial({
    color: 0x7a4325,
    roughness: 0.85,
    metalness: 0.25,
  });

  const deformedGasketMat = new THREE.MeshStandardMaterial({
    color: 0x96603a,
    roughness: 0.65,
    metalness: 0.4,
  });

  // -------------------------------------------------------------
  // 1. Cellar Ground & Conductor Pipe Foundation
  // -------------------------------------------------------------
  const cellarGroup = new THREE.Group();
  cellarGroup.name = 'Cellar_Ground';

  // Cellar concrete floor (sloped slightly for cellar drainage)
  const floorGeo = new THREE.BoxGeometry(5.0, 0.3, 5.0);
  const floorMesh = new THREE.Mesh(floorGeo, concreteMaterial);
  floorMesh.position.y = -0.15;
  floorMesh.receiveShadow = true;
  cellarGroup.add(floorMesh);

  // Cellar pit retaining walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x252e35, roughness: 0.9 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.0, 1.2, 0.2), wallMat);
  backWall.position.set(0, 0.45, -2.4);
  cellarGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.2, 5.0), wallMat);
  leftWall.position.set(-2.4, 0.45, 0);
  cellarGroup.add(leftWall);

  // 20" Conductor Pipe stub
  const conductorGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.8, 32);
  const conductorMesh = new THREE.Mesh(conductorGeo, darkCastMaterial);
  conductorMesh.position.y = 0.25;
  conductorMesh.castShadow = true;
  conductorMesh.receiveShadow = true;
  cellarGroup.add(conductorMesh);

  rootGroup.add(cellarGroup);

  // -------------------------------------------------------------
  // 2. Fixed Casinghead Spool & API 6BX Flange
  // -------------------------------------------------------------
  const casingheadGroup = new THREE.Group();
  casingheadGroup.name = 'Casinghead_Spool';
  casingheadGroup.position.y = 0.65;

  // Casinghead lower base flange
  const baseFlangeGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.12, 32);
  const baseFlangeMesh = new THREE.Mesh(baseFlangeGeo, darkCastMaterial);
  baseFlangeMesh.position.y = 0.06;
  casingheadGroup.add(baseFlangeMesh);

  // Casinghead bowl body (11" 5,000 psi spool)
  const spoolBodyGeo = new THREE.CylinderGeometry(0.42, 0.48, 0.65, 32);
  const spoolBodyMesh = new THREE.Mesh(spoolBodyGeo, darkCastMaterial);
  spoolBodyMesh.position.y = 0.42;
  spoolBodyMesh.castShadow = true;
  casingheadGroup.add(spoolBodyMesh);

  // Top API 6BX Flange (mating face for BOPE stack)
  const topFlangeGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.16, 32);
  const topFlangeMesh = new THREE.Mesh(topFlangeGeo, steelMaterial);
  topFlangeMesh.position.y = 0.82;
  topFlangeMesh.castShadow = true;
  casingheadGroup.add(topFlangeMesh);

  // Precision Machined Ring Joint Groove on top face
  const grooveRingGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.03, 32, 1, true);
  const grooveRingMat = new THREE.MeshStandardMaterial({ color: 0x1f272e, roughness: 0.1, metalness: 0.9 });
  const grooveRingMesh = new THREE.Mesh(grooveRingGeo, grooveRingMat);
  grooveRingMesh.position.y = 0.89;
  casingheadGroup.add(grooveRingMesh);

  // 4 Tapered Alignment Guide Pins
  const guidePinMeshes: THREE.Mesh[] = [];
  const pinGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.35, 16);
  const pinTipGeo = new THREE.ConeGeometry(0.025, 0.08, 16);

  const guideAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
  guideAngles.forEach((angle, idx) => {
    const pinGroup = new THREE.Group();
    const pinShaft = new THREE.Mesh(pinGeo, chromeMaterial);
    pinShaft.position.y = 0.175;
    const pinTip = new THREE.Mesh(pinTipGeo, chromeMaterial);
    pinTip.position.y = 0.39;
    pinGroup.add(pinShaft);
    pinGroup.add(pinTip);

    pinGroup.position.set(Math.cos(angle) * 0.58, 0.9, Math.sin(angle) * 0.58);
    casingheadGroup.add(pinGroup);
    guidePinMeshes.push(pinShaft);
  });

  // Casinghead Side Wing Outlets (2-1/16" 5,000 psi with gate valve handwheels)
  const sideOutletGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.45, 16);
  const sideOutletMesh = new THREE.Mesh(sideOutletGeo, steelMaterial);
  sideOutletMesh.rotation.z = Math.PI / 2;
  sideOutletMesh.position.set(0.55, 0.42, 0);
  casingheadGroup.add(sideOutletMesh);

  // Valve body and red handwheel
  const valveBodyGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
  const valveBodyMesh = new THREE.Mesh(valveBodyGeo, redBopMaterial);
  valveBodyMesh.position.set(0.78, 0.42, 0);
  casingheadGroup.add(valveBodyMesh);

  const handwheelGeo = new THREE.TorusGeometry(0.12, 0.02, 12, 24);
  const handwheelMesh = new THREE.Mesh(handwheelGeo, redBopMaterial);
  handwheelMesh.rotation.y = Math.PI / 2;
  handwheelMesh.position.set(0.92, 0.42, 0);
  casingheadGroup.add(handwheelMesh);

  // Digital pressure gauge on wing line
  const gaugeGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.04, 24);
  gaugeGeo.rotateX(Math.PI / 2);
  const gaugeMesh = new THREE.Mesh(gaugeGeo, chromeMaterial);
  gaugeMesh.position.set(0.78, 0.6, 0);
  casingheadGroup.add(gaugeMesh);

  const needleGeo = new THREE.BoxGeometry(0.006, 0.05, 0.005);
  const needleMesh = new THREE.Mesh(needleGeo, new THREE.MeshBasicMaterial({ color: 0xed4e33 }));
  needleMesh.position.set(0.78, 0.6, 0.022);
  casingheadGroup.add(needleMesh);

  rootGroup.add(casingheadGroup);

  // -------------------------------------------------------------
  // 3. API BX-154 Ring Gasket (Octagonal Steel Cross-Section)
  // -------------------------------------------------------------
  // Octagonal ring approximated with 8 radial tubular segments
  const gasketGeo = new THREE.TorusGeometry(0.435, 0.028, 8, 36);
  gasketGeo.rotateX(Math.PI / 2);
  const gasketMesh = new THREE.Mesh(gasketGeo, cleanGasketMat);
  gasketMesh.position.set(0, 1.55, 0); // initial seated position above flange
  gasketMesh.castShadow = true;
  rootGroup.add(gasketMesh);

  // -------------------------------------------------------------
  // 4. Retrievable BOPE Test Plug inside Casinghead Bowl
  // -------------------------------------------------------------
  const testPlugGroup = new THREE.Group();
  testPlugGroup.name = 'BOPE_Test_Plug';
  testPlugGroup.position.set(0, 1.15, 0);

  // Drill pipe running neck
  const pipeNeckGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.7, 24);
  const pipeNeckMesh = new THREE.Mesh(pipeNeckGeo, steelMaterial);
  pipeNeckMesh.position.y = 0.35;
  testPlugGroup.add(pipeNeckMesh);

  // Tool joint elevator shoulder
  const toolJointGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.16, 24);
  const toolJointMesh = new THREE.Mesh(toolJointGeo, chromeMaterial);
  toolJointMesh.position.y = 0.65;
  testPlugGroup.add(toolJointMesh);

  // Elastomer packer cup (seats in bowl)
  const cupGeo = new THREE.CylinderGeometry(0.38, 0.35, 0.22, 32);
  const cupMat = new THREE.MeshStandardMaterial({ color: 0x182026, roughness: 0.9, metalness: 0.1 });
  const cupMesh = new THREE.Mesh(cupGeo, cupMat);
  cupMesh.position.y = 0.1;
  testPlugGroup.add(cupMesh);

  rootGroup.add(testPlugGroup);

  // -------------------------------------------------------------
  // 5. Suspended BOPE Stack (The Assembly Being Landed)
  // -------------------------------------------------------------
  const suspendedStackGroup = new THREE.Group();
  suspendedStackGroup.name = 'Suspended_BOPE_Stack';
  suspendedStackGroup.position.set(0, 3.5, 0); // starts hoisted

  // Bottom matching API 6BX flange (lands on casinghead)
  const stackBottomFlangeGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.16, 32);
  const stackBottomFlangeMesh = new THREE.Mesh(stackBottomFlangeGeo, steelMaterial);
  stackBottomFlangeMesh.position.y = 0.08;
  stackBottomFlangeMesh.castShadow = true;
  suspendedStackGroup.add(stackBottomFlangeMesh);

  // Lower Ram Body (Blind / Shear Ram)
  const lowerRamBodyGeo = new THREE.BoxGeometry(0.9, 0.55, 0.75);
  const lowerRamBodyMesh = new THREE.Mesh(lowerRamBodyGeo, redBopMaterial);
  lowerRamBodyMesh.position.y = 0.44;
  lowerRamBodyMesh.castShadow = true;
  suspendedStackGroup.add(lowerRamBodyMesh);

  // Ram cylinder bonnets (left & right)
  const cylinderGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.45, 24);
  cylinderGeo.rotateZ(Math.PI / 2);
  const leftCyl = new THREE.Mesh(cylinderGeo, steelMaterial);
  leftCyl.position.set(-0.65, 0.44, 0);
  suspendedStackGroup.add(leftCyl);

  const rightCyl = new THREE.Mesh(cylinderGeo, steelMaterial);
  rightCyl.position.set(0.65, 0.44, 0);
  suspendedStackGroup.add(rightCyl);

  // Drilling Spool with Kill & Choke lines
  const spoolFlangeGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.45, 32);
  const spoolMesh = new THREE.Mesh(spoolFlangeGeo, steelMaterial);
  spoolMesh.position.y = 0.95;
  spoolMesh.castShadow = true;
  suspendedStackGroup.add(spoolMesh);

  // Kill line side outlet (Left)
  const killOutletGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16);
  killOutletGeo.rotateZ(Math.PI / 2);
  const killOutletMesh = new THREE.Mesh(killOutletGeo, steelMaterial);
  killOutletMesh.position.set(-0.55, 0.95, 0);
  suspendedStackGroup.add(killOutletMesh);

  // Choke line side outlet (Right)
  const chokeOutletMesh = new THREE.Mesh(killOutletGeo, steelMaterial);
  chokeOutletMesh.position.set(0.55, 0.95, 0);
  suspendedStackGroup.add(chokeOutletMesh);

  // Upper Pipe Ram Body
  const upperRamBodyGeo = new THREE.BoxGeometry(0.9, 0.55, 0.75);
  const upperRamBodyMesh = new THREE.Mesh(upperRamBodyGeo, redBopMaterial);
  upperRamBodyMesh.position.y = 1.48;
  upperRamBodyMesh.castShadow = true;
  suspendedStackGroup.add(upperRamBodyMesh);

  // Upper Ram bonnets
  const upperLeftCyl = new THREE.Mesh(cylinderGeo, steelMaterial);
  upperLeftCyl.position.set(-0.65, 1.48, 0);
  suspendedStackGroup.add(upperLeftCyl);

  const upperRightCyl = new THREE.Mesh(cylinderGeo, steelMaterial);
  upperRightCyl.position.set(0.65, 1.48, 0);
  suspendedStackGroup.add(upperRightCyl);

  // Annular Preventer (Spherical Bonnet on top)
  const annularBaseGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.2, 32);
  const annularBaseMesh = new THREE.Mesh(annularBaseGeo, steelMaterial);
  annularBaseMesh.position.y = 1.85;
  suspendedStackGroup.add(annularBaseMesh);

  const annularDomeGeo = new THREE.SphereGeometry(0.55, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const annularDomeMesh = new THREE.Mesh(annularDomeGeo, redBopMaterial);
  annularDomeMesh.position.y = 1.95;
  annularDomeMesh.castShadow = true;
  suspendedStackGroup.add(annularDomeMesh);

  // Top flange & bell nipple stub
  const topStubGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.25, 24);
  const topStubMesh = new THREE.Mesh(topStubGeo, steelMaterial);
  topStubMesh.position.y = 2.45;
  suspendedStackGroup.add(topStubMesh);

  // 4 Heavy-duty lifting lugs on the Annular Housing
  const lugGeo = new THREE.BoxGeometry(0.08, 0.16, 0.14);
  const lugAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
  lugAngles.forEach((angle) => {
    const lug = new THREE.Mesh(lugGeo, steelMaterial);
    lug.position.set(Math.cos(angle) * 0.55, 2.05, Math.sin(angle) * 0.55);
    lug.lookAt(0, 2.05, 0);
    suspendedStackGroup.add(lug);
  });

  rootGroup.add(suspendedStackGroup);

  // -------------------------------------------------------------
  // 6. Rig Traveling Block, Hoist Rigging & Slings
  // -------------------------------------------------------------
  const hoistRiggingGroup = new THREE.Group();
  hoistRiggingGroup.name = 'Rig_Hoist_Rigging';

  // Traveling block body (large industrial yellow rig block)
  const blockGeo = new THREE.BoxGeometry(0.6, 0.8, 0.45);
  const blockMesh = new THREE.Mesh(blockGeo, yellowCraneMaterial);
  blockMesh.position.y = 5.2;
  blockMesh.castShadow = true;
  hoistRiggingGroup.add(blockMesh);

  // Heavy forged hook
  const hookGeo = new THREE.TorusGeometry(0.18, 0.05, 16, 32, Math.PI * 1.5);
  hookGeo.rotateZ(Math.PI);
  const hookMesh = new THREE.Mesh(hookGeo, steelMaterial);
  hookMesh.position.set(0, 4.65, 0);
  hoistRiggingGroup.add(hookMesh);

  // 4 Steel wire rope slings connecting hook to the 4 lifting lugs
  const slingGeo = new THREE.CylinderGeometry(0.012, 0.012, 2.4, 8);
  const slingMeshes: THREE.Mesh[] = [];
  lugAngles.forEach(() => {
    const sling = new THREE.Mesh(slingGeo, wireRopeMaterial);
    sling.castShadow = true;
    hoistRiggingGroup.add(sling);
    slingMeshes.push(sling);
  });

  rootGroup.add(hoistRiggingGroup);

  // -------------------------------------------------------------
  // 7. 12 Flange Stud Bolts & Hex Nuts (ASTM A193 B7 / 2H)
  // -------------------------------------------------------------
  const studNutMeshes: THREE.Mesh[] = [];
  const studGroup = new THREE.Group();
  studGroup.name = 'Flange_Studs_Group';
  studGroup.position.set(0, 1.52, 0);

  const boltGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.38, 12);
  const nutGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.06, 6); // 6-sided hex nut

  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI * 2) / 12;
    const x = Math.cos(angle) * 0.54;
    const z = Math.sin(angle) * 0.54;

    const singleStud = new THREE.Group();
    singleStud.position.set(x, 0, z);

    // Continuous stud bolt shank
    const boltMesh = new THREE.Mesh(boltGeo, chromeMaterial);
    singleStud.add(boltMesh);

    // Top hex nut
    const nutMesh = new THREE.Mesh(nutGeo, steelMaterial);
    nutMesh.position.y = 0.12;
    singleStud.add(nutMesh);

    studGroup.add(singleStud);
    studNutMeshes.push(nutMesh);
  }

  rootGroup.add(studGroup);

  // -------------------------------------------------------------
  // 8. Dynamic Laser Alignment Guides
  // -------------------------------------------------------------
  const laserPositions: number[] = [];
  // 4 vertical guide lines from guide pins to stack bottom flange
  for (let i = 0; i < 4; i++) {
    const angle = guideAngles[i];
    const x = Math.cos(angle) * 0.58;
    const z = Math.sin(angle) * 0.58;
    laserPositions.push(x, 1.55, z, x, 3.5, z);
  }

  const laserGeo = new THREE.BufferGeometry();
  laserGeo.setAttribute('position', new THREE.Float32BufferAttribute(laserPositions, 3));
  const laserMat = new THREE.LineBasicMaterial({
    color: 0x779a3e,
    linewidth: 2,
    transparent: true,
    opacity: 0.8,
  });
  const laserGuides = new THREE.LineSegments(laserGeo, laserMat);
  rootGroup.add(laserGuides);

  // -------------------------------------------------------------
  // Kinematics Update Method
  // -------------------------------------------------------------
  const updateKinematics = (state: NippleUpState) => {
    // 1. Hoist Elevation & Rigging Positioning
    // Scale: 1 ft = 0.28 Three.js units
    const elevationUnits = state.hoistHeightFt * 0.28;
    const targetY = 1.47 + elevationUnits;

    // Lateral offset in meters (1 in = 0.0254 m)
    const offsetX = state.lateralOffsetXIn * 0.0254;
    const offsetZ = state.lateralOffsetZIn * 0.0254;

    suspendedStackGroup.position.set(offsetX, targetY, offsetZ);
    suspendedStackGroup.rotation.x = THREE.MathUtils.degToRad(state.pitchDeg);
    suspendedStackGroup.rotation.z = THREE.MathUtils.degToRad(state.rollDeg);

    // Hoist Block moves along with the stack elevation
    const blockY = targetY + 2.8;
    hoistRiggingGroup.position.set(offsetX * 0.5, blockY - 5.2, offsetZ * 0.5);

    // Update Slings orientations
    const hookWorld = new THREE.Vector3(offsetX * 0.5, blockY - 0.55, offsetZ * 0.5);
    slingMeshes.forEach((sling, idx) => {
      const angle = lugAngles[idx];
      const lugWorld = new THREE.Vector3(
        offsetX + Math.cos(angle) * 0.55,
        targetY + 2.05,
        offsetZ + Math.sin(angle) * 0.55
      );

      const midPoint = new THREE.Vector3().addVectors(hookWorld, lugWorld).multiplyScalar(0.5);
      sling.position.copy(midPoint);
      sling.lookAt(lugWorld);
      sling.rotateX(Math.PI / 2);
      const dist = hookWorld.distanceTo(lugWorld);
      sling.scale.set(1, dist / 2.4, 1);
    });

    // 2. Gasket State & Positioning
    if (state.gasketType === 'none') {
      gasketMesh.visible = false;
    } else {
      gasketMesh.visible = true;
      if (state.gasketCondition === 'clean') {
        gasketMesh.material = cleanGasketMat;
      } else if (state.gasketCondition === 'corroded') {
        gasketMesh.material = corrodedGasketMat;
      } else {
        gasketMesh.material = deformedGasketMat;
      }

      // If seated in groove, rests on top of casinghead flange (Y = 1.48)
      // Otherwise floats slightly above awaiting placement
      if (state.gasketSeatedInGroove) {
        gasketMesh.position.set(0, 1.48, 0);
      } else {
        gasketMesh.position.set(0, 1.75, 0);
      }
    }

    // 3. Test Plug State & Visibility
    if (state.testPlugSeated) {
      testPlugGroup.visible = true;
      testPlugGroup.position.set(0, 1.25, 0);
    } else {
      // Hoisted out of hole or hidden
      testPlugGroup.visible = true;
      testPlugGroup.position.set(0, 2.8, 0);
    }

    // 4. Stud Bolts Visibility & Torquing Indicator
    // Visible only when stack is landed or very close to landing (<= 0.5 ft)
    const showStuds = state.hoistHeightFt <= 0.6;
    studGroup.visible = showStuds;

    if (showStuds) {
      studNutMeshes.forEach((nut, idx) => {
        const isTorqued = state.torquedStuds.includes(idx);
        nut.material = isTorqued ? goldTorquedMaterial : steelMaterial;
      });
    }

    // 5. Laser Alignment Guide Lines & Colors
    const isAligned =
      Math.abs(state.lateralOffsetXIn) <= 0.25 &&
      Math.abs(state.lateralOffsetZIn) <= 0.25 &&
      Math.abs(state.pitchDeg) <= 0.5 &&
      Math.abs(state.rollDeg) <= 0.5;

    laserGuides.visible = state.hoistHeightFt > 0.05;

    if (laserGuides.visible) {
      const posAttr = laserGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < 4; i++) {
        const angle = guideAngles[i];
        const basePinX = Math.cos(angle) * 0.58;
        const basePinZ = Math.sin(angle) * 0.58;

        const stackPinX = offsetX + Math.cos(angle) * 0.58;
        const stackPinZ = offsetZ + Math.sin(angle) * 0.58;

        const pIdx = i * 6;
        arr[pIdx] = basePinX;
        arr[pIdx + 1] = 1.55;
        arr[pIdx + 2] = basePinZ;

        arr[pIdx + 3] = stackPinX;
        arr[pIdx + 4] = targetY + 0.1;
        arr[pIdx + 5] = stackPinZ;
      }
      posAttr.needsUpdate = true;

      // Color code guide lines
      if (isAligned) {
        laserMat.color.setHex(0x779a3e); // Flora Green (In Spec)
      } else if (Math.abs(state.lateralOffsetXIn) <= 1.0 && Math.abs(state.lateralOffsetZIn) <= 1.0) {
        laserMat.color.setHex(0xfdb515); // California Gold (Warning)
      } else {
        laserMat.color.setHex(0xed4e33); // Safety Vermilion (Out of Tolerance)
      }
    }

    // 6. Gauge Needle Kinematics
    const currentPsi = state.highPressurePsi > 0 ? state.highPressurePsi : state.lowPressurePsi;
    const maxPsi = 5000;
    const needleAngle = (currentPsi / maxPsi) * Math.PI * 1.5;
    needleMesh.rotation.z = -needleAngle;
  };

  const dispose = () => {
    floorGeo.dispose();
    conductorGeo.dispose();
    baseFlangeGeo.dispose();
    spoolBodyGeo.dispose();
    topFlangeGeo.dispose();
    grooveRingGeo.dispose();
    pinGeo.dispose();
    pinTipGeo.dispose();
    sideOutletGeo.dispose();
    valveBodyGeo.dispose();
    handwheelGeo.dispose();
    gaugeGeo.dispose();
    needleGeo.dispose();
    gasketGeo.dispose();
    pipeNeckGeo.dispose();
    toolJointGeo.dispose();
    cupGeo.dispose();
    stackBottomFlangeGeo.dispose();
    lowerRamBodyGeo.dispose();
    cylinderGeo.dispose();
    spoolFlangeGeo.dispose();
    killOutletGeo.dispose();
    upperRamBodyGeo.dispose();
    annularBaseGeo.dispose();
    annularDomeGeo.dispose();
    topStubGeo.dispose();
    lugGeo.dispose();
    blockGeo.dispose();
    hookGeo.dispose();
    slingGeo.dispose();
    boltGeo.dispose();
    nutGeo.dispose();
    laserGeo.dispose();

    redBopMaterial.dispose();
    steelMaterial.dispose();
    chromeMaterial.dispose();
    goldTorquedMaterial.dispose();
    darkCastMaterial.dispose();
    concreteMaterial.dispose();
    yellowCraneMaterial.dispose();
    wireRopeMaterial.dispose();
    cleanGasketMat.dispose();
    corrodedGasketMat.dispose();
    deformedGasketMat.dispose();
    laserMat.dispose();
  };

  return {
    rootGroup,
    hoistRiggingGroup,
    suspendedStackGroup,
    casingheadGroup,
    gasketMesh,
    testPlugGroup,
    studNutMeshes,
    guidePinMeshes,
    laserGuides,
    pressureGaugeNeedle: needleMesh,
    updateKinematics,
    dispose,
  };
}

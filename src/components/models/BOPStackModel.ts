/**
 * Procedural 3D BOPE Stack Model
 * 100% procedural geometry and PBR materials — zero external file dependencies.
 */

import * as THREE from 'three';
import { BOPEState } from '../../types/cartt';

export interface BOPMeshReferences {
  rootGroup: THREE.Group;
  annularGroup: THREE.Group;
  upperRamGroup: THREE.Group;
  lowerRamGroup: THREE.Group;
  spoolGroup: THREE.Group;
  lowermostRamGroup: THREE.Group;
  casingheadGroup: THREE.Group;
  kellyStandpipeGroup: THREE.Group;
  updateKinematics: (state: BOPEState) => void;
  dispose: () => void;
}

export function createBOPStackModel(): BOPMeshReferences {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'BOP_STACK_ROOT';

  // PBR Industrial Materials
  const redBopMaterial = new THREE.MeshStandardMaterial({
    color: 0xbb2031, // Industrial Red
    metalness: 0.65,
    roughness: 0.28,
  });

  const orangeBopMaterial = new THREE.MeshStandardMaterial({
    color: 0xed4e33, // Safety Vermilion
    metalness: 0.6,
    roughness: 0.32,
  });

  const steelMaterial = new THREE.MeshStandardMaterial({
    color: 0x526370, // Slate Steel
    metalness: 0.85,
    roughness: 0.2,
  });

  const darkCastMaterial = new THREE.MeshStandardMaterial({
    color: 0x1d2731, // Dark Slate
    metalness: 0.7,
    roughness: 0.45,
  });

  const brassMaterial = new THREE.MeshStandardMaterial({
    color: 0xfdb515, // California Gold / Brass
    metalness: 0.8,
    roughness: 0.25,
  });

  const cyanFluidMaterial = new THREE.MeshStandardMaterial({
    color: 0x00b0da, // Pacific Cyan
    metalness: 0.3,
    roughness: 0.1,
    transparent: true,
    opacity: 0.85,
  });

  const rubberPackingMaterial = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.1,
    roughness: 0.85,
  });

  // Helper: Flange with Stud Bolts
  function createFlange(radius = 1.1, thickness = 0.25, boltCount = 12): THREE.Group {
    const flange = new THREE.Group();
    const ringGeo = new THREE.CylinderGeometry(radius, radius, thickness, 32);
    const ringMesh = new THREE.Mesh(ringGeo, steelMaterial);
    ringMesh.castShadow = true;
    ringMesh.receiveShadow = true;
    flange.add(ringMesh);

    // Stud bolts around circumference
    const boltGeo = new THREE.CylinderGeometry(0.045, 0.045, thickness * 1.4, 8);
    const nutGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.08, 6);
    for (let i = 0; i < boltCount; i++) {
      const angle = (i / boltCount) * Math.PI * 2;
      const bx = Math.cos(angle) * (radius - 0.15);
      const bz = Math.sin(angle) * (radius - 0.15);

      const bolt = new THREE.Mesh(boltGeo, brassMaterial);
      bolt.position.set(bx, 0, bz);
      flange.add(bolt);

      const topNut = new THREE.Mesh(nutGeo, brassMaterial);
      topNut.position.set(bx, thickness * 0.55, bz);
      flange.add(topNut);

      const botNut = new THREE.Mesh(nutGeo, brassMaterial);
      botNut.position.set(bx, -thickness * 0.55, bz);
      flange.add(botNut);
    }
    return flange;
  }

  // 1. CASINGHEAD & TEST PLUG (Base)
  const casingheadGroup = new THREE.Group();
  casingheadGroup.name = 'CASINGHEAD';
  casingheadGroup.userData = { partId: 'casinghead', title: 'Casinghead & Test Plug' };

  const bowlGeo = new THREE.CylinderGeometry(0.9, 0.75, 1.2, 32);
  const bowlMesh = new THREE.Mesh(bowlGeo, darkCastMaterial);
  bowlMesh.position.y = 0.6;
  casingheadGroup.add(bowlMesh);

  // Bottom wellbore conductor pipe going into ground
  const conductorGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.5, 32);
  const conductorMesh = new THREE.Mesh(conductorGeo, steelMaterial);
  conductorMesh.position.y = -1.25;
  casingheadGroup.add(conductorMesh);

  // Top flange of casinghead
  const casingTopFlange = createFlange(1.15, 0.28, 16);
  casingTopFlange.position.y = 1.2;
  casingheadGroup.add(casingTopFlange);

  // Side outlet valves on casinghead
  const sidePipeGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.8, 16);
  const leftSidePipe = new THREE.Mesh(sidePipeGeo, steelMaterial);
  leftSidePipe.rotation.z = Math.PI / 2;
  leftSidePipe.position.set(-0.9, 0.6, 0);
  casingheadGroup.add(leftSidePipe);

  const leftValveWheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 24), redBopMaterial);
  leftValveWheel.rotation.y = Math.PI / 2;
  leftValveWheel.position.set(-1.3, 0.6, 0);
  casingheadGroup.add(leftValveWheel);

  const rightSidePipe = new THREE.Mesh(sidePipeGeo, steelMaterial);
  rightSidePipe.rotation.z = Math.PI / 2;
  rightSidePipe.position.set(0.9, 0.6, 0);
  casingheadGroup.add(rightSidePipe);

  const rightValveWheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 24), redBopMaterial);
  rightValveWheel.rotation.y = Math.PI / 2;
  rightValveWheel.position.set(1.3, 0.6, 0);
  casingheadGroup.add(rightValveWheel);

  rootGroup.add(casingheadGroup);

  // Helper: Create Ram Preventer Module
  function createRamPreventer(name: string, partId: string, baseColorMat: THREE.Material): { group: THREE.Group; leftRam: THREE.Mesh; rightRam: THREE.Mesh } {
    const ramGroup = new THREE.Group();
    ramGroup.name = name;
    ramGroup.userData = { partId, title: name };

    // Central cylindrical wellbore pass-through
    const bodyGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.95, 32);
    const bodyMesh = new THREE.Mesh(bodyGeo, baseColorMat);
    bodyMesh.castShadow = true;
    ramGroup.add(bodyMesh);

    // Bottom & Top Flanges
    const bFlange = createFlange(1.15, 0.2, 16);
    bFlange.position.y = -0.45;
    ramGroup.add(bFlange);

    const tFlange = createFlange(1.15, 0.2, 16);
    tFlange.position.y = 0.45;
    ramGroup.add(tFlange);

    // Left hydraulic cylinder & bonnet
    const cylGeo = new THREE.CylinderGeometry(0.38, 0.38, 1.2, 24);
    const leftCyl = new THREE.Mesh(cylGeo, baseColorMat);
    leftCyl.rotation.z = Math.PI / 2;
    leftCyl.position.set(-1.15, 0, 0);
    leftCyl.castShadow = true;
    ramGroup.add(leftCyl);

    // Left locking wheel / screw
    const screwGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 12);
    const leftScrew = new THREE.Mesh(screwGeo, steelMaterial);
    leftScrew.rotation.z = Math.PI / 2;
    leftScrew.position.set(-1.9, 0, 0);
    ramGroup.add(leftScrew);

    const leftWheel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 8, 24), brassMaterial);
    leftWheel.rotation.y = Math.PI / 2;
    leftWheel.position.set(-2.15, 0, 0);
    ramGroup.add(leftWheel);

    // Right hydraulic cylinder & bonnet
    const rightCyl = new THREE.Mesh(cylGeo, baseColorMat);
    rightCyl.rotation.z = Math.PI / 2;
    rightCyl.position.set(1.15, 0, 0);
    rightCyl.castShadow = true;
    ramGroup.add(rightCyl);

    const rightScrew = new THREE.Mesh(screwGeo, steelMaterial);
    rightScrew.rotation.z = Math.PI / 2;
    rightScrew.position.set(1.9, 0, 0);
    ramGroup.add(rightScrew);

    const rightWheel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 8, 24), brassMaterial);
    rightWheel.rotation.y = Math.PI / 2;
    rightWheel.position.set(2.15, 0, 0);
    ramGroup.add(rightWheel);

    // Internal moving ram blocks (visible in cutaway)
    const ramBlockGeo = new THREE.BoxGeometry(0.55, 0.45, 0.5);
    const leftRam = new THREE.Mesh(ramBlockGeo, steelMaterial);
    leftRam.position.set(-0.55, 0, 0);
    ramGroup.add(leftRam);

    const rightRam = new THREE.Mesh(ramBlockGeo, steelMaterial);
    rightRam.position.set(0.55, 0, 0);
    ramGroup.add(rightRam);

    return { group: ramGroup, leftRam, rightRam };
  }

  // 2. LOWERMOST RAM (Variable Bore Ram)
  const lowermostRam = createRamPreventer('LOWERMOST_RAM', 'lowermost_vbr', redBopMaterial);
  const lowermostRamGroup = lowermostRam.group;
  lowermostRamGroup.position.y = 1.9;
  rootGroup.add(lowermostRamGroup);

  // 3. DRILLING SPOOL WITH KILL & CHOKE LINES
  const spoolGroup = new THREE.Group();
  spoolGroup.name = 'DRILLING_SPOOL';
  spoolGroup.userData = { partId: 'drilling_spool', title: 'Drilling Spool with Kill & Choke Manifolds' };
  spoolGroup.position.y = 2.95;

  const spoolBodyGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.8, 32);
  const spoolBody = new THREE.Mesh(spoolBodyGeo, steelMaterial);
  spoolGroup.add(spoolBody);

  const spoolBFlange = createFlange(1.15, 0.18, 16);
  spoolBFlange.position.y = -0.4;
  spoolGroup.add(spoolBFlange);

  const spoolTFlange = createFlange(1.15, 0.18, 16);
  spoolTFlange.position.y = 0.4;
  spoolGroup.add(spoolTFlange);

  // KILL LINE (Left)
  const killPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.8, 16), steelMaterial);
  killPipe.rotation.z = Math.PI / 2;
  killPipe.position.set(-1.4, 0, 0);
  spoolGroup.add(killPipe);

  // Kill Line Master Valve
  const killMasterValve = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), darkCastMaterial);
  killMasterValve.position.set(-1.1, 0, 0);
  spoolGroup.add(killMasterValve);

  const killHandwheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20), brassMaterial);
  killHandwheel.rotation.x = Math.PI / 2;
  killHandwheel.position.set(-1.1, 0.25, 0);
  spoolGroup.add(killHandwheel);

  // Kill Check Valve & Mud pump inlet
  const killCheckValve = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.35, 16), redBopMaterial);
  killCheckValve.position.set(-1.8, 0, 0);
  killCheckValve.rotation.z = Math.PI / 2;
  spoolGroup.add(killCheckValve);

  // CHOKE LINE (Right)
  const chokePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 16), steelMaterial);
  chokePipe.rotation.z = Math.PI / 2;
  chokePipe.position.set(1.6, 0, 0);
  spoolGroup.add(chokePipe);

  // Choke Master Valve
  const chokeMaster = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.3), darkCastMaterial);
  chokeMaster.position.set(1.1, 0, 0);
  spoolGroup.add(chokeMaster);

  const chokeHandwheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20), brassMaterial);
  chokeHandwheel.rotation.x = Math.PI / 2;
  chokeHandwheel.position.set(1.1, 0.25, 0);
  spoolGroup.add(chokeHandwheel);

  // HCR Hydraulic Valve on Choke Line
  const hcrActuator = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.45, 16), orangeBopMaterial);
  hcrActuator.position.set(1.7, 0, 0);
  hcrActuator.rotation.z = Math.PI / 2;
  spoolGroup.add(hcrActuator);

  // Targeted Tee & Adjustable Choke Manifold
  const targetedTee = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 0.32), steelMaterial);
  targetedTee.position.set(2.4, 0, 0);
  spoolGroup.add(targetedTee);

  const adjChokeDial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 16), brassMaterial);
  adjChokeDial.position.set(2.4, 0.3, 0);
  spoolGroup.add(adjChokeDial);

  rootGroup.add(spoolGroup);

  // 4. LOWER RAM (Blind/Shear Ram)
  const lowerRam = createRamPreventer('LOWER_RAM', 'lower_blind_ram', orangeBopMaterial);
  const lowerRamGroup = lowerRam.group;
  lowerRamGroup.position.y = 4.0;
  rootGroup.add(lowerRamGroup);

  // 5. UPPER RAM (Pipe Ram)
  const upperRam = createRamPreventer('UPPER_RAM', 'upper_pipe_ram', redBopMaterial);
  const upperRamGroup = upperRam.group;
  upperRamGroup.position.y = 5.05;
  rootGroup.add(upperRamGroup);

  // 6. ANNULAR PREVENTER ("BAG")
  const annularGroup = new THREE.Group();
  annularGroup.name = 'ANNULAR_BAG';
  annularGroup.userData = { partId: 'annular_bag', title: 'Annular Preventer ("Bag")' };
  annularGroup.position.y = 6.45;

  // Spherical domed body
  const annBodyGeo = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.72);
  const annBodyMesh = new THREE.Mesh(annBodyGeo, redBopMaterial);
  annBodyMesh.rotation.x = Math.PI;
  annBodyMesh.position.y = 0.55;
  annBodyMesh.castShadow = true;
  annularGroup.add(annBodyMesh);

  // Lower flange
  const annBFlange = createFlange(1.25, 0.24, 20);
  annBFlange.position.y = -0.55;
  annularGroup.add(annBFlange);

  // Top bolted head cover
  const annHead = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 0.4, 32), steelMaterial);
  annHead.position.y = 0.65;
  annularGroup.add(annHead);

  const annTFlange = createFlange(1.15, 0.22, 16);
  annTFlange.position.y = 0.9;
  annularGroup.add(annTFlange);

  // Internal doughnut rubber packing element
  const packingGeo = new THREE.TorusGeometry(0.48, 0.24, 16, 32);
  const packingMesh = new THREE.Mesh(packingGeo, rubberPackingMaterial);
  packingMesh.rotation.x = Math.PI / 2;
  packingMesh.position.y = 0.1;
  annularGroup.add(packingMesh);

  rootGroup.add(annularGroup);

  // 7. KELLY COCKS, FLOWLINE & STANDPIPE
  const kellyStandpipeGroup = new THREE.Group();
  kellyStandpipeGroup.name = 'KELLY_STANDPIPE';
  kellyStandpipeGroup.position.y = 7.9;

  // Flowline Bell Nipple
  const bellNipple = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.8, 24), steelMaterial);
  kellyStandpipeGroup.add(bellNipple);

  // Flow line outlet pipe (angled toward mud pits)
  const flowlinePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.2, 16), steelMaterial);
  flowlinePipe.rotation.z = Math.PI / 3;
  flowlinePipe.position.set(1.4, 0.2, 0);
  kellyStandpipeGroup.add(flowlinePipe);

  // Lower Kelly Cock
  const lowerCock = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.65, 6), redBopMaterial);
  lowerCock.position.y = 0.8;
  kellyStandpipeGroup.add(lowerCock);

  // Central drill pipe running through
  const drillPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 11.5, 24), steelMaterial);
  drillPipe.position.y = -3.5;
  drillPipe.castShadow = true;
  kellyStandpipeGroup.add(drillPipe);

  // Upper Kelly Cock
  const upperCock = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.65, 6), redBopMaterial);
  upperCock.position.y = 1.9;
  kellyStandpipeGroup.add(upperCock);

  // Standpipe with 4" Standpipe Valve and Bourdon gauge
  const standpipeArm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.4, 16), steelMaterial);
  standpipeArm.rotation.z = -Math.PI / 3;
  standpipeArm.position.set(-1.4, 1.3, 0);
  kellyStandpipeGroup.add(standpipeArm);

  const standpipeGauge = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 24), brassMaterial);
  standpipeGauge.rotation.x = Math.PI / 2;
  standpipeGauge.position.set(-2.4, 2.1, 0);
  kellyStandpipeGroup.add(standpipeGauge);

  rootGroup.add(kellyStandpipeGroup);

  // Animated Kinematics Controller
  const updateKinematics = (state: BOPEState) => {
    // Ram block movement: Open (retracted) vs Closed (touching center)
    const upperTargetX = state.upperPipeRamOpen ? 0.55 : 0.22;
    upperRam.leftRam.position.x = -upperTargetX;
    upperRam.rightRam.position.x = upperTargetX;

    const lowerTargetX = state.lowerBlindRamOpen ? 0.55 : 0.05;
    lowerRam.leftRam.position.x = -lowerTargetX;
    lowerRam.rightRam.position.x = lowerTargetX;

    const vbrTargetX = state.lowermostVbrOpen ? 0.55 : 0.24;
    lowermostRam.leftRam.position.x = -vbrTargetX;
    lowermostRam.rightRam.position.x = vbrTargetX;

    // Annular packing squeeze scale
    const packingScale = state.annularOpen ? 1.0 : 0.72;
    packingMesh.scale.set(packingScale, packingScale, 1.0);

    // HCR valve color state
    (hcrActuator.material as THREE.MeshStandardMaterial).color.setHex(state.hcrChokeValveOpen ? 0x00b0da : 0xed4e33);

    // Vertical exploded separation along Y axis based on explodedOffset (0 to 1)
    const factor = state.explodedOffset * 1.4;
    casingheadGroup.position.y = 0;
    lowermostRamGroup.position.y = 1.9 + factor * 0.4;
    spoolGroup.position.y = 2.95 + factor * 0.9;
    lowerRamGroup.position.y = 4.0 + factor * 1.5;
    upperRamGroup.position.y = 5.05 + factor * 2.1;
    annularGroup.position.y = 6.45 + factor * 2.8;
    kellyStandpipeGroup.position.y = 7.9 + factor * 3.6;
  };

  const dispose = () => {
    redBopMaterial.dispose();
    orangeBopMaterial.dispose();
    steelMaterial.dispose();
    darkCastMaterial.dispose();
    brassMaterial.dispose();
    cyanFluidMaterial.dispose();
    rubberPackingMaterial.dispose();
  };

  return {
    rootGroup,
    annularGroup,
    upperRamGroup,
    lowerRamGroup,
    spoolGroup,
    lowermostRamGroup,
    casingheadGroup,
    kellyStandpipeGroup,
    updateKinematics,
    dispose
  };
}

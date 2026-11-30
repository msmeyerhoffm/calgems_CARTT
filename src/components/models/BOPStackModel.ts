import * as THREE from 'three';
import { BOPEState } from '../../types/cartt';
import { createBOPPart, materials } from './BOPPartLibrary';

export interface BOPMeshReferences {
  rootGroup: THREE.Group;
  annularGroup: THREE.Group;
  upperRamGroup: THREE.Group;
  lowerRamGroup: THREE.Group;
  spoolGroup: THREE.Group;
  lowermostRamGroup: THREE.Group;
  casingheadGroup: THREE.Group;
  kellyStandpipeGroup: THREE.Group;
  modularGroup: THREE.Group;
  updateKinematics: (state: BOPEState) => void;
  animate: (delta: number, elapsed: number) => void;
  dispose: () => void;
}

function tagDirectAction(obj: THREE.Object3D, action: string, partId: string) {
  obj.traverse((child) => {
    child.userData.directAction = action;
    child.userData.partId = partId;
  });
}

interface RamActuatorRig {
  leftPiston: THREE.Mesh;
  rightPiston: THREE.Mesh;
  statusLamp: THREE.Mesh;
  statusMat: THREE.MeshStandardMaterial;
  currentClosed: number; // 0 = open, 1 = closed
  targetClosed: number;
}

export function createBOPStackModel(): BOPMeshReferences {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'BOP_STACK_ROOT';

  const modularGroup = new THREE.Group();
  modularGroup.name = 'MODULAR_STACK_GROUP';
  rootGroup.add(modularGroup);

  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  const cyanFluidMaterial = new THREE.MeshStandardMaterial({
    color: 0x00b0da,
    emissive: 0x007b9a,
    emissiveIntensity: 0.75,
    metalness: 0.2,
    roughness: 0.15,
    transparent: true,
    opacity: 0.85
  });
  disposables.push(cyanFluidMaterial);

  const pistonSteelMat = new THREE.MeshStandardMaterial({
    color: 0xd9e4ec,
    metalness: 0.9,
    roughness: 0.2
  });
  disposables.push(pistonSteelMat);

  const annularRubberMat = new THREE.MeshStandardMaterial({
    color: 0x161b20,
    metalness: 0.1,
    roughness: 0.85
  });
  disposables.push(annularRubberMat);

  // Legacy Components
  const casingheadGroup = new THREE.Group();
  const lowermostRamGroup = new THREE.Group();
  const spoolGroup = new THREE.Group();
  const lowerRamGroup = new THREE.Group();
  const upperRamGroup = new THREE.Group();
  const annularGroup = new THREE.Group();
  const kellyStandpipeGroup = new THREE.Group();

  const createRamActuatorRig = (parent: THREE.Group): RamActuatorRig => {
    const pistonGeo = new THREE.BoxGeometry(0.68, 0.36, 0.42);
    disposables.push(pistonGeo);
    const leftPiston = new THREE.Mesh(pistonGeo, pistonSteelMat);
    leftPiston.position.set(-0.85, 0, 0.65);
    parent.add(leftPiston);

    const rightPiston = new THREE.Mesh(pistonGeo, pistonSteelMat);
    rightPiston.position.set(0.85, 0, 0.65);
    parent.add(rightPiston);

    const lampGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.14, 18);
    const statusMat = new THREE.MeshStandardMaterial({
      color: 0x779a3e,
      emissive: 0x779a3e,
      emissiveIntensity: 0.8
    });
    disposables.push(lampGeo, statusMat);
    const statusLamp = new THREE.Mesh(lampGeo, statusMat);
    statusLamp.rotation.x = Math.PI / 2;
    statusLamp.position.set(0, 0, 0.92);
    parent.add(statusLamp);

    return { leftPiston, rightPiston, statusLamp, statusMat, currentClosed: 0, targetClosed: 0 };
  };

  // 1. Casinghead
  casingheadGroup.add(createBOPPart('casing_head'));
  tagDirectAction(casingheadGroup, 'bop_casinghead', 'casing_head');
  rootGroup.add(casingheadGroup);

  // 2. Lowermost VBR
  lowermostRamGroup.add(createBOPPart('vbr_ram'));
  const vbrRig = createRamActuatorRig(lowermostRamGroup);
  lowermostRamGroup.position.y = 1.9;
  tagDirectAction(lowermostRamGroup, 'bop_vbr', 'vbr_ram');
  rootGroup.add(lowermostRamGroup);

  // 3. Drilling Spool + Interactive HCR Choke Valve (Right) & Kill Line Valve (Left)
  spoolGroup.add(createBOPPart('drilling_spool'));
  spoolGroup.position.y = 2.95;

  // HCR Hydraulic Choke Valve Assembly (Right side, directly clickable!)
  const hcrGroup = new THREE.Group();
  hcrGroup.position.set(2.35, 0, 0);
  const hcrBodyGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.72, 20);
  const hcrMat = new THREE.MeshStandardMaterial({
    color: 0xfdb515,
    metalness: 0.7,
    roughness: 0.3
  });
  disposables.push(hcrBodyGeo, hcrMat);
  const hcrBody = new THREE.Mesh(hcrBodyGeo, hcrMat);
  hcrGroup.add(hcrBody);

  const hcrStatusMat = new THREE.MeshStandardMaterial({
    color: 0x779a3e,
    emissive: 0x779a3e,
    emissiveIntensity: 0.85
  });
  const hcrLampGeo = new THREE.SphereGeometry(0.14, 14, 14);
  disposables.push(hcrStatusMat, hcrLampGeo);
  const hcrLamp = new THREE.Mesh(hcrLampGeo, hcrStatusMat);
  hcrLamp.position.set(0, 0.44, 0);
  hcrGroup.add(hcrLamp);

  // Choke discharge pressurized fluid stream (visible when HCR is open!)
  const chokeFlowGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.4, 12);
  disposables.push(chokeFlowGeo);
  const chokeFlowMesh = new THREE.Mesh(chokeFlowGeo, cyanFluidMaterial);
  chokeFlowMesh.rotation.z = Math.PI / 2;
  chokeFlowMesh.position.set(0.95, 0, 0);
  chokeFlowMesh.visible = false;
  hcrGroup.add(chokeFlowMesh);

  tagDirectAction(hcrGroup, 'bop_hcr', 'hcr_choke');
  spoolGroup.add(hcrGroup);

  // Kill Line Gate Valve Assembly (Left side, directly clickable!)
  const killGroup = new THREE.Group();
  killGroup.position.set(-2.25, 0, 0);
  const killWheelGeo = new THREE.TorusGeometry(0.28, 0.045, 10, 22);
  const killStatusMat = new THREE.MeshStandardMaterial({
    color: 0x3b7ea1,
    emissive: 0x004e68,
    emissiveIntensity: 0.45
  });
  disposables.push(killWheelGeo, killStatusMat);
  const killWheel = new THREE.Mesh(killWheelGeo, killStatusMat);
  killWheel.rotation.y = Math.PI / 2;
  killGroup.add(killWheel);
  tagDirectAction(killGroup, 'bop_kill', 'kill_line');
  spoolGroup.add(killGroup);

  rootGroup.add(spoolGroup);

  // 4. Lower Blind/Shear Ram
  lowerRamGroup.add(createBOPPart('blind_ram'));
  const lowerBlindRig = createRamActuatorRig(lowerRamGroup);
  lowerRamGroup.position.y = 4.0;
  tagDirectAction(lowerRamGroup, 'bop_lower', 'blind_ram');
  rootGroup.add(lowerRamGroup);

  // 5. Upper Pipe Ram
  upperRamGroup.add(createBOPPart('pipe_ram'));
  const upperPipeRig = createRamActuatorRig(upperRamGroup);
  upperRamGroup.position.y = 5.05;
  tagDirectAction(upperRamGroup, 'bop_upper', 'pipe_ram');
  rootGroup.add(upperRamGroup);

  // 6. Annular Preventer + Live Contracting Elastomer Bag Ring
  annularGroup.add(createBOPPart('annular'));
  const annularSealGeo = new THREE.TorusGeometry(0.62, 0.22, 16, 28);
  disposables.push(annularSealGeo);
  const annularSealRing = new THREE.Mesh(annularSealGeo, annularRubberMat);
  annularSealRing.rotation.x = Math.PI / 2;
  annularSealRing.position.set(0, 0.35, 0);
  annularGroup.add(annularSealRing);

  const annularLampMat = new THREE.MeshStandardMaterial({
    color: 0x779a3e,
    emissive: 0x779a3e,
    emissiveIntensity: 0.9
  });
  const annularLampGeo = new THREE.TorusGeometry(1.18, 0.045, 10, 32);
  disposables.push(annularLampMat, annularLampGeo);
  const annularLampRing = new THREE.Mesh(annularLampGeo, annularLampMat);
  annularLampRing.rotation.x = Math.PI / 2;
  annularLampRing.position.set(0, 0.55, 0);
  annularGroup.add(annularLampRing);

  annularGroup.position.y = 6.45;
  tagDirectAction(annularGroup, 'bop_annular', 'annular_preventer');
  rootGroup.add(annularGroup);

  // 7. Kelly / Drill Pipe + Animated Mud Flow Beads inside Bore
  const bellNippleGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.8, 24);
  const drillPipeGeo = new THREE.CylinderGeometry(0.24, 0.24, 11.5, 24);
  disposables.push(bellNippleGeo, drillPipeGeo);
  const bellNipple = new THREE.Mesh(bellNippleGeo, materials.steel);
  kellyStandpipeGroup.add(bellNipple);
  const drillPipe = new THREE.Mesh(drillPipeGeo, materials.steel);
  drillPipe.position.y = -3.5;
  kellyStandpipeGroup.add(drillPipe);
  kellyStandpipeGroup.position.y = 7.9;
  rootGroup.add(kellyStandpipeGroup);

  // Mud/Well Flow Visual Indicator Beads rising out Bell Nipple when flow is open
  const flowBeads: THREE.Mesh[] = [];
  const beadGeo = new THREE.SphereGeometry(0.09, 10, 10);
  disposables.push(beadGeo);
  for (let i = 0; i < 8; i++) {
    const bead = new THREE.Mesh(beadGeo, cyanFluidMaterial);
    const a = (i / 8) * Math.PI * 2;
    bead.position.set(Math.cos(a) * 0.42, 1.5 + i * 0.85, Math.sin(a) * 0.42);
    rootGroup.add(bead);
    flowBeads.push(bead);
  }

  let currentState: BOPEState | null = null;
  let annularClosedLerp = 0;

  const updateKinematics = (state: BOPEState) => {
    currentState = state;
    const isModular = state.isModularMode;

    casingheadGroup.visible = !isModular;
    lowermostRamGroup.visible = !isModular;
    spoolGroup.visible = !isModular;
    lowerRamGroup.visible = !isModular;
    upperRamGroup.visible = !isModular;
    annularGroup.visible = !isModular;
    kellyStandpipeGroup.visible = !isModular;
    modularGroup.visible = isModular;

    if (isModular) {
      if (modularGroup.children.length !== state.components.length) {
        modularGroup.clear();
        let currentY = 0;
        state.components.forEach((comp) => {
          const part = createBOPPart(comp.type);
          part.position.y = currentY + comp.heightFt * 0.5;
          modularGroup.add(part);
          currentY += comp.heightFt;
        });
      }
      return;
    }

    // Legacy exploded offset
    const factor = state.explodedOffset * 1.4;
    casingheadGroup.position.y = 0;
    lowermostRamGroup.position.y = 1.9 + factor * 0.4;
    spoolGroup.position.y = 2.95 + factor * 0.9;
    lowerRamGroup.position.y = 4.0 + factor * 1.5;
    upperRamGroup.position.y = 5.05 + factor * 2.1;
    annularGroup.position.y = 6.45 + factor * 2.8;
    kellyStandpipeGroup.position.y = 7.9 + factor * 3.6;

    // Set target closed states (0 = OPEN, 1 = SEALED CLOSED)
    upperPipeRig.targetClosed = state.upperPipeRamOpen ? 0 : 1;
    lowerBlindRig.targetClosed = state.lowerBlindRamOpen ? 0 : 1;
    vbrRig.targetClosed = state.lowermostVbrOpen ? 0 : 1;

    // Status lamp colors (Green = OPEN, Crimson = SEALED)
    const setRigColor = (rig: RamActuatorRig, isOpen: boolean) => {
      const hex = isOpen ? 0x779a3e : 0xed4e33;
      rig.statusMat.color.setHex(hex);
      rig.statusMat.emissive.setHex(hex);
    };
    setRigColor(upperPipeRig, state.upperPipeRamOpen);
    setRigColor(lowerBlindRig, state.lowerBlindRamOpen);
    setRigColor(vbrRig, state.lowermostVbrOpen);

    // Annular halo indicator
    const annHex = state.annularOpen ? 0x779a3e : 0xed4e33;
    annularLampMat.color.setHex(annHex);
    annularLampMat.emissive.setHex(annHex);

    // HCR Choke Valve open/closed indicator & live choke stream
    const hcrHex = state.hcrChokeValveOpen ? 0x00b0da : 0x779a3e;
    hcrStatusMat.color.setHex(hcrHex);
    hcrStatusMat.emissive.setHex(hcrHex);
    chokeFlowMesh.visible = state.hcrChokeValveOpen;

    // Kill Line Master Valve rotation & color
    killWheel.rotation.x = state.killLineMasterOpen ? Math.PI / 2 : 0;
    killStatusMat.color.setHex(state.killLineMasterOpen ? 0x00b0da : 0x3b7ea1);

    // Hide drill pipe section below blind ram if blind/shear ram sheared shut!
    drillPipe.scale.y = state.lowerBlindRamOpen ? 1.0 : 0.42;
    drillPipe.position.y = state.lowerBlindRamOpen ? -3.5 : -0.4;
  };

  const animate = (delta: number, elapsed: number) => {
    const dt = Math.min(0.05, delta);
    if (!currentState || currentState.isModularMode) return;

    // Smoothly slide hydraulic ram pistons inward when closing & outward when opening!
    [upperPipeRig, lowerBlindRig, vbrRig].forEach((rig) => {
      rig.currentClosed += (rig.targetClosed - rig.currentClosed) * Math.min(1, dt * 8);
      const xOffset = 0.85 - rig.currentClosed * 0.5; // 0.85 open -> 0.35 sealed tight!
      rig.leftPiston.position.x = -xOffset;
      rig.rightPiston.position.x = xOffset;
    });

    // Smoothly contract annular elastomer packing ring around drill pipe when closed
    const targetAnn = currentState.annularOpen ? 0 : 1;
    annularClosedLerp += (targetAnn - annularClosedLerp) * Math.min(1, dt * 7);
    const ringScale = 1.0 - annularClosedLerp * 0.38;
    annularSealRing.scale.set(ringScale, ringScale, 1 + annularClosedLerp * 0.4);

    // Pulse choke discharge stream when HCR valve is open
    if (chokeFlowMesh.visible) {
      const pulse = 1 + Math.sin(elapsed * 14) * 0.18;
      chokeFlowMesh.scale.set(pulse, 1, pulse);
    }

    // Animate well flow beads rising through stack when open; stop immediately when any ram seals!
    const flowing =
      currentState.annularOpen &&
      currentState.upperPipeRamOpen &&
      currentState.lowerBlindRamOpen &&
      currentState.lowermostVbrOpen &&
      currentState.mudFlowGpm > 0;
    flowBeads.forEach((bead, i) => {
      bead.visible = flowing;
      if (flowing) {
        const phase = (elapsed * (currentState!.mudPumpRunning ? 1.15 : 0.55) + i / flowBeads.length) % 1;
        bead.position.y = 1.2 + phase * 6.8;
      }
    });
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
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
    modularGroup,
    updateKinematics,
    animate,
    dispose
  };
}

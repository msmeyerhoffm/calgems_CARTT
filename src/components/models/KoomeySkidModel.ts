/**
 * Procedural 3D Koomey Accumulator Skid Model
 * Features 16 accumulator bottles, triplex pump, reservoir, and 4-way control levers.
 */

import * as THREE from 'three';
import { KoomeySkidState } from '../../types/cartt';

export interface KoomeyMeshReferences {
  rootGroup: THREE.Group;
  bottleGroup: THREE.Group;
  bladderMesh: THREE.Mesh;
  fluidMesh: THREE.Mesh;
  pumpMesh: THREE.Mesh;
  leversGroup: THREE.Group;
  updateKinematics: (state: KoomeySkidState) => void;
  dispose: () => void;
}

export function createKoomeySkidModel(): KoomeyMeshReferences {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'KOOMEY_SKID_ROOT';

  const redMat = new THREE.MeshStandardMaterial({
    color: 0xbb2031, // Industrial Red
    metalness: 0.65,
    roughness: 0.28,
  });

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x526370,
    metalness: 0.85,
    roughness: 0.2,
  });

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1d2731,
    metalness: 0.7,
    roughness: 0.45,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xfdb515,
    metalness: 0.8,
    roughness: 0.25,
  });

  const n2BladderMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    roughness: 0.9,
    metalness: 0.1,
  });

  const hydFluidMat = new THREE.MeshStandardMaterial({
    color: 0xed4e33, // Vermilion hydraulic fluid
    metalness: 0.2,
    roughness: 0.15,
    transparent: true,
    opacity: 0.9,
  });

  // Base Skid Platform
  const skidBaseGeo = new THREE.BoxGeometry(6.4, 0.25, 3.2);
  const skidBase = new THREE.Mesh(skidBaseGeo, darkMat);
  skidBase.position.y = 0.125;
  skidBase.castShadow = true;
  skidBase.receiveShadow = true;
  rootGroup.add(skidBase);

  // Hydraulic Fluid Reservoir Tank
  const reservoirGeo = new THREE.BoxGeometry(5.8, 1.4, 1.2);
  const reservoir = new THREE.Mesh(reservoirGeo, redMat);
  reservoir.position.set(0, 0.95, -0.7);
  reservoir.castShadow = true;
  rootGroup.add(reservoir);

  // Electrical Triplex Pump Housing
  const pumpGeo = new THREE.BoxGeometry(1.6, 1.1, 0.9);
  const pumpMesh = new THREE.Mesh(pumpGeo, redMat);
  pumpMesh.position.set(-1.8, 0.8, 0.7);
  pumpMesh.castShadow = true;
  pumpMesh.userData = { directAction: 'koomey_pump', partId: 'triplex_pump' };
  rootGroup.add(pumpMesh);

  // Electric Motor Cylinder
  const motorGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.9, 24);
  const motor = new THREE.Mesh(motorGeo, darkMat);
  motor.rotation.z = Math.PI / 2;
  motor.position.set(-2.4, 0.8, 0.7);
  motor.userData = { directAction: 'koomey_pump', partId: 'triplex_pump' };
  rootGroup.add(motor);

  // Accumulator Bottles (16 bottles: 2 rows of 8 bottles)
  const bottleGroup = new THREE.Group();
  bottleGroup.position.set(0, 0, 0);

  const bottleHeight = 2.4;
  const bottleRadius = 0.22;
  const bottleBodyGeo = new THREE.CylinderGeometry(bottleRadius, bottleRadius, bottleHeight * 0.75, 20);
  const bottleCapGeo = new THREE.SphereGeometry(bottleRadius, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);

  const rows = 2;
  const cols = 8;
  const spacingX = 0.58;
  const spacingZ = 0.65;
  const startX = -((cols - 1) * spacingX) / 2;
  const startZ = -0.3;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const singleBottle = new THREE.Group();
      const bx = startX + c * spacingX;
      const bz = startZ + r * spacingZ;

      const body = new THREE.Mesh(bottleBodyGeo, redMat);
      body.position.y = bottleHeight * 0.5;
      body.castShadow = true;
      singleBottle.add(body);

      const topCap = new THREE.Mesh(bottleCapGeo, redMat);
      topCap.position.y = bottleHeight * 0.5 + (bottleHeight * 0.75) / 2;
      singleBottle.add(topCap);

      const botCap = new THREE.Mesh(bottleCapGeo, redMat);
      botCap.rotation.x = Math.PI;
      botCap.position.y = bottleHeight * 0.5 - (bottleHeight * 0.75) / 2;
      singleBottle.add(botCap);

      // Top nitrogen gas pre-charge valve
      const n2Valve = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 12), brassMat);
      n2Valve.position.y = bottleHeight * 0.5 + (bottleHeight * 0.75) / 2 + bottleRadius + 0.08;
      singleBottle.add(n2Valve);

      singleBottle.position.set(bx, 0.25, bz);
      bottleGroup.add(singleBottle);
    }
  }
  rootGroup.add(bottleGroup);

  // Cutaway Interactive Bottle (Front Center for inspection)
  const cutawayBottle = new THREE.Group();
  cutawayBottle.position.set(1.4, 0.4, 0.85);

  const cutawayShellGeo = new THREE.CylinderGeometry(0.35, 0.35, 2.2, 24, 1, false, 0, Math.PI * 1.25);
  const cutawayShell = new THREE.Mesh(cutawayShellGeo, redMat);
  cutawayBottle.add(cutawayShell);

  // Animated N2 Bladder inside cutaway bottle
  const bladderGeo = new THREE.CylinderGeometry(0.3, 0.3, 1.2, 20);
  const bladderMesh = new THREE.Mesh(bladderGeo, n2BladderMat);
  bladderMesh.position.y = 0.5;
  cutawayBottle.add(bladderMesh);

  // Animated Hydraulic Fluid volume inside cutaway bottle
  const fluidGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.8, 20);
  const fluidMesh = new THREE.Mesh(fluidGeo, hydFluidMat);
  fluidMesh.position.y = -0.5;
  cutawayBottle.add(fluidMesh);

  rootGroup.add(cutawayBottle);

  // Gauge Panel on Top of Skid
  const gaugePanel = new THREE.Group();
  gaugePanel.position.set(0, 2.6, 0.1);

  const panelBacking = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.8, 0.1), darkMat);
  gaugePanel.add(panelBacking);

  // 3 Bourdon Pressure Gauges
  const gaugeDialGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24);
  const gaugeAccum = new THREE.Mesh(gaugeDialGeo, brassMat);
  gaugeAccum.rotation.x = Math.PI / 2;
  gaugeAccum.position.set(-0.7, 0, 0.05);
  gaugePanel.add(gaugeAccum);

  const gaugeManifold = new THREE.Mesh(gaugeDialGeo, brassMat);
  gaugeManifold.rotation.x = Math.PI / 2;
  gaugeManifold.position.set(0, 0, 0.05);
  gaugePanel.add(gaugeManifold);

  const gaugeAnnular = new THREE.Mesh(gaugeDialGeo, brassMat);
  gaugeAnnular.rotation.x = Math.PI / 2;
  gaugeAnnular.position.set(0.7, 0, 0.05);
  gaugePanel.add(gaugeAnnular);

  rootGroup.add(gaugePanel);

  // 4-Way Valve Levers for Rams
  const leversGroup = new THREE.Group();
  leversGroup.position.set(0, 1.9, 0.4);

  const leverPositions = [-1.2, -0.6, 0, 0.6, 1.2];
  for (let i = 0; i < leverPositions.length; i++) {
    const lx = leverPositions[i];
    const valveBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), darkMat);
    valveBody.position.set(lx, 0, 0);
    leversGroup.add(valveBody);

    const leverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.45, 12), steelMat);
    leverArm.position.set(lx, 0.25, 0);
    leverArm.rotation.z = (i % 2 === 0 ? 0.25 : -0.25);
    leversGroup.add(leverArm);

    const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), brassMat);
    leverKnob.position.set(lx, 0.48, 0);
    leversGroup.add(leverKnob);
  }
  leversGroup.traverse((child) => {
    child.userData.directAction = 'koomey_drawdown';
    child.userData.partId = 'four_way_levers';
  });
  rootGroup.add(leversGroup);

  const updateKinematics = (state: KoomeySkidState) => {
    // Bladder expands as hydraulic fluid drains during drawdown:
    const fraction = (state.accumulatorPsi - 1000) / 2000; // 0 to 1
    const clamped = Math.max(0.1, Math.min(1.0, fraction));

    bladderMesh.scale.set(1.0, 1.4 - clamped * 0.4, 1.0);
    fluidMesh.scale.set(1.0, clamped, 1.0);
    fluidMesh.position.y = -0.5 - (1.0 - clamped) * 0.25;

    // Throw hydraulic 4-way levers visually as drawdown progresses
    leversGroup.children.forEach((child, idx) => {
      if (idx % 3 === 1) {
        const leverIdx = Math.floor(idx / 3);
        child.rotation.z = state.drawdownStep > leverIdx + 1 ? -0.45 : 0.35;
      }
    });

    // Pump vibration simulation when powerOn is true
    if (state.powerOn) {
      pumpMesh.position.x = -1.8 + Math.sin(Date.now() * 0.05) * 0.003;
    }
  };

  const dispose = () => {
    redMat.dispose();
    steelMat.dispose();
    darkMat.dispose();
    brassMat.dispose();
    n2BladderMat.dispose();
    hydFluidMat.dispose();
  };

  return {
    rootGroup,
    bottleGroup,
    bladderMesh,
    fluidMesh,
    pumpMesh,
    leversGroup,
    updateKinematics,
    dispose
  };
}

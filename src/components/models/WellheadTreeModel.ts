/**
 * WellheadTreeModel.ts — Procedural 3D Production Wellhead (Christmas Tree) & Surface Safety
 * Compliant with CalGEM Title 14 CCR § 1724.3 and API Spec 6A.
 * Procedural PBR materials with zero external asset dependencies.
 */

import * as THREE from 'three';
import { WellheadState } from '../../types/cartt';

export interface WellheadMeshReferences {
  rootGroup: THREE.Group;
  upperMasterActuator: THREE.Mesh;
  lowerMasterWheel: THREE.Mesh;
  productionChokeWheel: THREE.Mesh;
  swabValveWheel: THREE.Mesh;
  pressureNeedle: THREE.Mesh;
  esdIndicator: THREE.Mesh;
  scssvLine: THREE.Line;
  updateKinematics: (state: WellheadState) => void;
  dispose: () => void;
}

export function createWellheadTreeModel(): WellheadMeshReferences {
  const root = new THREE.Group();
  root.name = 'WELLHEAD_TREE_ROOT';

  // PBR Materials
  const castSteelMat = new THREE.MeshStandardMaterial({
    color: 0x3b7ea1, // CalGEM Blue body
    metalness: 0.8,
    roughness: 0.35
  });

  const safetyRedMat = new THREE.MeshStandardMaterial({
    color: 0xbb2031, // Emergency Crimson
    metalness: 0.5,
    roughness: 0.3
  });

  const valveGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfdb515, // California Gold handwheels
    metalness: 0.7,
    roughness: 0.4
  });

  const flangeSteelMat = new THREE.MeshStandardMaterial({
    color: 0x526370, // Slate Steel
    metalness: 0.85,
    roughness: 0.25
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xc8963e,
    metalness: 0.9,
    roughness: 0.3
  });

  const whiteGaugeMat = new THREE.MeshStandardMaterial({
    color: 0xebf1f5,
    roughness: 0.2
  });

  // Track disposables
  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [
    castSteelMat,
    safetyRedMat,
    valveGoldMat,
    flangeSteelMat,
    brassMat,
    whiteGaugeMat
  ];

  const trackMesh = (mesh: THREE.Mesh) => {
    disposables.push(mesh.geometry);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // 1. Casinghead Bowl & Base Flange (Ground level)
  const baseFlangeGeo = new THREE.CylinderGeometry(0.7, 0.75, 0.25, 24);
  const baseFlange = trackMesh(new THREE.Mesh(baseFlangeGeo, flangeSteelMat));
  baseFlange.position.y = 0.125;
  root.add(baseFlange);

  // 12 Perimeter Stud Bolts on Base Flange
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const studGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.35, 8);
    const stud = trackMesh(new THREE.Mesh(studGeo, flangeSteelMat));
    stud.position.set(Math.cos(angle) * 0.6, 0.15, Math.sin(angle) * 0.6);
    root.add(stud);
  }

  // 2. Tubing Head Spool
  const tubingHeadGeo = new THREE.CylinderGeometry(0.5, 0.55, 0.6, 24);
  const tubingHead = trackMesh(new THREE.Mesh(tubingHeadGeo, castSteelMat));
  tubingHead.position.y = 0.55;
  root.add(tubingHead);

  // Side test ports on Tubing Head
  const portGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 12);
  const portL = trackMesh(new THREE.Mesh(portGeo, brassMat));
  portL.rotation.z = Math.PI / 2;
  portL.position.set(0.55, 0.55, 0);
  root.add(portL);

  const portR = trackMesh(new THREE.Mesh(portGeo, brassMat));
  portR.rotation.z = Math.PI / 2;
  portR.position.set(-0.55, 0.55, 0);
  root.add(portR);

  // Tubing head top flange
  const midFlangeGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.18, 24);
  const midFlange = trackMesh(new THREE.Mesh(midFlangeGeo, flangeSteelMat));
  midFlange.position.y = 0.94;
  root.add(midFlange);

  // 3. Lower Master Gate Valve (Manual)
  const lowerBodyGeo = new THREE.BoxGeometry(0.65, 0.7, 0.65);
  const lowerBody = trackMesh(new THREE.Mesh(lowerBodyGeo, castSteelMat));
  lowerBody.position.y = 1.38;
  root.add(lowerBody);

  // Manual Handwheel for Lower Master Valve
  const stemGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.45, 12);
  const stemLower = trackMesh(new THREE.Mesh(stemGeo, flangeSteelMat));
  stemLower.rotation.x = Math.PI / 2;
  stemLower.position.set(0, 1.38, 0.45);
  root.add(stemLower);

  const wheelGeo = new THREE.TorusGeometry(0.28, 0.04, 12, 24);
  const lowerMasterWheel = trackMesh(new THREE.Mesh(wheelGeo, valveGoldMat));
  lowerMasterWheel.position.set(0, 1.38, 0.68);
  lowerMasterWheel.userData = { directAction: 'wellhead_lower_master', partId: 'lower_master' };
  lowerBody.userData = { directAction: 'wellhead_lower_master', partId: 'lower_master' };
  root.add(lowerMasterWheel);

  // 4. Upper Master Gate Valve with Hydraulic Fail-Safe Actuator (ESD target)
  const upperBodyGeo = new THREE.BoxGeometry(0.7, 0.75, 0.7);
  const upperBody = trackMesh(new THREE.Mesh(upperBodyGeo, safetyRedMat));
  upperBody.position.y = 2.15;
  upperBody.userData = { directAction: 'wellhead_upper_master', partId: 'upper_master' };
  root.add(upperBody);

  // Big Hydraulic Cylinder Actuator on Side
  const actuatorGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.7, 24);
  const upperMasterActuator = trackMesh(new THREE.Mesh(actuatorGeo, safetyRedMat));
  upperMasterActuator.rotation.x = Math.PI / 2;
  upperMasterActuator.position.set(0, 2.15, 0.65);
  upperMasterActuator.userData = { directAction: 'wellhead_upper_master', partId: 'upper_master' };
  root.add(upperMasterActuator);

  // Visual open/close status bonnet indicator on top of actuator
  const bonnetGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.15, 12);
  const esdIndicator = trackMesh(new THREE.Mesh(bonnetGeo, new THREE.MeshStandardMaterial({ color: 0x779a3e }))); // Green = Open
  disposables.push(esdIndicator.material as THREE.Material);
  esdIndicator.rotation.x = Math.PI / 2;
  esdIndicator.position.set(0, 2.15, 1.05);
  esdIndicator.userData = { directAction: 'wellhead_upper_master', partId: 'upper_master' };
  root.add(esdIndicator);

  // 5. Flow Cross / Tee
  const crossVerticalGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.8, 24);
  const crossVertical = trackMesh(new THREE.Mesh(crossVerticalGeo, castSteelMat));
  crossVertical.position.y = 2.9;
  root.add(crossVertical);

  const crossHorizontalGeo = new THREE.CylinderGeometry(0.28, 0.28, 1.6, 24);
  const crossHorizontal = trackMesh(new THREE.Mesh(crossHorizontalGeo, castSteelMat));
  crossHorizontal.rotation.z = Math.PI / 2;
  crossHorizontal.position.y = 2.9;
  root.add(crossHorizontal);

  // 6. Production Wing (Right Side) with Adjustable Choke
  const prodWingFlangeGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.12, 16);
  const prodWingFlange = trackMesh(new THREE.Mesh(prodWingFlangeGeo, flangeSteelMat));
  prodWingFlange.rotation.z = Math.PI / 2;
  prodWingFlange.position.set(0.85, 2.9, 0);
  root.add(prodWingFlange);

  // Wing Valve Body
  const prodWingValveGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
  const prodWingValve = trackMesh(new THREE.Mesh(prodWingValveGeo, castSteelMat));
  prodWingValve.position.set(1.15, 2.9, 0);
  prodWingValve.userData = { directAction: 'wellhead_prod_wing', partId: 'prod_wing' };
  root.add(prodWingValve);

  // Adjustable Choke Body & Dial Wheel
  const chokeBodyGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.4, 16);
  const chokeBody = trackMesh(new THREE.Mesh(chokeBodyGeo, flangeSteelMat));
  chokeBody.rotation.z = Math.PI / 2;
  chokeBody.position.set(1.5, 2.9, 0);
  chokeBody.userData = { directAction: 'wellhead_prod_wing', partId: 'prod_wing' };
  root.add(chokeBody);

  const chokeWheelGeo = new THREE.TorusGeometry(0.18, 0.03, 12, 20);
  const productionChokeWheel = trackMesh(new THREE.Mesh(chokeWheelGeo, valveGoldMat));
  productionChokeWheel.position.set(1.75, 2.9, 0);
  productionChokeWheel.rotation.y = Math.PI / 2;
  productionChokeWheel.userData = { directAction: 'wellhead_prod_wing', partId: 'prod_wing' };
  root.add(productionChokeWheel);

  // Flowline discharge elbow pointing down
  const pipeGeo = new THREE.CylinderGeometry(0.14, 0.14, 1.2, 16);
  const prodFlowline = trackMesh(new THREE.Mesh(pipeGeo, castSteelMat));
  prodFlowline.position.set(1.5, 2.2, 0);
  root.add(prodFlowline);

  // 7. Kill Wing (Left Side)
  const killWingFlange = trackMesh(new THREE.Mesh(prodWingFlangeGeo, flangeSteelMat));
  killWingFlange.rotation.z = Math.PI / 2;
  killWingFlange.position.set(-0.85, 2.9, 0);
  root.add(killWingFlange);

  const killWingValve = trackMesh(new THREE.Mesh(prodWingValveGeo, castSteelMat));
  killWingValve.position.set(-1.15, 2.9, 0);
  killWingValve.userData = { directAction: 'wellhead_kill_wing', partId: 'kill_wing' };
  root.add(killWingValve);

  // Kill wing blind cap
  const killCapGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.15, 16);
  const killCap = trackMesh(new THREE.Mesh(killCapGeo, flangeSteelMat));
  killCap.rotation.z = Math.PI / 2;
  killCap.position.set(-1.42, 2.9, 0);
  root.add(killCap);

  // 8. Swab Valve (Top Vertical) & Tree Cap
  const swabValveGeo = new THREE.BoxGeometry(0.55, 0.6, 0.55);
  const swabValve = trackMesh(new THREE.Mesh(swabValveGeo, castSteelMat));
  swabValve.position.y = 3.6;
  root.add(swabValve);

  const swabStem = trackMesh(new THREE.Mesh(stemGeo, flangeSteelMat));
  swabStem.rotation.x = Math.PI / 2;
  swabStem.position.set(0, 3.6, 0.38);
  root.add(swabStem);

  const swabValveWheel = trackMesh(new THREE.Mesh(wheelGeo, valveGoldMat));
  swabValveWheel.position.set(0, 3.6, 0.58);
  root.add(swabValveWheel);

  // Tree Top Cap
  const treeCapGeo = new THREE.CylinderGeometry(0.3, 0.4, 0.35, 24);
  const treeCap = trackMesh(new THREE.Mesh(treeCapGeo, flangeSteelMat));
  treeCap.position.y = 4.05;
  root.add(treeCap);

  // 9. Analog Pressure Gauge on Tree Cap
  const gaugeBodyGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 24);
  const gaugeBody = trackMesh(new THREE.Mesh(gaugeBodyGeo, flangeSteelMat));
  gaugeBody.rotation.x = Math.PI / 2;
  gaugeBody.position.set(0, 4.4, 0.1);
  root.add(gaugeBody);

  const gaugeFaceGeo = new THREE.CircleGeometry(0.18, 24);
  const gaugeFace = trackMesh(new THREE.Mesh(gaugeFaceGeo, whiteGaugeMat));
  gaugeFace.position.set(0, 4.4, 0.15);
  root.add(gaugeFace);

  const needleGeo = new THREE.BoxGeometry(0.015, 0.12, 0.01);
  const needleMat = new THREE.MeshStandardMaterial({ color: 0xed4e33 });
  disposables.push(needleGeo, needleMat);
  const pressureNeedle = new THREE.Mesh(needleGeo, needleMat);
  pressureNeedle.position.set(0, 4.4, 0.16);
  root.add(pressureNeedle);

  // 10. SCSSV Braided Hydraulic Control Line
  const scssvPoints = [
    new THREE.Vector3(-0.4, 0.55, 0.2),
    new THREE.Vector3(-0.8, 1.2, 0.4),
    new THREE.Vector3(-1.2, 1.4, 0.3),
    new THREE.Vector3(-1.6, 1.2, 0)
  ];
  const scssvGeo = new THREE.BufferGeometry().setFromPoints(scssvPoints);
  const scssvMat = new THREE.LineBasicMaterial({ color: 0x00b0da, linewidth: 2 });
  disposables.push(scssvGeo, scssvMat);
  const scssvLine = new THREE.Line(scssvGeo, scssvMat);
  root.add(scssvLine);

  // 11. Remote ESD Control Panel Stand
  const standGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 12);
  const stand = trackMesh(new THREE.Mesh(standGeo, flangeSteelMat));
  stand.position.set(-1.6, 0.6, 0);
  root.add(stand);

  const esdBoxGeo = new THREE.BoxGeometry(0.35, 0.45, 0.2);
  const esdBox = trackMesh(new THREE.Mesh(esdBoxGeo, safetyRedMat));
  esdBox.position.set(-1.6, 1.2, 0);
  esdBox.userData = { directAction: 'wellhead_esd', partId: 'esd_station' };
  root.add(esdBox);

  // Push button actuator on ESD station
  const esdBtnGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.08, 16);
  const esdBtn = trackMesh(new THREE.Mesh(esdBtnGeo, valveGoldMat));
  esdBtn.rotation.x = Math.PI / 2;
  esdBtn.position.set(-1.6, 1.2, 0.12);
  esdBtn.userData = { directAction: 'wellhead_esd', partId: 'esd_station' };
  root.add(esdBtn);

  // Kinematics updater
  const updateKinematics = (state: WellheadState) => {
    // Upper master hydraulic actuator movement
    if (state.upperMasterOpen && !state.esdTriggered) {
      upperMasterActuator.position.z = 0.65;
      (esdIndicator.material as THREE.MeshStandardMaterial).color.setHex(0x779a3e); // Green
      pressureNeedle.rotation.z = -Math.PI / 4; // Pointing to ~850 psi
    } else {
      upperMasterActuator.position.z = 0.55; // Pushed in / closed
      (esdIndicator.material as THREE.MeshStandardMaterial).color.setHex(0xbb2031); // Red = Closed
      pressureNeedle.rotation.z = Math.PI / 2; // Zero psi
    }

    // Lower master handwheel rotation
    lowerMasterWheel.rotation.z = state.lowerMasterOpen ? 0 : Math.PI / 2;

    // Production choke wheel
    productionChokeWheel.rotation.x = state.productionWingOpen ? 0 : Math.PI / 3;
  };

  const dispose = () => {
    disposables.forEach((item) => {
      item.dispose();
    });
  };

  return {
    rootGroup: root,
    upperMasterActuator,
    lowerMasterWheel,
    productionChokeWheel,
    swabValveWheel,
    pressureNeedle,
    esdIndicator,
    scssvLine,
    updateKinematics,
    dispose
  };
}

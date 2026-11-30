/**
 * UICWellModel.ts — Procedural 3D Class II Injection Wellhead & Mechanical Integrity Testing (MIT)
 * Compliant with CalGEM Title 14 CCR § 1724.6–1724.10.
 * Procedural PBR materials with zero external asset dependencies.
 */

import * as THREE from 'three';
import { UICState } from '../../types/cartt';

export interface UICMeshReferences {
  rootGroup: THREE.Group;
  chartPenRed: THREE.Mesh;
  chartPenBlue: THREE.Mesh;
  packerElements: THREE.Group;
  gaugeNeedle: THREE.Mesh;
  updateKinematics: (state: UICState) => void;
  dispose: () => void;
}

export function createUICWellModel(): UICMeshReferences {
  const root = new THREE.Group();
  root.name = 'UIC_WELL_ROOT';

  // Materials
  const castSteelMat = new THREE.MeshStandardMaterial({
    color: 0x3b7ea1, // CalGEM Blue
    metalness: 0.8,
    roughness: 0.35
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

  const packerRubberMat = new THREE.MeshStandardMaterial({
    color: 0x1d2731, // Hardened Nitrile Elastomer
    roughness: 0.85,
    metalness: 0.1
  });

  const casingSteelMat = new THREE.MeshStandardMaterial({
    color: 0x526370,
    metalness: 0.7,
    roughness: 0.4
  });

  const tubingMat = new THREE.MeshStandardMaterial({
    color: 0x00b0da, // Pacific Cyan Coated Tubing
    metalness: 0.75,
    roughness: 0.3
  });

  const chartHousingMat = new THREE.MeshStandardMaterial({
    color: 0x243340,
    metalness: 0.6,
    roughness: 0.4
  });

  const chartFaceMat = new THREE.MeshStandardMaterial({
    color: 0xebf1f5,
    roughness: 0.3
  });

  const penRedMat = new THREE.MeshBasicMaterial({ color: 0xbb2031 }); // Annulus Red Pen
  const penBlueMat = new THREE.MeshBasicMaterial({ color: 0x00b0da }); // Tubing Blue Pen

  const disposables: (THREE.BufferGeometry | THREE.Material)[] = [
    castSteelMat,
    flangeSteelMat,
    brassMat,
    packerRubberMat,
    casingSteelMat,
    tubingMat,
    chartHousingMat,
    chartFaceMat,
    penRedMat,
    penBlueMat
  ];

  const trackMesh = (mesh: THREE.Mesh) => {
    disposables.push(mesh.geometry);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // 1. Surface Injection Wellhead (Ground Level & Flanges)
  const baseFlangeGeo = new THREE.CylinderGeometry(0.65, 0.7, 0.2, 24);
  const baseFlange = trackMesh(new THREE.Mesh(baseFlangeGeo, flangeSteelMat));
  baseFlange.position.y = 0.1;
  root.add(baseFlange);

  const casingheadGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.5, 24);
  const casinghead = trackMesh(new THREE.Mesh(casingheadGeo, castSteelMat));
  casinghead.position.y = 0.45;
  root.add(casinghead);

  // Annulus SAPT Test Valve on side of casinghead
  const annulusValveGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.35, 12);
  const annulusValve = trackMesh(new THREE.Mesh(annulusValveGeo, brassMat));
  annulusValve.rotation.z = Math.PI / 2;
  annulusValve.position.set(0.55, 0.45, 0);
  root.add(annulusValve);

  // Tubing Head Spool
  const tubingHeadGeo = new THREE.CylinderGeometry(0.42, 0.45, 0.55, 24);
  const tubingHead = trackMesh(new THREE.Mesh(tubingHeadGeo, castSteelMat));
  tubingHead.position.y = 0.95;
  root.add(tubingHead);

  // Injection Flowline Master Valve
  const masterValveGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  const masterValve = trackMesh(new THREE.Mesh(masterValveGeo, castSteelMat));
  masterValve.position.y = 1.5;
  root.add(masterValve);

  // Top Injection Tree Cap & Analog Pressure Gauge
  const topCapGeo = new THREE.CylinderGeometry(0.25, 0.32, 0.25, 20);
  const topCap = trackMesh(new THREE.Mesh(topCapGeo, flangeSteelMat));
  topCap.position.y = 1.85;
  root.add(topCap);

  // Analog Gauge
  const gaugeGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.06, 20);
  const gauge = trackMesh(new THREE.Mesh(gaugeGeo, flangeSteelMat));
  gauge.rotation.x = Math.PI / 2;
  gauge.position.set(0, 2.12, 0.08);
  root.add(gauge);

  const gaugeFaceGeo = new THREE.CircleGeometry(0.16, 20);
  const gaugeFace = trackMesh(new THREE.Mesh(gaugeFaceGeo, chartFaceMat));
  gaugeFace.position.set(0, 2.12, 0.12);
  root.add(gaugeFace);

  const needleGeo = new THREE.BoxGeometry(0.015, 0.1, 0.01);
  const needleMat = new THREE.MeshStandardMaterial({ color: 0xed4e33 });
  disposables.push(needleGeo, needleMat);
  const gaugeNeedle = new THREE.Mesh(needleGeo, needleMat);
  gaugeNeedle.position.set(0, 2.12, 0.13);
  root.add(gaugeNeedle);

  // 2. Subsurface Cutaway (Below Ground Level)
  // Outer Casing String (transparent/cutaway)
  const casingCutawayGeo = new THREE.CylinderGeometry(0.5, 0.5, 3.2, 24, 1, true, 0, Math.PI * 1.5);
  const casingMesh = trackMesh(new THREE.Mesh(casingCutawayGeo, casingSteelMat));
  casingMesh.position.y = -1.6;
  root.add(casingMesh);

  // Injection Tubing String (Central Pipe)
  const tubingGeo = new THREE.CylinderGeometry(0.15, 0.15, 3.2, 16);
  const tubingMesh = trackMesh(new THREE.Mesh(tubingGeo, tubingMat));
  tubingMesh.position.y = -1.6;
  root.add(tubingMesh);

  // Retrievable Injection Packer Assembly
  const packerElements = new THREE.Group();
  packerElements.name = 'INJECTION_PACKER_ELEMENTS';

  // Dual Rubber Packing Rings
  for (let i = 0; i < 3; i++) {
    const ringGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.12, 24);
    const ring = trackMesh(new THREE.Mesh(ringGeo, packerRubberMat));
    ring.position.y = -2.2 + i * 0.18;
    packerElements.add(ring);
  }

  // Mechanical Slips / Slips Cone
  const slipsGeo = new THREE.CylinderGeometry(0.42, 0.46, 0.22, 16);
  const slips = trackMesh(new THREE.Mesh(slipsGeo, brassMat));
  slips.position.y = -2.6;
  packerElements.add(slips);
  root.add(packerElements);

  // 3. Circular Barton Pressure Chart Recorder (14 CCR § 1724.10)
  const chartStandGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.3, 12);
  const chartStand = trackMesh(new THREE.Mesh(chartStandGeo, flangeSteelMat));
  chartStand.position.set(-1.4, 0.65, 0);
  root.add(chartStand);

  // Rectangular Chart Recorder Housing Box
  const boxGeo = new THREE.BoxGeometry(0.8, 0.9, 0.25);
  const chartBox = trackMesh(new THREE.Mesh(boxGeo, chartHousingMat));
  chartBox.position.set(-1.4, 1.4, 0);
  root.add(chartBox);

  // Circular Paper Chart Face (12-inch circular chart)
  const chartPaperGeo = new THREE.CircleGeometry(0.34, 32);
  const chartPaper = trackMesh(new THREE.Mesh(chartPaperGeo, chartFaceMat));
  chartPaper.position.set(-1.4, 1.4, 0.13);
  root.add(chartPaper);

  // Concentric pressure grid lines on chart
  for (let r = 0.08; r <= 0.32; r += 0.08) {
    const ringGeo = new THREE.RingGeometry(r - 0.003, r, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x526370 });
    disposables.push(ringGeo, ringMat);
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(-1.4, 1.4, 0.135);
    root.add(ringMesh);
  }

  // Red Annulus Pressure Pen
  const penGeo = new THREE.BoxGeometry(0.012, 0.22, 0.01);
  const chartPenRed = new THREE.Mesh(penGeo, penRedMat);
  disposables.push(penGeo);
  chartPenRed.position.set(-1.4, 1.48, 0.14);
  root.add(chartPenRed);

  // Blue Tubing Pressure Pen
  const chartPenBlue = new THREE.Mesh(penGeo, penBlueMat);
  chartPenBlue.position.set(-1.4, 1.42, 0.14);
  root.add(chartPenBlue);

  // High-pressure braided test hose connecting annulus valve to chart recorder
  const hosePoints = [
    new THREE.Vector3(0.55, 0.45, 0),
    new THREE.Vector3(0.0, 0.15, 0.3),
    new THREE.Vector3(-1.0, 0.3, 0.2),
    new THREE.Vector3(-1.4, 1.0, 0.1)
  ];
  const hoseGeo = new THREE.BufferGeometry().setFromPoints(hosePoints);
  const hoseMat = new THREE.LineBasicMaterial({ color: 0xed4e33, linewidth: 2 });
  disposables.push(hoseGeo, hoseMat);
  const hoseLine = new THREE.Line(hoseGeo, hoseMat);
  root.add(hoseLine);

  // Kinematics updater
  const updateKinematics = (state: UICState) => {
    // Annulus pressure gauge needle (500 psi nominal)
    const normalizedPsi = Math.max(0, Math.min(1000, state.annulusPressurePsi));
    gaugeNeedle.rotation.z = Math.PI / 2 - (normalizedPsi / 1000) * Math.PI;

    // Chart recorder red pen arc
    const progressFactor = Math.min(1, state.elapsedSeconds / (state.testDurationMinutes * 60));
    const angle = progressFactor * Math.PI * 0.7;
    chartPenRed.rotation.z = angle;
    // Bleed-off slight deflection
    chartPenRed.position.y = 1.48 - (state.currentBleedOffPercent / 100) * 0.05;

    // Packer seating expansion
    if (state.packerSeated) {
      packerElements.scale.set(1.05, 0.95, 1.05); // squashed / expanded outward
    } else {
      packerElements.scale.set(1, 1, 1);
    }
  };

  const dispose = () => {
    disposables.forEach((item) => {
      item.dispose();
    });
  };

  return {
    rootGroup: root,
    chartPenRed,
    chartPenBlue,
    packerElements,
    gaugeNeedle,
    updateKinematics,
    dispose
  };
}

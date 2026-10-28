/**
 * Procedural 3D Subsurface Wellbore Abandonment & Cementing Model
 * Visualizes 14 CCR § 1723 well integrity, casing strings, Class G cement plugs,
 * and the mandatory 3,000 lb tag weight indicator.
 */

import * as THREE from 'three';
import { WellboreState } from '../../types/cartt';

export interface WellboreMeshReferences {
  rootGroup: THREE.Group;
  casingGroup: THREE.Group;
  cementPlugMesh: THREE.Mesh;
  surfacePlugMesh: THREE.Mesh;
  tagDepthLine: THREE.Line;
  updateKinematics: (state: WellboreState) => void;
  dispose: () => void;
}

export function createWellAbandonmentModel(): WellboreMeshReferences {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'WELL_ABANDONMENT_ROOT';

  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x526370,
    metalness: 0.85,
    roughness: 0.25,
  });

  const cementMat = new THREE.MeshStandardMaterial({
    color: 0x779a3e, // Flora / Green Cement Plug
    metalness: 0.2,
    roughness: 0.8,
  });

  const greyCementMat = new THREE.MeshStandardMaterial({
    color: 0xddd5c7, // Earth Khaki / Class G High Strength
    metalness: 0.15,
    roughness: 0.85,
  });

  const strataShaleMat = new THREE.MeshStandardMaterial({
    color: 0x3d312a,
    roughness: 0.9,
  });

  const strataSandstoneMat = new THREE.MeshStandardMaterial({
    color: 0x8a6e4b,
    roughness: 0.85,
  });

  const strataLimestoneMat = new THREE.MeshStandardMaterial({
    color: 0x5b6571,
    roughness: 0.8,
  });

  // Geological Cutaway Block (Surrounding Earth)
  const geologicalGroup = new THREE.Group();

  // Top surface ground
  const groundGeo = new THREE.BoxGeometry(7, 0.4, 7);
  const groundMesh = new THREE.Mesh(groundGeo, strataSandstoneMat);
  groundMesh.position.y = 3.8;
  geologicalGroup.add(groundMesh);

  // Strata Layer 1: Surface Shale (0 - 1200 ft scale)
  const layer1Geo = new THREE.BoxGeometry(6.6, 2.0, 6.6);
  const layer1 = new THREE.Mesh(layer1Geo, strataShaleMat);
  layer1.position.y = 2.6;
  geologicalGroup.add(layer1);

  // Strata Layer 2: Sandstone Formation (1200 - 2600 ft scale)
  const layer2Geo = new THREE.BoxGeometry(6.6, 2.2, 6.6);
  const layer2 = new THREE.Mesh(layer2Geo, strataSandstoneMat);
  layer2.position.y = 0.5;
  geologicalGroup.add(layer2);

  // Strata Layer 3: Limestone Caprock & Hydrocarbon Zone (2600 - 4200 ft scale)
  const layer3Geo = new THREE.BoxGeometry(6.6, 2.6, 6.6);
  const layer3 = new THREE.Mesh(layer3Geo, strataLimestoneMat);
  layer3.position.y = -1.9;
  geologicalGroup.add(layer3);

  rootGroup.add(geologicalGroup);

  // Casing Strings
  const casingGroup = new THREE.Group();

  // Surface Casing (9 5/8" conductor)
  const surfCasingGeo = new THREE.CylinderGeometry(0.85, 0.85, 2.8, 32, 1, true);
  const surfCasing = new THREE.Mesh(surfCasingGeo, steelMat);
  surfCasing.position.y = 2.4;
  casingGroup.add(surfCasing);

  // Intermediate Casing (7")
  const interCasingGeo = new THREE.CylinderGeometry(0.65, 0.65, 3.8, 32, 1, true);
  const interCasing = new THREE.Mesh(interCasingGeo, steelMat);
  interCasing.position.y = 0.6;
  casingGroup.add(interCasing);

  // Production Casing (4 1/2")
  const prodCasingGeo = new THREE.CylinderGeometry(0.45, 0.45, 7.8, 32, 1, true);
  const prodCasing = new THREE.Mesh(prodCasingGeo, steelMat);
  prodCasing.position.y = -0.4;
  casingGroup.add(prodCasing);

  // Surface Wellhead Flange & Cutoff 5 ft below grade
  const cutoffFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.2, 24), steelMat);
  cutoffFlange.position.y = 3.9;
  casingGroup.add(cutoffFlange);

  // Cement Plugs
  // 1. Bottom Plug across hydrocarbon zone (Class G Green)
  const cementPlugGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.8, 24);
  const cementPlugMesh = new THREE.Mesh(cementPlugGeo, cementMat);
  cementPlugMesh.position.y = -1.6;
  casingGroup.add(cementPlugMesh);

  // 2. Intermediate Barrier Plug (Grey)
  const interPlugGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.2, 24);
  const interPlug = new THREE.Mesh(interPlugGeo, greyCementMat);
  interPlug.position.y = 0.2;
  casingGroup.add(interPlug);

  // 3. Surface Plug (minimum 25-ft column to surface)
  const surfacePlugGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.8, 24);
  const surfacePlugMesh = new THREE.Mesh(surfacePlugGeo, cementMat);
  surfacePlugMesh.position.y = 3.4;
  casingGroup.add(surfacePlugMesh);

  // Tag depth indicator line (Tubing string tagging the plug)
  const tagLineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 4.2, 0),
    new THREE.Vector3(0, -0.7, 0)
  ]);
  const tagLineMat = new THREE.LineDashedMaterial({
    color: 0xfdb515,
    dashSize: 0.15,
    gapSize: 0.08,
  });
  const tagDepthLine = new THREE.Line(tagLineGeo, tagLineMat);
  tagDepthLine.computeLineDistances();
  casingGroup.add(tagDepthLine);

  rootGroup.add(casingGroup);

  const updateKinematics = (state: WellboreState) => {
    // Dynamically adjust tagged top of cement position
    const targetY = -0.7 + (3000 - state.bottomPlugTopFt) * 0.001;
    cementPlugMesh.position.y = targetY - 0.9;
  };

  const dispose = () => {
    steelMat.dispose();
    cementMat.dispose();
    greyCementMat.dispose();
    strataShaleMat.dispose();
    strataSandstoneMat.dispose();
    strataLimestoneMat.dispose();
    tagLineMat.dispose();
  };

  return {
    rootGroup,
    casingGroup,
    cementPlugMesh,
    surfacePlugMesh,
    tagDepthLine,
    updateKinematics,
    dispose
  };
}

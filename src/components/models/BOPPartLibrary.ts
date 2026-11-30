import * as THREE from 'three';
import { BOPComponentType } from '../../types/cartt';

export const INDUSTRIAL_RED = 0xbb2031;
export const SAFETY_VERMILION = 0xed4e33;
export const SLATE_STEEL = 0x526370;
export const DARK_SLATE = 0x1d2731;
export const BRASS_GOLD = 0xfdb515;
export const RUBBER_BLACK = 0x111111;

// Shared PBR Materials
export const materials = {
  red: new THREE.MeshStandardMaterial({ color: INDUSTRIAL_RED, metalness: 0.65, roughness: 0.28 }),
  orange: new THREE.MeshStandardMaterial({ color: SAFETY_VERMILION, metalness: 0.6, roughness: 0.32 }),
  steel: new THREE.MeshStandardMaterial({ color: SLATE_STEEL, metalness: 0.85, roughness: 0.2 }),
  dark: new THREE.MeshStandardMaterial({ color: DARK_SLATE, metalness: 0.7, roughness: 0.45 }),
  brass: new THREE.MeshStandardMaterial({ color: BRASS_GOLD, metalness: 0.8, roughness: 0.25 }),
  rubber: new THREE.MeshStandardMaterial({ color: RUBBER_BLACK, metalness: 0.1, roughness: 0.85 }),
};

export function createFlange(radius = 1.1, thickness = 0.25, boltCount = 12): THREE.Group {
  const flange = new THREE.Group();
  const ringGeo = new THREE.CylinderGeometry(radius, radius, thickness, 32);
  const ringMesh = new THREE.Mesh(ringGeo, materials.steel);
  ringMesh.castShadow = true;
  ringMesh.receiveShadow = true;
  flange.add(ringMesh);

  const boltGeo = new THREE.CylinderGeometry(0.045, 0.045, thickness * 1.4, 8);
  const nutGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.08, 6);
  for (let i = 0; i < boltCount; i++) {
    const angle = (i / boltCount) * Math.PI * 2;
    const bx = Math.cos(angle) * (radius - 0.15);
    const bz = Math.sin(angle) * (radius - 0.15);

    const bolt = new THREE.Mesh(boltGeo, materials.brass);
    bolt.position.set(bx, 0, bz);
    flange.add(bolt);

    const topNut = new THREE.Mesh(nutGeo, materials.brass);
    topNut.position.set(bx, thickness * 0.55, bz);
    flange.add(topNut);

    const botNut = new THREE.Mesh(nutGeo, materials.brass);
    botNut.position.set(bx, -thickness * 0.55, bz);
    flange.add(botNut);
  }
  return flange;
}

export function createBOPPart(type: BOPComponentType): THREE.Group {
  const group = new THREE.Group();
  group.name = `BOP_PART_${type.toUpperCase()}`;

  switch (type) {
    case 'annular': {
      const bodyGeo = new THREE.SphereGeometry(1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.72);
      const bodyMesh = new THREE.Mesh(bodyGeo, materials.red);
      bodyMesh.rotation.x = Math.PI;
      bodyMesh.position.y = 0.55;
      group.add(bodyMesh);

      const bFlange = createFlange(1.25, 0.24, 20);
      bFlange.position.y = -0.55;
      group.add(bFlange);

      const head = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 0.4, 32), materials.steel);
      head.position.y = 0.65;
      group.add(head);

      const tFlange = createFlange(1.15, 0.22, 16);
      tFlange.position.y = 0.9;
      group.add(tFlange);

      const packing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.24, 16, 32), materials.rubber);
      packing.rotation.x = Math.PI / 2;
      packing.position.y = 0.1;
      group.add(packing);
      break;
    }

    case 'pipe_ram':
    case 'blind_ram':
    case 'shear_ram':
    case 'vbr_ram': {
      const mat = type === 'blind_ram' || type === 'shear_ram' ? materials.orange : materials.red;
      const bodyGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.95, 32);
      const bodyMesh = new THREE.Mesh(bodyGeo, mat);
      group.add(bodyMesh);

      const bFlange = createFlange(1.15, 0.2, 16);
      bFlange.position.y = -0.45;
      group.add(bFlange);

      const tFlange = createFlange(1.15, 0.2, 16);
      tFlange.position.y = 0.45;
      group.add(tFlange);

      // Hydraulic side cylinders
      const cylGeo = new THREE.CylinderGeometry(0.38, 0.38, 1.2, 24);
      [-1, 1].forEach(side => {
        const cyl = new THREE.Mesh(cylGeo, mat);
        cyl.rotation.z = Math.PI / 2;
        cyl.position.set(side * 1.15, 0, 0);
        group.add(cyl);

        const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 12), materials.steel);
        screw.rotation.z = Math.PI / 2;
        screw.position.set(side * 1.9, 0, 0);
        group.add(screw);

        const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 8, 24), materials.brass);
        wheel.rotation.y = Math.PI / 2;
        wheel.position.set(side * 2.15, 0, 0);
        group.add(wheel);
      });
      break;
    }

    case 'drilling_spool': {
      const bodyGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.8, 32);
      const body = new THREE.Mesh(bodyGeo, materials.steel);
      group.add(body);

      const bFlange = createFlange(1.15, 0.18, 16);
      bFlange.position.y = -0.4;
      group.add(bFlange);

      const tFlange = createFlange(1.15, 0.18, 16);
      tFlange.position.y = 0.4;
      group.add(tFlange);

      // Kill Line (Left)
      const killPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.8, 16), materials.steel);
      killPipe.rotation.z = Math.PI / 2;
      killPipe.position.set(-1.4, 0, 0);
      group.add(killPipe);

      // Choke Line (Right)
      const chokePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 16), materials.steel);
      chokePipe.rotation.z = Math.PI / 2;
      chokePipe.position.set(1.6, 0, 0);
      group.add(chokePipe);
      break;
    }

    case 'casing_head': {
      const bowlGeo = new THREE.CylinderGeometry(0.9, 0.75, 1.2, 32);
      const bowlMesh = new THREE.Mesh(bowlGeo, materials.dark);
      bowlMesh.position.y = 0.6;
      group.add(bowlMesh);

      const conductorGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.5, 32);
      const conductorMesh = new THREE.Mesh(conductorGeo, materials.steel);
      conductorMesh.position.y = -1.25;
      group.add(conductorMesh);

      const topFlange = createFlange(1.15, 0.28, 16);
      topFlange.position.y = 1.2;
      group.add(topFlange);
      break;
    }

    case 'double_ram': {
      // Two ram bodies stacked
      const bodyGeo = new THREE.BoxGeometry(1.7, 1.8, 1.7);
      const bodyMesh = new THREE.Mesh(bodyGeo, materials.red);
      group.add(bodyMesh);

      const bFlange = createFlange(1.15, 0.2, 16);
      bFlange.position.y = -0.9;
      group.add(bFlange);

      const tFlange = createFlange(1.15, 0.2, 16);
      tFlange.position.y = 0.9;
      group.add(tFlange);
      break;
    }

    case 'adapter_flange': {
      const bodyGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.4, 32);
      const body = new THREE.Mesh(bodyGeo, materials.steel);
      group.add(body);

      const bFlange = createFlange(1.15, 0.15, 12);
      bFlange.position.y = -0.2;
      group.add(bFlange);

      const tFlange = createFlange(1.15, 0.15, 12);
      tFlange.position.y = 0.2;
      group.add(tFlange);
      break;
    }
  }

  return group;
}

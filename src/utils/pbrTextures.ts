/**
 * pbrTextures.ts — Procedural High-Resolution PBR Texture Generator for CARTT
 * Generates CanvasTexture albedo (SRGBColorSpace), bump, and roughness maps for
 * California geological strata, API J-55 steel casing, Class G cement, bentonite mud,
 * welded API cap plates, and industrial oilfield tools.
 */

import * as THREE from 'three';

export interface PBRMaterialMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
}

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(size = 512): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

function makeTexture(canvas: HTMLCanvasElement, isSRGB: boolean, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random for crisp reproducible rock/steel grain
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates California geological cutaway strata texture + bump map
 * Matches Terminator 3 formations:
 * Topsoil/Alluvium -> BOFW Freshwater Aquifer (1,665') -> Kione Sandstone (2,936')
 * -> Forbes Shale & Gas Zone (4,694') -> Dobbins Shale (6,712')
 */
export function getGeologyStrataMaps(
  layer: 'topsoil' | 'alluvium' | 'bofw_aquifer' | 'kione_sand' | 'forbes_shale' | 'dobbins_deep'
): PBRMaterialMaps {
  const key = `geo_${layer}`;
  if (textureCache.has(`${key}_map`) && textureCache.has(`${key}_bump`)) {
    return {
      map: textureCache.get(`${key}_map`)!,
      bumpMap: textureCache.get(`${key}_bump`)!
    };
  }

  const size = 512;
  const { canvas, ctx } = createCanvas(size);
  const { canvas: bumpCanvas, ctx: bCtx } = createCanvas(size);
  const rand = mulberry32(layer.length * 1337 + 42);

  const palettes: Record<typeof layer, { base: string[]; accent: string; fracture: string; grain: number }> = {
    topsoil: {
      base: ['#5d6f3d', '#4f6233', '#6b7e48', '#5b4b38'],
      accent: '#7a8f52',
      fracture: '#342c22',
      grain: 22
    },
    alluvium: {
      base: ['#8b7157', '#7b624b', '#9a8064', '#6d5744'],
      accent: '#a98f70',
      fracture: '#46372a',
      grain: 26
    },
    bofw_aquifer: {
      base: ['#3f7a96', '#366c86', '#4c8aa6', '#568077'],
      accent: '#72b8d4',
      fracture: '#1e3c4c',
      grain: 20
    },
    kione_sand: {
      base: ['#c8a567', '#b79253', '#d6b475', '#a68249'],
      accent: '#e4c78d',
      fracture: '#5e4522',
      grain: 30
    },
    forbes_shale: {
      base: ['#58646d', '#4c5760', '#67737c', '#434d55'],
      accent: '#7d8a94',
      fracture: '#22282d',
      grain: 24
    },
    dobbins_deep: {
      base: ['#49423c', '#3d3732', '#574e47', '#35302c'],
      accent: '#6f645b',
      fracture: '#1b1815',
      grain: 28
    }
  };

  const p = palettes[layer];

  // Fill horizontal sedimentary bedding bands with slight wavy undulation
  let y = 0;
  let bandIdx = 0;
  while (y < size) {
    const bandH = 14 + Math.floor(rand() * 34);
    const col = p.base[bandIdx % p.base.length];
    ctx.fillStyle = col;
    ctx.fillRect(0, y, size, bandH + 2);

    const gray = 95 + Math.floor(rand() * 70);
    bCtx.fillStyle = `rgb(${gray},${gray},${gray})`;
    bCtx.fillRect(0, y, size, bandH + 2);

    // Bedding seam line
    ctx.strokeStyle = p.fracture;
    ctx.globalAlpha = 0.25 + rand() * 0.25;
    ctx.lineWidth = 1 + rand() * 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + bandIdx) * 3.5);
    }
    ctx.stroke();

    bCtx.strokeStyle = '#222';
    bCtx.lineWidth = 2;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      bCtx.lineTo(x, y + Math.sin(x * 0.025 + bandIdx) * 3.5);
    }
    bCtx.stroke();

    y += bandH;
    bandIdx++;
  }
  ctx.globalAlpha = 1;

  // Fine mineral grain / pebbles / sand speckle
  for (let i = 0; i < 4800; i++) {
    const gx = rand() * size;
    const gy = rand() * size;
    const gw = 1 + rand() * 3.2;
    const gh = 1 + rand() * 2.2;
    ctx.fillStyle = rand() > 0.5 ? p.accent : p.fracture;
    ctx.globalAlpha = 0.08 + rand() * 0.16;
    ctx.fillRect(gx, gy, gw, gh);

    const bg = rand() > 0.5 ? 210 : 50;
    bCtx.fillStyle = `rgba(${bg},${bg},${bg},0.22)`;
    bCtx.fillRect(gx, gy, gw, gh);
  }
  ctx.globalAlpha = 1;

  // Realistic hairline geological fractures
  ctx.strokeStyle = p.fracture;
  ctx.lineWidth = 1.6;
  bCtx.strokeStyle = '#111';
  bCtx.lineWidth = 2.5;
  const numCracks = layer === 'topsoil' ? 2 : 5;
  for (let c = 0; c < numCracks; c++) {
    let cx = rand() * size;
    let cy = rand() * size * 0.3;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    bCtx.beginPath();
    bCtx.moveTo(cx, cy);
    for (let s = 0; s < 10; s++) {
      cx += (rand() - 0.48) * 36;
      cy += 22 + rand() * 34;
      ctx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    ctx.stroke();
    bCtx.stroke();
  }
  ctx.globalAlpha = 1;

  // Subtle water droplets / pore saturation sheen for BOFW aquifer
  if (layer === 'bofw_aquifer') {
    for (let i = 0; i < 60; i++) {
      const wx = rand() * size;
      const wy = rand() * size;
      const wr = 6 + rand() * 18;
      const grad = ctx.createRadialGradient(wx, wy, 1, wx, wy, wr);
      grad.addColorStop(0, 'rgba(130, 220, 255, 0.28)');
      grad.addColorStop(1, 'rgba(130, 220, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(wx, wy, wr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const map = makeTexture(canvas, true, 1.5, 1.0);
  const bumpMap = makeTexture(bumpCanvas, false, 1.5, 1.0);
  textureCache.set(`${key}_map`, map);
  textureCache.set(`${key}_bump`, bumpMap);
  return { map, bumpMap };
}

/**
 * Generates weathered API J-55 brushed steel casing / tubing texture with subtle mill scale & threads
 */
export function getBrushedSteelMaps(variant: 'casing' | 'tubing' | 'dark_iron' | 'yellow_tool' | 'red_iron' | 'blue_rig'): PBRMaterialMaps {
  const key = `steel_${variant}`;
  if (textureCache.has(`${key}_map`) && textureCache.has(`${key}_bump`)) {
    return {
      map: textureCache.get(`${key}_map`)!,
      bumpMap: textureCache.get(`${key}_bump`)!
    };
  }

  const size = 512;
  const { canvas, ctx } = createCanvas(size);
  const { canvas: bumpCanvas, ctx: bCtx } = createCanvas(size);
  const rand = mulberry32(variant.length * 997 + 17);

  const baseColors: Record<typeof variant, { bg: string; hi: string; rust: string }> = {
    casing: { bg: '#6e7b86', hi: '#9ba8b4', rust: '#754e34' },
    tubing: { bg: '#95a3ae', hi: '#c7d3dc', rust: '#84593c' },
    dark_iron: { bg: '#37424c', hi: '#5a6875', rust: '#6e472d' },
    yellow_tool: { bg: '#d49d1a', hi: '#f2c444', rust: '#6c4923' },
    red_iron: { bg: '#a82c26', hi: '#d4483e', rust: '#592018' },
    blue_rig: { bg: '#2c5c7a', hi: '#4b86aa', rust: '#4a3a2b' }
  };

  const c = baseColors[variant];
  ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Machined horizontal lathe brushing & wear lines
  for (let i = 0; i < 650; i++) {
    const y = rand() * size;
    const h = 0.6 + rand() * 2.2;
    ctx.fillStyle = rand() > 0.5 ? c.hi : '#1e262e';
    ctx.globalAlpha = 0.05 + rand() * 0.12;
    ctx.fillRect(0, y, size, h);

    bCtx.fillStyle = rand() > 0.5 ? '#a8a8a8' : '#585858';
    bCtx.globalAlpha = 0.16;
    bCtx.fillRect(0, y, size, h);
  }

  // Oilfield mud / subtle rust patches & scuff marks
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 4 + rand() * 26;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, c.rust);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = variant === 'casing' || variant === 'dark_iron' ? 0.24 : 0.14;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  bCtx.globalAlpha = 1;

  // Periodic pipe collar / thread rings
  if (variant === 'casing' || variant === 'tubing') {
    for (let band = 64; band < size; band += 128) {
      ctx.fillStyle = 'rgba(20, 26, 32, 0.35)';
      ctx.fillRect(0, band, size, 6);
      bCtx.fillStyle = '#333';
      bCtx.fillRect(0, band, size, 6);
    }
  }

  const map = makeTexture(canvas, true, 1, 2);
  const bumpMap = makeTexture(bumpCanvas, false, 1, 2);
  textureCache.set(`${key}_map`, map);
  textureCache.set(`${key}_bump`, bumpMap);
  return { map, bumpMap };
}

/**
 * Generates Class G Portland Cement textures:
 * - 'good': dense speckled light grey/greenish-grey hardened cement
 * - 'witness': CalGEM witness green-tinted Class G cement for contrast
 * - 'channeled': mottled soft cement with blue water channels & honeycomb voids (failure mode!)
 * - 'mud': 72 pcf bentonite abandonment mud swirl
 */
export function getCementOrMudMaps(variant: 'good' | 'witness' | 'channeled' | 'mud'): PBRMaterialMaps {
  const key = `cement_${variant}`;
  if (textureCache.has(`${key}_map`) && textureCache.has(`${key}_bump`)) {
    return {
      map: textureCache.get(`${key}_map`)!,
      bumpMap: textureCache.get(`${key}_bump`)!
    };
  }

  const size = 512;
  const { canvas, ctx } = createCanvas(size);
  const { canvas: bumpCanvas, ctx: bCtx } = createCanvas(size);
  const rand = mulberry32(variant.length * 4099 + 7);

  const bg =
    variant === 'good'
      ? '#aeb4b8'
      : variant === 'witness'
        ? '#6ea66c'
        : variant === 'channeled'
          ? '#7f8b92'
          : '#7d6c53';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#888';
  bCtx.fillRect(0, 0, size, size);

  // Aggregate / cementitious speckles
  for (let i = 0; i < 6000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 1 + rand() * 3.5;
    if (variant === 'mud') {
      ctx.fillStyle = rand() > 0.5 ? '#968265' : '#5e4f3b';
      ctx.globalAlpha = 0.2;
      ctx.fillRect(x, y, s * 3, s);
    } else {
      ctx.fillStyle = rand() > 0.5 ? '#e0e4e7' : '#535b61';
      ctx.globalAlpha = 0.16;
      ctx.fillRect(x, y, s, s);
    }
    const bVal = rand() > 0.5 ? 200 : 60;
    bCtx.fillStyle = `rgba(${bVal},${bVal},${bVal},0.28)`;
    bCtx.fillRect(x, y, s, s);
  }
  ctx.globalAlpha = 1;

  // Water channeling / washout voids when cement fails!
  if (variant === 'channeled') {
    for (let c = 0; c < 14; c++) {
      let cx = rand() * size;
      let cy = 0;
      ctx.strokeStyle = c % 2 === 0 ? '#1b8cc4' : '#3a4a52';
      ctx.lineWidth = 8 + rand() * 14;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      bCtx.strokeStyle = '#111';
      bCtx.lineWidth = 14;
      bCtx.beginPath();
      bCtx.moveTo(cx, cy);
      for (let step = 0; step < 8; step++) {
        cx += (rand() - 0.5) * 65;
        cy += size / 8;
        ctx.lineTo(cx, cy);
        bCtx.lineTo(cx, cy);
      }
      ctx.stroke();
      bCtx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  const map = makeTexture(canvas, true, 1, 2);
  const bumpMap = makeTexture(bumpCanvas, false, 1, 2);
  textureCache.set(`${key}_map`, map);
  textureCache.set(`${key}_bump`, bumpMap);
  return { map, bumpMap };
}

/**
 * Generates weathered steel cap plate texture bearing welded API beads ("00197")
 * Matches CalGEM P&A Permit Requirement: "last 5 digits of API number welded on 9-5/8" casing cap"
 */
export function getWeldedPlateTexture(apiSuffix = '00197'): THREE.CanvasTexture {
  const key = `plate_${apiSuffix}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const size = 512;
  const { canvas, ctx } = createCanvas(size);
  const rand = mulberry32(197);

  // Dark weathered circular steel plate
  ctx.fillStyle = '#4e5861';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = rand() > 0.5 ? '#6e7982' : '#383e45';
    ctx.globalAlpha = 0.25;
    ctx.fillRect(rand() * size, rand() * size, 3, 3);
  }
  ctx.globalAlpha = 1;

  // Heat-affected rim & tack weld beads around perimeter
  ctx.strokeStyle = '#8b5835';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.44, 0, Math.PI * 2);
  ctx.stroke();

  // 4 bright tack welds
  for (let a = 0; a < 4; a++) {
    const ang = (a * Math.PI) / 2 + Math.PI / 4;
    ctx.strokeStyle = '#c9d4dc';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.44, ang - 0.16, ang + 0.16);
    ctx.stroke();
  }

  // Welded bead text: 00197
  ctx.font = 'bold 98px "Roboto Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#252b31';
  ctx.strokeText(apiSuffix, size / 2, size / 2);
  ctx.fillStyle = '#dce5ec';
  ctx.fillText(apiSuffix, size / 2, size / 2);

  // Subtle smaller stamp above/below
  ctx.font = 'bold 28px "Roboto Mono", monospace';
  ctx.fillStyle = '#fdb515';
  ctx.fillText('API 04-021-', size / 2, size / 2 - 74);
  ctx.fillStyle = '#a3b3bf';
  ctx.fillText('9-5/8" CUT @ 6 FT', size / 2, size / 2 + 76);

  const tex = makeTexture(canvas, true, 1, 1);
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates crisp 3D callout plaque texture (dark slate card with high-contrast label & depth)
 * Inspired by the user's Subsurface Well Integrity cutaway reference image.
 */
export function createCalloutPlaqueTexture(
  title: string,
  subtitle: string,
  accentHex = '#00B0DA'
): THREE.CanvasTexture {
  const key = `plaque_${title}_${subtitle}_${accentHex}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d')!;

  // Background panel
  ctx.fillStyle = 'rgba(20, 30, 39, 0.94)';
  ctx.fillRect(4, 4, 504, 136);

  // Subtle top accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(4, 4, 504, 8);

  // Hairline border
  ctx.strokeStyle = 'rgba(235, 241, 245, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 504, 136);

  // Title text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px "Roboto", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 22, 54);

  // Subtitle / depth text
  ctx.fillStyle = accentHex;
  ctx.font = 'bold 28px "Roboto Mono", monospace';
  ctx.fillText(subtitle, 22, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a vertical depth scale ruler texture (0' to 6,792' TD) for the left side of the earth block
 */
export function createDepthRulerTexture(): THREE.CanvasTexture {
  const key = 'terminator_depth_ruler';
  if (textureCache.has(key)) return textureCache.get(key)!;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 256, 1024);

  const ticks = [
    { ft: "0' GL", pct: 0.02, color: '#EBF1F5' },
    { ft: "50' SURF", pct: 0.06, color: '#779A3E' },
    { ft: "1,620' SHOE", pct: 0.24, color: '#FDB515' },
    { ft: "1,665' BOFW", pct: 0.275, color: '#00B0DA' },
    { ft: "2,696' TOC", pct: 0.40, color: '#DDD5C7' },
    { ft: "2,936' KIONE", pct: 0.45, color: '#FDB515' },
    { ft: "4,694' FORBES", pct: 0.69, color: '#ED4E33' },
    { ft: "5,510' PERFS", pct: 0.81, color: '#ED4E33' },
    { ft: "6,024' FILL", pct: 0.885, color: '#DDD5C7' },
    { ft: "6,152' 5-1/2\"", pct: 0.915, color: '#FDB515' },
    { ft: "6,792' TD", pct: 0.985, color: '#EBF1F5' }
  ];

  // Vertical ruler rail
  ctx.strokeStyle = 'rgba(235, 241, 245, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(234, 16);
  ctx.lineTo(234, 1008);
  ctx.stroke();

  for (const t of ticks) {
    const y = t.pct * 1024;
    ctx.strokeStyle = t.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(212, y);
    ctx.lineTo(244, y);
    ctx.stroke();

    ctx.fillStyle = 'rgba(20, 30, 39, 0.85)';
    ctx.fillRect(6, y - 16, 202, 32);

    ctx.fillStyle = t.color;
    ctx.font = 'bold 21px "Roboto Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.ft, 202, y);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function disposePBRTextureCache() {
  textureCache.forEach((tex) => tex.dispose());
  textureCache.clear();
}

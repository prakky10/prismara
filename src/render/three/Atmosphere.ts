import * as THREE from 'three';
import type { Biome } from '../tiles/TilePainter';

interface Look {
  color: number;
  count: number;
  size: number;
  opacity: number;
  rise: number;
  additive: boolean;
}

function lookFor(biome: Biome): Look {
  switch (biome) {
    case 'volcano': return { color: 0xffa052, count: 48, size: 5, opacity: 0.72, rise: 0.3, additive: true };
    case 'summit': return { color: 0xeaf5ff, count: 64, size: 5, opacity: 0.62, rise: -0.32, additive: false };
    case 'forest': return { color: 0xe7ffd0, count: 40, size: 4, opacity: 0.65, rise: 0.08, additive: true };
    case 'cave': return { color: 0xa5bfff, count: 32, size: 4, opacity: 0.45, rise: 0.05, additive: true };
    case 'ruins': return { color: 0xffe0b2, count: 36, size: 4, opacity: 0.48, rise: 0.06, additive: true };
    case 'beach': return { color: 0xf7fcff, count: 30, size: 4, opacity: 0.5, rise: 0.06, additive: false };
    default: return { color: 0xfff1bd, count: 24, size: 3, opacity: 0.45, rise: 0.05, additive: false };
  }
}
export interface Atmosphere {
  points: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  update(x: number, z: number, seconds: number): void;
  dispose(): void;
}

const SPAN = 22;
const HEIGHT = 4;
const wrap = (n: number, span: number) => ((n % span) + span) % span;

/** A small, deterministic, camera-local particle field; no sprites or network assets. */
export function createAtmosphere(biome: Biome): Atmosphere {
  const look = lookFor(biome);
  const base = new Float32Array(look.count * 3);
  let seed = 113;
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < base.length; i += 3) {
    base[i] = next() * SPAN;
    base[i + 1] = next() * HEIGHT;
    base[i + 2] = next() * SPAN;
  }
  const positions = new Float32Array(base.length);
  const attr = new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', attr);
  const size = 32;
  const pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const d = Math.hypot((x + 0.5) / size - 0.5, (y + 0.5) / size - 0.5) * 2;
    const i = (y * size + x) * 4;
    pixels[i] = pixels[i + 1] = pixels[i + 2] = 255;
    pixels[i + 3] = Math.round(255 * Math.max(0, 1 - d) ** 1.7);
  }
  const texture = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  const material = new THREE.PointsMaterial({
    color: look.color, size: look.size, sizeAttenuation: false, map: texture,
    transparent: true, opacity: look.opacity, depthWrite: false,
    blending: look.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    toneMapped: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  let disposed = false;
  const update = (x: number, z: number, seconds: number) => {
    if (disposed) return;
    for (let i = 0; i < base.length; i += 3) {
      const phase = i * 0.73;
      positions[i] = x + wrap(base[i] + seconds * 0.12 + Math.sin(seconds * 0.65 + phase) * 0.3 - x + SPAN / 2, SPAN) - SPAN / 2;
      positions[i + 1] = 0.4 + wrap(base[i + 1] + seconds * look.rise, HEIGHT);
      positions[i + 2] = z + wrap(base[i + 2] + Math.cos(seconds * 0.48 + phase) * 0.38 - z + SPAN / 2, SPAN) - SPAN / 2;
    }
    attr.needsUpdate = true;
  };
  update(0, 0, 0);
  return {
    points, update,
    dispose() {
      if (disposed) return;
      disposed = true;
      points.removeFromParent();
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
  };
}

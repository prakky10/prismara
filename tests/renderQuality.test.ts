import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { renderScale } from '../src/render/three/renderQuality';
import { createAtmosphere } from '../src/render/three/Atmosphere';
import { waterNormalTexture } from '../src/render/three/world/Textures';

describe('graphics quality', () => {
  it('bounds resolution and respects reduced effects', () => {
    expect(renderScale(960, 1, false)).toBe(1);
    expect(renderScale(1920, 1, false)).toBe(2);
    expect(renderScale(480, 3, false)).toBe(1.5);
    expect(renderScale(3840, 2, false)).toBe(2);
    expect(renderScale(1920, 2, true)).toBe(1);
    expect(renderScale(Number.NaN, 1, false)).toBe(1);
  });
  it('creates a deterministic bounded atmospheric field and disposes it', () => {
    const a = createAtmosphere('volcano');
    const b = createAtmosphere('volcano');
    a.update(10, 15, 2);
    b.update(10, 15, 2);
    const p = a.points.geometry.getAttribute('position');
    expect(p.count).toBe(48);
    expect(Array.from(p.array)).toEqual(Array.from(b.points.geometry.getAttribute('position').array));
    for (let i = 0; i < p.count; i++) {
      expect(Math.abs(p.getX(i) - 10)).toBeLessThanOrEqual(11);
      expect(Math.abs(p.getZ(i) - 15)).toBeLessThanOrEqual(11);
      expect(p.getY(i)).toBeGreaterThanOrEqual(0.39);
      expect(p.getY(i)).toBeLessThan(4.41);
    }
    a.dispose(); a.dispose(); b.dispose();
  });
  it('produces a linear-space normal map with non-flat normals', () => {
    const texture = waterNormalTexture();
    expect(texture.colorSpace).toBe(THREE.NoColorSpace);
    expect(texture.image.width).toBe(128);
    const data = texture.image.data as Uint8Array;
    expect(new Set(data.filter((_, i) => i % 4 === 0)).size).toBeGreaterThan(10);
    expect(data[2]).toBeGreaterThan(220);
    texture.dispose();
  });
});

import type { Vec3 } from './matrix';

// Vértices del enunciado, en Model Space.
export const VERTICES: Vec3[] = [
  [1, 0, 1],   // v1
  [-1, 0, 1],  // v2
  [-1, 0, -1], // v3
  [1, 0, -1],  // v4
  [0, 2, 0],   // v5  ápice alto
  [0, 1, 0],   // v6  ápice bajo (referencia interior)
];

export const VERTEX_LABELS = ['v₁', 'v₂', 'v₃', 'v₄', 'v₅', 'v₆'];

// Aristas (índices) — base cuadrada + lados de la pirámide al ápice.
export const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0], // base
  [0, 4], [1, 4], [2, 4], [3, 4], // lados al ápice
  [4, 5],                         // referencia v5-v6
];

// Triángulos para mesh sólida (caras visibles).
export const TRIANGLES: [number, number, number][] = [
  [0, 1, 4],
  [1, 2, 4],
  [2, 3, 4],
  [3, 0, 4],
  // base como dos triángulos (mirando hacia abajo)
  [0, 2, 1],
  [0, 3, 2],
];

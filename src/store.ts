import { create } from 'zustand';
import {
  determinant3x3,
  identity,
  inverse,
  multiply,
  rotY,
  scale as scaleMat,
  translate,
  type Mat4,
} from './lib/matrix';

export type AnimPhase = 'idle' | 'scale' | 'rotate' | 'translate' | 'done';

export type Params = {
  s: number;
  theta: number; // radianes
  tx: number;
  ty: number;
  tz: number;
};

export const DEFAULT_PARAMS: Params = {
  s: 1.5,
  theta: Math.PI / 4,
  tx: 3,
  ty: 0,
  tz: -2,
};

type State = Params & {
  animProgress: number; // 0..1 — controla la interpolación visual
  setParam: <K extends keyof Params>(k: K, v: Params[K]) => void;
  reset: () => void;
  setAnimProgress: (v: number) => void;
};

export const useStore = create<State>((set) => ({
  ...DEFAULT_PARAMS,
  animProgress: 1,
  setParam: (k, v) => set({ [k]: v } as any),
  reset: () => set({ ...DEFAULT_PARAMS, animProgress: 1 }),
  setAnimProgress: (v) => set({ animProgress: v }),
}));

export const buildMatrices = (p: Params) => {
  const S = scaleMat(p.s);
  const R = rotY(p.theta);
  const T = translate(p.tx, p.ty, p.tz);
  const RS = multiply(R, S);
  const M = multiply(T, RS);
  const det = determinant3x3(M);
  const Minv: Mat4 | null = inverse(M);
  return { S, R, T, RS, M, det, Minv };
};

// Matriz interpolada para la animación de pipeline:
// progress 0..1 → identidad
// 1..2       → identidad → S
// 2..3       → S → R·S
// 3..4       → R·S → T·R·S
// Para la app simplificamos: progress in [0,1] mapea a recorrido completo.
export const buildAnimMatrix = (p: Params, progress: number): Mat4 => {
  if (progress >= 1) {
    return buildMatrices(p).M;
  }
  const t = Math.max(0, Math.min(1, progress)) * 3; // 0..3
  if (t <= 1) {
    // identidad → S
    const k = t;
    const s = 1 + (p.s - 1) * k;
    return scaleMat(s);
  }
  if (t <= 2) {
    const k = t - 1;
    const S = scaleMat(p.s);
    const R = rotY(p.theta * k);
    return multiply(R, S);
  }
  const k = t - 2;
  const S = scaleMat(p.s);
  const R = rotY(p.theta);
  const RS = multiply(R, S);
  const T = translate(p.tx * k, p.ty * k, p.tz * k);
  return multiply(T, RS);
};

export const phaseLabel = (progress: number): string => {
  if (progress >= 1) return 'M = T · Rᵧ · S aplicada';
  const t = progress * 3;
  if (t <= 1) return `Escalando (s=${(1 + (useStore.getState().s - 1) * t).toFixed(2)})`;
  if (t <= 2) return 'Rotando alrededor de Y';
  return 'Trasladando al mundo';
};

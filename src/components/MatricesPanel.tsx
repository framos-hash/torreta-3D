import { useMemo } from 'react';
import MatrixView from './MatrixView';
import IsomorphismBadge from './IsomorphismBadge';
import { buildMatrices, useStore } from '../store';

export default function MatricesPanel() {
  const s = useStore((st) => st.s);
  const theta = useStore((st) => st.theta);
  const tx = useStore((st) => st.tx);
  const ty = useStore((st) => st.ty);
  const tz = useStore((st) => st.tz);

  const data = useMemo(
    () => buildMatrices({ s, theta, tx, ty, tz }),
    [s, theta, tx, ty, tz],
  );

  return (
    <div className="space-y-3">
      <div className="text-xs text-slate-400 leading-relaxed">
        Las matrices se actualizan en vivo según los parámetros. La composición es{' '}
        <span className="font-mono text-accent2">M = T · Rᵧ · S</span> (se aplica de derecha a izquierda).
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <MatrixView label="S" matrix={data.S} digits={3} highlight="accent2" />
        <MatrixView label="R_y" matrix={data.R} digits={4} highlight="accent2" />
        <MatrixView label="T" matrix={data.T} digits={3} highlight="accent2" />
      </div>

      <MatrixView label="M = T \cdot R_y \cdot S" matrix={data.M} digits={4} highlight="accent" />

      <IsomorphismBadge det={data.det} />

      <MatrixView
        label="M^{-1}"
        matrix={data.Minv}
        digits={4}
        highlight={data.Minv ? 'ok' : 'err'}
      />
    </div>
  );
}

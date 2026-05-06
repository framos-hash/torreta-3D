import { useMemo } from 'react';
import { buildMatrices, useStore } from '../store';
import { fmt, transformPoint } from '../lib/matrix';
import { VERTEX_LABELS, VERTICES } from '../lib/turret';

export default function VerticesTable() {
  const s = useStore((st) => st.s);
  const theta = useStore((st) => st.theta);
  const tx = useStore((st) => st.tx);
  const ty = useStore((st) => st.ty);
  const tz = useStore((st) => st.tz);

  const rows = useMemo(() => {
    const { M, Minv } = buildMatrices({ s, theta, tx, ty, tz });
    return VERTICES.map((v, i) => {
      const w = transformPoint(M, v);
      const back = Minv ? transformPoint(Minv, w) : null;
      return { label: VERTEX_LABELS[i], local: v, world: w, back };
    });
  }, [s, theta, tx, ty, tz]);

  return (
    <div className="space-y-2">
      <div className="text-xs text-slate-400">
        Cada vértice transformado por <span className="font-mono">M</span> y luego de vuelta por{' '}
        <span className="font-mono">M⁻¹</span> (verificación de isomorfismo).
      </div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-xs font-mono">
          <thead className="text-slate-400">
            <tr className="border-b border-slate-700">
              <th className="text-left py-2 px-2">v</th>
              <th className="text-left py-2 px-2">Local (x,y,z)</th>
              <th className="text-left py-2 px-2">→ Mundo M·v</th>
              <th className="text-left py-2 px-2">→ M⁻¹·(M·v)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-slate-800 hover:bg-panel2/40">
                <td className="py-1.5 px-2 text-accent2">{r.label}</td>
                <td className="py-1.5 px-2 text-slate-300">
                  ({r.local.map((n) => fmt(n, 2)).join(', ')})
                </td>
                <td className="py-1.5 px-2 text-accent">
                  ({r.world.map((n) => fmt(n, 4)).join(', ')})
                </td>
                <td className="py-1.5 px-2 text-ok">
                  {r.back ? `(${r.back.map((n) => fmt(n, 2)).join(', ')})` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

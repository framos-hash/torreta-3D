import { useMemo } from 'react';
import katex from 'katex';
import type { Mat4 } from '../lib/matrix';
import { matrixToLatex } from '../lib/matrix';

type Props = {
  label: string;
  matrix: Mat4 | null;
  digits?: number;
  highlight?: 'accent' | 'accent2' | 'ok' | 'warn' | 'err';
};

export default function MatrixView({ label, matrix, digits = 4, highlight }: Props) {
  const html = useMemo(() => {
    if (!matrix) return null;
    const tex = `${label} = ${matrixToLatex(matrix, digits)}`;
    return katex.renderToString(tex, { throwOnError: false, displayMode: true });
  }, [label, matrix, digits]);

  const ring =
    highlight === 'accent'
      ? 'ring-accent/40'
      : highlight === 'accent2'
      ? 'ring-accent2/40'
      : highlight === 'ok'
      ? 'ring-ok/40'
      : highlight === 'warn'
      ? 'ring-warn/40'
      : highlight === 'err'
      ? 'ring-err/40'
      : 'ring-slate-700';

  return (
    <div className={`bg-panel2 rounded-lg p-3 ring-1 ${ring} overflow-x-auto scrollbar-thin`}>
      {matrix ? (
        <div className="text-slate-100" dangerouslySetInnerHTML={{ __html: html ?? '' }} />
      ) : (
        <div className="text-err text-sm">{label} no existe (matriz singular)</div>
      )}
    </div>
  );
}

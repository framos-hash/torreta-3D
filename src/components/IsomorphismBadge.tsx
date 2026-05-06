type Props = { det: number };

export default function IsomorphismBadge({ det }: Props) {
  const isIso = Math.abs(det) > 1e-8;
  return (
    <div
      className={`rounded-lg p-3 ring-1 ${
        isIso ? 'bg-ok/10 ring-ok/40 text-ok' : 'bg-err/10 ring-err/40 text-err'
      }`}
    >
      <div className="text-xs uppercase tracking-wider opacity-80">Isomorfismo</div>
      <div className="font-mono text-sm mt-1">
        det(M₃ₓ₃) = {det.toFixed(4)}
      </div>
      <div className="text-sm mt-1">
        {isIso
          ? '✔ M es invertible → es un isomorfismo. Cada punto del mundo corresponde a uno del modelo y viceversa.'
          : '✘ det = 0 → M no es invertible. La transformación colapsa dimensiones (no es isomorfismo).'}
      </div>
    </div>
  );
}

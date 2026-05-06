import { DEFAULT_PARAMS, useStore } from '../store';
import { useEffect, useRef, useState } from 'react';

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  return (
    <label className="block">
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-sm text-slate-300">{label}</span>
        <span className="font-mono text-sm text-accent2 tabular-nums">
          {format ? format(value) : value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}

export default function ControlsPanel() {
  const s = useStore((st) => st.s);
  const theta = useStore((st) => st.theta);
  const tx = useStore((st) => st.tx);
  const ty = useStore((st) => st.ty);
  const tz = useStore((st) => st.tz);
  const setParam = useStore((st) => st.setParam);
  const reset = useStore((st) => st.reset);
  const setAnimProgress = useStore((st) => st.setAnimProgress);

  const [animating, setAnimating] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const animate = () => {
    if (animating) return;
    setAnimating(true);
    setAnimProgress(0);
    const start = performance.now();
    const duration = 3000;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setAnimProgress(t);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setAnimating(false);
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const isExerciseDefault =
    s === DEFAULT_PARAMS.s &&
    theta === DEFAULT_PARAMS.theta &&
    tx === DEFAULT_PARAMS.tx &&
    ty === DEFAULT_PARAMS.ty &&
    tz === DEFAULT_PARAMS.tz;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label="Escala uniforme (s)"
          value={s}
          min={0}
          max={3}
          step={0.05}
          onChange={(v) => setParam('s', v)}
        />
        <Slider
          label="Rotación Y (θ)"
          value={theta}
          min={-Math.PI}
          max={Math.PI}
          step={Math.PI / 180}
          onChange={(v) => setParam('theta', v)}
          format={(v) => `${((v * 180) / Math.PI).toFixed(0)}°`}
        />
        <Slider
          label="Traslación X (tₓ)"
          value={tx}
          min={-6}
          max={6}
          step={0.1}
          onChange={(v) => setParam('tx', v)}
        />
        <Slider
          label="Traslación Y (t_y)"
          value={ty}
          min={-3}
          max={6}
          step={0.1}
          onChange={(v) => setParam('ty', v)}
        />
        <Slider
          label="Traslación Z (t_z)"
          value={tz}
          min={-6}
          max={6}
          step={0.1}
          onChange={(v) => setParam('tz', v)}
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          className={`rounded-lg py-2.5 text-sm font-medium transition ${
            isExerciseDefault
              ? 'bg-panel2 text-slate-400 cursor-default'
              : 'bg-panel2 text-slate-100 hover:bg-slate-700 active:scale-[0.98]'
          }`}
          onClick={reset}
          disabled={isExerciseDefault}
        >
          Reset al ejercicio
        </button>
        <button
          className="rounded-lg py-2.5 text-sm font-medium bg-accent text-white hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
          onClick={animate}
          disabled={animating}
        >
          {animating ? 'Animando…' : '▶ Animar pipeline'}
        </button>
      </div>

      <div className="text-xs text-slate-400 leading-relaxed bg-panel2/40 rounded-lg p-3">
        El ejercicio fija <span className="text-accent2 font-mono">s=1.5, θ=45°, t=(3,0,-2)</span>.
        Mové los sliders para experimentar; al cambiar cualquier valor, todas las matrices y la malla
        se recalculan en vivo.
      </div>
    </div>
  );
}

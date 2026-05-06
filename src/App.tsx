import Scene3D from './components/Scene3D';
import ControlsPanel from './components/ControlsPanel';
import MatricesPanel from './components/MatricesPanel';
import VerticesTable from './components/VerticesTable';
import Tabs from './components/Tabs';

export default function App() {
  const tabs = [
    { id: 'controls', label: 'Controles', content: <ControlsPanel /> },
    { id: 'matrices', label: 'Matrices', content: <MatricesPanel /> },
    { id: 'vertices', label: 'Vértices', content: <VerticesTable /> },
  ];

  return (
    <div className="h-full w-full flex flex-col lg:flex-row">
      <header className="lg:hidden px-4 py-2 bg-panel/80 backdrop-blur border-b border-slate-800 flex items-center justify-between">
        <h1 className="text-sm font-semibold">
          Torreta 3D · <span className="text-accent2">M = T · Rᵧ · S</span>
        </h1>
        <a
          href="https://github.com/"
          className="text-xs text-slate-400"
          target="_blank"
          rel="noreferrer"
        >
          Álgebra Lineal
        </a>
      </header>

      <main className="relative basis-[55vh] flex-shrink-0 lg:basis-auto lg:flex-[3] min-h-0">
        <div className="absolute inset-0">
          <Scene3D />
        </div>
        <div className="hidden lg:block absolute top-3 left-3 bg-panel/70 backdrop-blur px-3 py-2 rounded-lg ring-1 ring-slate-700">
          <h1 className="text-sm font-semibold text-slate-100">
            Pipeline 3D · <span className="text-accent2">M = T · Rᵧ · S</span>
          </h1>
          <div className="text-xs text-slate-400">Torreta del enunciado en Model → World Space</div>
        </div>
        <div className="absolute bottom-3 left-3 right-3 lg:right-auto bg-panel/70 backdrop-blur px-3 py-2 rounded-lg ring-1 ring-slate-700 text-xs text-slate-300">
          <span className="text-slate-500">Gris translúcido:</span> Model Space ·{' '}
          <span className="text-accent">Violeta:</span> tras aplicar M
        </div>
      </main>

      <aside className="flex-1 lg:flex-[2] min-h-0 lg:max-w-[520px] w-full bg-panel border-t lg:border-t-0 lg:border-l border-slate-800 p-3 flex flex-col">
        <Tabs tabs={tabs} />
      </aside>
    </div>
  );
}

import { ReactNode, useState } from 'react';

export type Tab = { id: string; label: string; content: ReactNode };

export default function Tabs({ tabs, initialId }: { tabs: Tab[]; initialId?: string }) {
  const [active, setActive] = useState(initialId ?? tabs[0]?.id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex gap-1 p-1 bg-panel2 rounded-lg sticky top-0 z-10">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`flex-1 py-2 px-2 text-sm rounded-md transition ${
              active === t.id
                ? 'bg-accent text-white shadow'
                : 'text-slate-300 hover:bg-slate-700/50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin pt-3">{current?.content}</div>
    </div>
  );
}

import React, { useState } from 'react';
import { ALL_CCNA_TOPICS } from '../data/topics';
import { CiscoCodeBlock } from './CiscoCodeBlock';
import { Search, Terminal, Tag, Copy, Check, Filter } from 'lucide-react';

interface QuickCommandCheatSheetProps {
  onSelectTopic: (topicId: string) => void;
}

export const QuickCommandCheatSheet: React.FC<QuickCommandCheatSheetProps> = ({ onSelectTopic }) => {
  const [filterText, setFilterText] = useState('');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const allVerificationCommands = ALL_CCNA_TOPICS.flatMap((t) =>
    t.verification.map((v) => ({
      command: v.command,
      explanation: v.explanation,
      topicId: t.id,
      topicTitle: t.title,
      categoryName: t.categoryName
    }))
  );

  const filtered = allVerificationCommands.filter(
    (item) =>
      item.command.toLowerCase().includes(filterText.toLowerCase()) ||
      item.explanation.toLowerCase().includes(filterText.toLowerCase()) ||
      item.topicTitle.toLowerCase().includes(filterText.toLowerCase())
  );

  const copyCommand = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in pb-12">
      <div className="space-y-2 border-b border-zinc-800 pb-4">
        <h1 className="text-2xl font-bold font-sans text-white flex items-center gap-2 tracking-tight">
          <Terminal className="w-6 h-6 text-blue-400" />
          <span>Cheat Sheet Maestro de Comandos Show & Verificación</span>
        </h1>
        <p className="text-xs text-zinc-400 font-sans">
          Consulta y copia de inmediato cualquier comando de diagnóstico y verificación Cisco IOS de la certificación CCNA.
        </p>
      </div>

      {/* Filter Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder="Filtrar comando por texto (ej. show ip route, show vlan, neighbor)..."
          className="w-full bg-[#18181b] border border-zinc-800 rounded-lg pl-10 pr-4 py-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20"
        />
      </div>

      {/* Grid of Commands */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-lg bg-[#18181b] border border-zinc-800 hover:border-blue-500/40 transition-colors flex flex-col justify-between gap-2.5 group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-blue-600/10 text-blue-400 border border-blue-500/20">
                  {item.categoryName}
                </span>
                <button
                  onClick={() => onSelectTopic(item.topicId)}
                  className="text-[11px] font-mono text-zinc-400 hover:text-blue-300 transition-colors"
                >
                  Ver Tema →
                </button>
              </div>

              <div className="font-mono text-xs font-semibold text-blue-300 bg-zinc-950 p-2.5 rounded border border-zinc-800 flex items-center justify-between">
                <span>{item.command}</span>
                <button
                  onClick={() => copyCommand(item.command)}
                  className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  title="Copiar comando"
                >
                  {copiedCmd === item.command ? (
                    <Check className="w-3.5 h-3.5 text-blue-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              {item.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

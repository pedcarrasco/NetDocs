import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Command, ChevronRight, Terminal, BookOpen, Tag } from 'lucide-react';
import { searchTopics } from '../data/topics';
import { CCNATopic } from '../types/ccna';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectTopic
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = searchTopics(query);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault();
      const selected = results[selectedIndex];
      if (selected) {
        onSelectTopic(selected.topic.id);
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-2xl bg-[#0c0c0e] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-zinc-800 bg-[#0c0c0e]">
          <Search className="w-5 h-5 text-blue-400 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por comando, protocolo, configuración o palabra clave..."
            className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none font-mono"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-zinc-400 hover:text-zinc-200 transition-colors mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 text-[10px] font-mono font-medium text-zinc-400 bg-zinc-800 rounded border border-zinc-700">
            ESC
          </kbd>
        </div>

        {/* Quick Suggestion Pills when empty */}
        {!query && (
          <div className="p-4 bg-zinc-900/40">
            <div className="text-[10px] font-mono font-semibold text-zinc-400 uppercase tracking-widest mb-2">
              Búsquedas frecuentes
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'ip route',
                'ospf',
                'vlan',
                'show ip interface brief',
                'nat',
                'acl',
                'ssh',
                'port-security',
                'etherchannel',
                'dhcp'
              ].map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-2.5 py-1 text-xs font-mono rounded bg-zinc-800/80 hover:bg-blue-600/15 hover:text-blue-300 text-zinc-300 border border-zinc-700/60 hover:border-blue-500/40 transition-colors flex items-center gap-1.5"
                >
                  <Tag className="w-3 h-3 text-blue-400" />
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-zinc-800/40 custom-scrollbar">
          {query && results.length === 0 && (
            <div className="p-8 text-center text-zinc-400 font-sans">
              <Terminal className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
              <p className="text-sm">No se encontraron configuraciones para "{query}".</p>
              <p className="text-xs text-zinc-500 mt-1">Prueba buscando comandos como `show ip route` o `vlan 10`.</p>
            </div>
          )}

          {results.map(({ topic, matchedIn }, index) => {
            const isSelected = index === selectedIndex;
            return (
              <div
                key={topic.id}
                onClick={() => {
                  onSelectTopic(topic.id);
                  onClose();
                }}
                className={`flex items-start justify-between p-3 rounded-lg cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-blue-600/15 border border-blue-500/40 text-white'
                    : 'hover:bg-zinc-800/60 text-zinc-300 border border-transparent'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded mt-0.5 shrink-0 ${isSelected ? 'bg-blue-600/20 text-blue-400' : 'bg-zinc-800 text-zinc-400'}`}>
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-zinc-100">{topic.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-600/10 text-blue-400 border border-blue-500/20">
                        {topic.categoryName}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5 font-sans">
                      {topic.description}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] font-mono text-zinc-500">
                        Coincidencia en: <span className="text-blue-400">{matchedIn}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <ChevronRight className={`w-4 h-4 mt-2 shrink-0 ${isSelected ? 'text-blue-400' : 'text-zinc-600'}`} />
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-[#0c0c0e] border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700 text-[10px]">↑↓</kbd> Navegar
            </span>
            <span className="flex items-center gap-1 font-mono text-[11px]">
              <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700 text-[10px]">↵</kbd> Seleccionar
            </span>
          </div>
          <span className="font-mono text-[11px]">CCNA 200-301 Reference</span>
        </div>
      </div>
    </div>
  );
};

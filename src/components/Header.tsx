import React from 'react';
import { Menu, Search, Bookmark, Terminal, Home, Calculator, Sparkles } from 'lucide-react';
import { CCNATopic } from '../types/ccna';
import { NetDocsLogo } from './NetDocsLogo';

interface HeaderProps {
  currentTopic?: CCNATopic;
  onOpenMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenSubnetCalc?: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSelectCategory: (catId: string) => void;
  showHero: boolean;
  onToggleHero: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTopic,
  onOpenMobileMenu,
  onOpenSearch,
  onOpenSubnetCalc,
  isFavorite,
  onToggleFavorite,
  onSelectCategory,
  showHero,
  onToggleHero
}) => {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#0b0f17]/95 backdrop-blur-md border-b border-zinc-800/80 px-4 sm:px-8 flex items-center justify-between">
      {/* Left side: Hamburger + NetDocs Title + Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
          aria-label="Abrir menú"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          onClick={onToggleHero}
          className="flex items-center gap-2 group transition-transform hover:scale-105"
        >
          <NetDocsLogo size="sm" />
        </button>

        <span className="text-zinc-700 hidden sm:inline">|</span>

        {showHero ? (
          <span className="text-xs font-mono text-cyan-400 hidden sm:inline-block bg-cyan-950/60 px-2.5 py-0.5 rounded border border-cyan-500/30">
            Escuela Telecom &amp; CCNA 200-301
          </span>
        ) : currentTopic ? (
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono tracking-wide text-cyan-400 overflow-hidden">
            <span className="text-zinc-600">/</span>
            <button
              onClick={() => onSelectCategory(currentTopic.categoryId)}
              className="hover:text-cyan-300 transition-colors truncate text-zinc-400 font-medium"
            >
              {currentTopic.categoryName}
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-white font-semibold truncate">
              {currentTopic.title}
            </span>
          </div>
        ) : null}
      </div>

      {/* Right side: Subnet Calc + Search trigger + Home toggle + Favorites */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        
        {/* Subnet / VLSM Calculator Button */}
        {onOpenSubnetCalc && (
          <button
            onClick={onOpenSubnetCalc}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900/90 border border-cyan-500/40 text-cyan-300 text-xs font-mono transition-all shadow-sm"
            title="Calculadora VLSM & Máscara Wildcard para OSPF y ACLs"
          >
            <Calculator className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden md:inline font-bold">Calculadora VLSM</span>
          </button>
        )}

        <button
          onClick={onToggleHero}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
            showHero
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-sm shadow-cyan-950'
              : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:text-white hover:bg-zinc-800'
          }`}
          title="Ir al Buscador Principal NetDocs"
        >
          <Home className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Inicio NetDocs</span>
        </button>

        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-mono transition-colors"
        >
          <Search className="w-4 h-4 text-cyan-400" />
          <span className="hidden md:inline text-zinc-300">Buscar...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-zinc-800 rounded border border-zinc-700">
            Ctrl + K
          </kbd>
        </button>

        {!showHero && currentTopic && (
          <button
            onClick={onToggleFavorite}
            className={`p-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center justify-center ${
              isFavorite
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-amber-400 hover:border-zinc-700'
            }`}
            title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}
      </div>
    </header>
  );
};

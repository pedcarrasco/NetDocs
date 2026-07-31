import React, { useState } from 'react';
import { CCNA_CATEGORIES } from '../data/categories';
import { getTopicsByCategory, ALL_CCNA_TOPICS } from '../data/topics';
import { NetDocsLogo } from './NetDocsLogo';
import {
  Terminal,
  Network,
  Binary,
  Globe,
  Layers,
  GitBranch,
  GitMerge,
  Combine,
  Signpost,
  Cpu,
  ShieldCheck,
  ArrowRightLeft,
  Server,
  Lock,
  ShieldAlert,
  Wifi,
  Activity,
  Eye,
  Bug,
  Zap,
  Bookmark,
  ChevronRight,
  Search,
  BookOpen,
  X
} from 'lucide-react';

interface SidebarProps {
  selectedCategoryId: string;
  selectedTopicId: string;
  onSelectCategory: (categoryId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onOpenSearch: () => void;
  favoriteTopicIds: string[];
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  activeTab: 'topics' | 'favorites' | 'best-practices';
  setActiveTab: (tab: 'topics' | 'favorites' | 'best-practices') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  selectedCategoryId,
  selectedTopicId,
  onSelectCategory,
  onSelectTopic,
  onOpenSearch,
  favoriteTopicIds,
  isMobileOpen,
  onCloseMobile,
  activeTab,
  setActiveTab
}) => {
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(selectedCategoryId);

  // Map category icon name to Lucide Component
  const renderIcon = (iconName: string, className: string = 'w-4 h-4') => {
    switch (iconName) {
      case 'Terminal': return <Terminal className={className} />;
      case 'Network': return <Network className={className} />;
      case 'Binary': return <Binary className={className} />;
      case 'Globe': return <Globe className={className} />;
      case 'Layers': return <Layers className={className} />;
      case 'GitBranch': return <GitBranch className={className} />;
      case 'GitMerge': return <GitMerge className={className} />;
      case 'Combine': return <Combine className={className} />;
      case 'Signpost': return <Signpost className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'ArrowRightLeft': return <ArrowRightLeft className={className} />;
      case 'Server': return <Server className={className} />;
      case 'Lock': return <Lock className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Wifi': return <Wifi className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Eye': return <Eye className={className} />;
      case 'Bug': return <Bug className={className} />;
      case 'Zap': return <Zap className={className} />;
      default: return <BookOpen className={className} />;
    }
  };

  const handleCategoryClick = (catId: string) => {
    onSelectCategory(catId);
    setExpandedCategoryId((prev) => (prev === catId ? null : catId));
    setActiveTab('topics');
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/80 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-72 bg-[#0b0f17] border-r border-zinc-800 flex flex-col transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-[#0b0f17]">
          <NetDocsLogo size="md" />
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>



        {/* Navigation Section Tabs */}
        <div className="px-3 py-1.5 flex items-center gap-1 border-b border-zinc-800/80 bg-[#0c0c0e]">
          <button
            onClick={() => setActiveTab('topics')}
            className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-lg text-center transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'topics'
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Temario</span>
          </button>

          <button
            onClick={() => setActiveTab('best-practices')}
            className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-lg text-center transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === 'best-practices'
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Rendimiento</span>
          </button>

          <button
            onClick={() => setActiveTab('favorites')}
            className={`py-1.5 px-2.5 text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1 ${
              activeTab === 'favorites'
                ? 'bg-zinc-800 text-amber-400 border border-zinc-700'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
            title="Favoritos guardados"
          >
            <Bookmark className="w-3.5 h-3.5 fill-current text-amber-400" />
            <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 px-1.5 rounded-full">
              {favoriteTopicIds.length}
            </span>
          </button>
        </div>

        {/* Scrollable Categories & Topics Tree */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {activeTab === 'favorites' ? (
            <div className="p-2 space-y-2">
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold px-2 py-1 flex items-center justify-between">
                <span>Guardados ({favoriteTopicIds.length})</span>
              </div>
              {favoriteTopicIds.length === 0 ? (
                <div className="p-4 text-center text-xs text-zinc-500 bg-zinc-900/40 rounded-lg border border-zinc-800">
                  <Bookmark className="w-6 h-6 mx-auto mb-2 text-zinc-600" />
                  No tienes temas guardados en favoritos. Haz clic en el icono de marcador en cualquier tema para guardarlo.
                </div>
              ) : (
                favoriteTopicIds.map((favId) => {
                  const topic = ALL_CCNA_TOPICS.find((t) => t.id === favId);
                  if (!topic) return null;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => {
                        onSelectCategory(topic.categoryId);
                        onSelectTopic(topic.id);
                        onCloseMobile();
                      }}
                      className="w-full text-left p-2.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-blue-500/40 transition-colors block group"
                    >
                      <div className="text-xs font-medium text-zinc-200 group-hover:text-blue-300">
                        {topic.title}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                        {topic.categoryName}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          ) : activeTab === 'best-practices' ? (
            <div className="p-2 space-y-2">
              <div className="text-[10px] uppercase tracking-widest text-blue-400 font-bold px-2 py-1 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Optimización de Red</span>
              </div>
              {getTopicsByCategory('optimizacion').map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    onSelectCategory('optimizacion');
                    onSelectTopic(topic.id);
                    onCloseMobile();
                  }}
                  className={`w-full text-left p-2.5 rounded-lg border transition-all block ${
                    selectedTopicId === topic.id
                      ? 'bg-blue-600/15 border-blue-500/40 text-white font-medium'
                      : 'bg-zinc-900/60 hover:bg-zinc-800/80 border-zinc-800 text-zinc-300'
                  }`}
                >
                  <div className="text-xs">{topic.title}</div>
                  <div className="text-[10px] font-mono text-blue-400 mt-0.5">
                    {topic.domain}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                Configuración
              </div>
              {CCNA_CATEGORIES.map((cat, idx) => {
                const catTopics = getTopicsByCategory(cat.id);
                const isSelectedCategory = selectedCategoryId === cat.id;
                const isExpanded = expandedCategoryId === cat.id || isSelectedCategory;
                const numStr = String(idx + 1).padStart(2, '0');

                return (
                  <div key={cat.id} className="rounded-lg overflow-hidden">
                    {/* Category Parent Button */}
                    <button
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-lg transition-all ${
                        isSelectedCategory
                          ? 'bg-zinc-800 text-white font-medium border border-zinc-700/80'
                          : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span className="font-mono text-[11px] opacity-60 font-semibold text-blue-400">
                          {numStr}
                        </span>
                        <span className="truncate">{cat.name}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                          {catTopics.length}
                        </span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 text-zinc-500 transition-transform ${
                            isExpanded ? 'rotate-90 text-blue-400' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {/* Topic Children Subtree */}
                    {isExpanded && catTopics.length > 0 && (
                      <div className="ml-5 pl-2 border-l border-zinc-800 my-1 space-y-0.5">
                        {catTopics.map((topic) => {
                          const isSelectedTopic = selectedTopicId === topic.id;
                          return (
                            <button
                              key={topic.id}
                              onClick={() => {
                                onSelectCategory(cat.id);
                                onSelectTopic(topic.id);
                                onCloseMobile();
                              }}
                              className={`w-full text-left px-2.5 py-1.5 text-xs rounded-md transition-all font-sans block truncate ${
                                isSelectedTopic
                                  ? 'bg-blue-600/20 text-blue-300 font-medium border border-blue-500/40'
                                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                              }`}
                            >
                              <span className="truncate">{topic.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-zinc-800 bg-[#0c0c0e] text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <span className="text-zinc-500">v2024.1</span>
          <span className="text-blue-400 font-medium">CCNA 200-301</span>
        </div>
      </aside>
    </>
  );
};

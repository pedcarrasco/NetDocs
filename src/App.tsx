import React, { useState, useEffect } from 'react';
import { ALL_CCNA_TOPICS, getTopicById, getTopicsByCategory } from './data/topics';
import { CCNA_CATEGORIES } from './data/categories';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { TopicView } from './components/TopicView';
import { SearchModal } from './components/SearchModal';
import { QuickCommandCheatSheet } from './components/QuickCommandCheatSheet';
import { HackRefHero } from './components/HackRefHero';
import { SubnetCalculatorModal } from './components/SubnetCalculatorModal';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [showHero, setShowHero] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('configuracion-inicial');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('configuracion-inicial-basica');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSubnetCalcOpen, setIsSubnetCalcOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'topics' | 'favorites' | 'best-practices'>('topics');

  // Favorites state stored in localStorage
  const [favoriteTopicIds, setFavoriteTopicIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ccna_reference_favorites');
      return saved ? JSON.parse(saved) : ['configuracion-inicial-basica', 'vlan-creacion-y-asignacion', 'ospf-v2-area-unica'];
    } catch {
      return ['configuracion-inicial-basica', 'vlan-creacion-y-asignacion'];
    }
  });

  // Save favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ccna_reference_favorites', JSON.stringify(favoriteTopicIds));
    } catch (e) {
      console.error('Failed to save favorites:', e);
    }
  }, [favoriteTopicIds]);

  // Sync hash URL with topic ID
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const found = getTopicById(hash);
        if (found) {
          setSelectedTopicId(found.id);
          setSelectedCategoryId(found.categoryId);
          setShowHero(false);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectTopic = (topicId: string) => {
    const topic = getTopicById(topicId);
    if (topic) {
      setSelectedTopicId(topic.id);
      setSelectedCategoryId(topic.categoryId);
      setShowHero(false);
      window.location.hash = topic.id;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (catId: string) => {
    setSelectedCategoryId(catId);
    setShowHero(false);
    const catTopics = getTopicsByCategory(catId);
    if (catTopics.length > 0) {
      const firstTopic = catTopics[0];
      setSelectedTopicId(firstTopic.id);
      window.location.hash = firstTopic.id;
    }
  };

  const toggleFavorite = (topicId: string) => {
    setFavoriteTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const currentTopic = getTopicById(selectedTopicId) || ALL_CCNA_TOPICS[0];
  const isFavorite = favoriteTopicIds.includes(currentTopic.id);

  // Calculate Previous and Next topics
  const currentCategoryTopics = getTopicsByCategory(currentTopic.categoryId);
  const currentIndexInCat = currentCategoryTopics.findIndex((t) => t.id === currentTopic.id);
  const prevTopic = currentIndexInCat > 0 ? currentCategoryTopics[currentIndexInCat - 1] : undefined;
  const nextTopic =
    currentIndexInCat < currentCategoryTopics.length - 1
      ? currentCategoryTopics[currentIndexInCat + 1]
      : undefined;

  return (
    <div className="min-h-screen bg-[#0b0f17] text-zinc-100 font-sans antialiased flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Fixed Left Sidebar */}
      <Sidebar
        selectedCategoryId={selectedCategoryId}
        selectedTopicId={selectedTopicId}
        onSelectCategory={handleSelectCategory}
        onSelectTopic={handleSelectTopic}
        onOpenSearch={() => setIsSearchOpen(true)}
        favoriteTopicIds={favoriteTopicIds}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setShowHero(false);
        }}
      />

      {/* Main Content Area right of sidebar */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          currentTopic={currentTopic}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenSubnetCalc={() => setIsSubnetCalcOpen(true)}
          isFavorite={isFavorite}
          onToggleFavorite={() => toggleFavorite(currentTopic.id)}
          onSelectCategory={handleSelectCategory}
          showHero={showHero}
          onToggleHero={() => setShowHero(!showHero)}
        />

        {/* Main Body */}
        <main className="flex-1 w-full mx-auto">
          {showHero ? (
            <HackRefHero
              onSelectTopic={handleSelectTopic}
              onOpenSubnetCalc={() => setIsSubnetCalcOpen(true)}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          ) : (
            <div className="p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTopic.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'topics' || activeTab === 'best-practices' ? (
                    <TopicView
                      topic={currentTopic}
                      isFavorite={isFavorite}
                      onToggleFavorite={() => toggleFavorite(currentTopic.id)}
                      onNavigateTopic={handleSelectTopic}
                      prevTopic={prevTopic}
                      nextTopic={nextTopic}
                    />
                  ) : (
                    <QuickCommandCheatSheet onSelectTopic={handleSelectTopic} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectTopic={handleSelectTopic}
      />

      {/* Subnet VLSM & Wildcard Calculator Modal */}
      <SubnetCalculatorModal
        isOpen={isSubnetCalcOpen}
        onClose={() => setIsSubnetCalcOpen(false)}
      />
    </div>
  );
}
